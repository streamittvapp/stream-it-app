package com.streamit.cinema.app;

import android.util.Base64;
import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URI;
import java.net.URL;
import java.net.URLDecoder;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.zip.GZIPInputStream;

/**
 * Built-in Native Android Stream & HLS Proxy Server (127.0.0.1:8092).
 * Allows STREAM_IT_TV_Streamer.apk to resolve and stream 1080p movies, series,
 * and live TV channels 100% standalone on any Android TV / Streamer without
 * needing a PC server on the local network.
 */
public class StreamItEmbeddedServer {
    private static final int PORT = 8092;
    private static final String USER_AGENT =
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

    private ServerSocket serverSocket;
    private volatile boolean running = false;
    private final ExecutorService executor = Executors.newCachedThreadPool();

    private final Map<String, String> wasmCache = new ConcurrentHashMap<>();
    private final Map<String, CachedItem> directStreamCache = new ConcurrentHashMap<>();
    private final Map<String, CachedItem> hlsTokenCache = new ConcurrentHashMap<>();

    private static class CachedItem {
        final long timestampMs;
        final String value;

        CachedItem(long timestampMs, String value) {
            this.timestampMs = timestampMs;
            this.value = value;
        }
    }

    public synchronized void start() {
        if (running) return;
        running = true;
        executor.execute(() -> {
            try {
                serverSocket = new ServerSocket(PORT, 64, InetAddress.getByName("127.0.0.1"));
                while (running && !serverSocket.isClosed()) {
                    final Socket client = serverSocket.accept();
                    executor.execute(() -> handleClient(client));
                }
            } catch (Exception ignored) {
                running = false;
            }
        });
    }

    public synchronized void stop() {
        running = false;
        try {
            if (serverSocket != null) {
                serverSocket.close();
            }
        } catch (Exception ignored) {
        }
    }

    private void handleClient(Socket client) {
        try {
            client.setSoTimeout(15000);
            InputStream in = client.getInputStream();
            OutputStream out = client.getOutputStream();
            BufferedReader reader = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8));

            String requestLine = reader.readLine();
            if (requestLine == null || requestLine.isEmpty()) {
                client.close();
                return;
            }

            // Consume headers
            String headerLine;
            while ((headerLine = reader.readLine()) != null && !headerLine.isEmpty()) {
                // drain headers
            }

            String[] parts = requestLine.split(" ");
            if (parts.length < 2) {
                client.close();
                return;
            }

            String method = parts[0].toUpperCase();
            String fullTarget = parts[1];

            if ("OPTIONS".equals(method)) {
                sendResponse(out, 204, "text/plain", new byte[0]);
                client.close();
                return;
            }

            String path = fullTarget;
            String query = "";
            int qIdx = fullTarget.indexOf('?');
            if (qIdx >= 0) {
                path = fullTarget.substring(0, qIdx);
                query = fullTarget.substring(qIdx + 1);
            }

            Map<String, String> params = parseQuery(query);

            if ("/api/health".equals(path)) {
                byte[] body = "{\"ok\":true,\"mode\":\"android_embedded_server\",\"version\":\"9.9.93\",\"ota_ver_url\":\"https://is.gd/streamittv_ver\",\"ota_apk_url\":\"https://is.gd/streamittv_apk\"}"
                        .getBytes(StandardCharsets.UTF_8);
                sendResponse(out, 200, "application/json; charset=utf-8", body);
            } else if ("/api/ota".equals(path)) {
                handleOtaProxy(out, params);
            } else if ("/api/direct-stream".equals(path)) {
                handleDirectStream(out, params);
            } else if ("/api/hls-proxy".equals(path)) {
                handleHlsProxy(out, params);
            } else if ("/api/youtube/search".equals(path)) {
                handleYoutubeSearch(out, params);
            } else if ("/api/telegram-channel".equals(path)) {
                handleTelegramChannelProxy(out, params);
            } else {
                byte[] body = "{\"ok\":false,\"error\":\"Not found\"}".getBytes(StandardCharsets.UTF_8);
                sendResponse(out, 404, "application/json; charset=utf-8", body);
            }
        } catch (Exception ignored) {
        } finally {
            try {
                client.close();
            } catch (Exception ignored) {
            }
        }
    }

    public String resolveDirectStreamSync(String rawType, String rawImdbId, String rawSeason, String rawEpisode) {
        return resolveDirectStreamSync(rawType, rawImdbId, "", rawSeason, rawEpisode, "", "", "");
    }

    public String resolveDirectStreamSync(String rawType, String rawImdbId, String rawTmdbId, String rawSeason, String rawEpisode) {
        return resolveDirectStreamSync(rawType, rawImdbId, rawTmdbId, rawSeason, rawEpisode, "", "", "");
    }

    private static String normalizeTitleForMatch(String s) {
        if (s == null) return "";
        return s.toLowerCase().replaceAll("[^a-z0-9\\u0590-\\u05ff]+", "");
    }

    private static boolean isReturnedTitlePlausible(String expectedTitle, String expectedYear, String returnedTitle, int returnedYear, String origLang) {
        if (expectedYear != null && expectedYear.matches("\\d{4}") && returnedYear > 1900) {
            int expYr = Integer.parseInt(expectedYear);
            if (Math.abs(expYr - returnedYear) > 2) {
                return false;
            }
        }
        // Only compare Latin titles directly when original language is English (non-English titles have localized vs English names)
        if ("en".equalsIgnoreCase(origLang)) {
            String normExp = normalizeTitleForMatch(expectedTitle);
            String normRet = normalizeTitleForMatch(returnedTitle);
            if (!normExp.isEmpty() && !normRet.isEmpty() && normExp.matches("[a-z0-9]+") && normRet.matches("[a-z0-9]+")) {
                if (!normExp.contains(normRet) && !normRet.contains(normExp)) {
                    int minLen = Math.min(normExp.length(), normRet.length());
                    if (minLen >= 4) {
                        String prefix = normExp.substring(0, Math.min(4, normExp.length()));
                        if (!normRet.contains(prefix)) {
                            return false;
                        }
                    }
                }
            }
        }
        return true;
    }

    public String resolveDirectStreamSync(
            String rawType,
            String rawImdbId,
            String rawTmdbId,
            String rawSeason,
            String rawEpisode,
            String rawOrigLang,
            String rawExpectedTitle,
            String rawExpectedYear
    ) {
        String rawTypeStr = (rawType != null && !rawType.trim().isEmpty()) ? rawType.trim() : "movie";
        String rawSeasonStr = (rawSeason != null && !rawSeason.trim().isEmpty()) ? rawSeason.trim() : "1";
        String rawEpisodeStr = (rawEpisode != null && !rawEpisode.trim().isEmpty()) ? rawEpisode.trim() : "1";
        String prefSrc = "";
        if (rawEpisodeStr.toLowerCase().contains("source=p9fx")) {
            prefSrc = "p9fx";
        } else if (rawEpisodeStr.toLowerCase().contains("source=w7dn")) {
            prefSrc = "w7dn";
        }
        String itemType = rawSeasonStr.toLowerCase().contains("movie")
                ? "movie"
                : (("series".equalsIgnoreCase(rawTypeStr) || "tv".equalsIgnoreCase(rawTypeStr)) ? "series" : "movie");
        String imdbId = (rawImdbId != null && !rawImdbId.trim().isEmpty()) ? rawImdbId.split(":")[0].trim() : "";
        String tmdbId = (rawTmdbId != null) ? rawTmdbId.replaceAll("\\D", "") : "";
        String season = rawSeasonStr.split("\\?")[0].replaceAll("\\D", "");
        if (season.isEmpty()) season = "1";
        String episode = rawEpisodeStr.split("\\?")[0].replaceAll("\\D", "");
        if (episode.isEmpty()) episode = "1";
        String origLang = (rawOrigLang != null && !rawOrigLang.trim().isEmpty()) ? rawOrigLang.trim().toLowerCase() : "en";
        String expectedTitle = (rawExpectedTitle != null) ? rawExpectedTitle.trim() : "";
        String expectedYear = (rawExpectedYear != null) ? rawExpectedYear.replaceAll("\\D", "") : "";

        String cacheKey = itemType + ":" + imdbId + ":" + tmdbId + ":" + season + ":" + episode + ":" + origLang + ":" + prefSrc;
        long now = System.currentTimeMillis();
        CachedItem cached = directStreamCache.get(cacheKey);
        if (cached != null && (now - cached.timestampMs) < 900_000L) {
            return cached.value;
        }

        // Priority 1: Prioritize w7dn (Nebula 1920x1080 5Mbps Original Audio HLS) first; reject any 480p p9fx streams and dubbed "vjej"!
        if (!tmdbId.isEmpty()) {
            String[] vidoraHosts = new String[]{"https://cdn.vidspark.to"};
            String[] vidoraSources;
            if ("p9fx".equals(prefSrc)) {
                vidoraSources = new String[]{"p9fx"};
            } else if ("w7dn".equals(prefSrc)) {
                vidoraSources = new String[]{"w7dn"};
            } else {
                vidoraSources = new String[]{"w7dn", "p9fx"};
            }
            for (int attemptIdx = 0; attemptIdx < vidoraSources.length; attemptIdx++) {
                String srcKey = vidoraSources[attemptIdx];
                for (String host : vidoraHosts) {
                    try {
                        String vpPath = ("series".equalsIgnoreCase(itemType) || "tv".equalsIgnoreCase(itemType))
                                ? ("/api/vidora/v1/tv/" + tmdbId + "/" + season + "/" + episode + "?source=" + srcKey)
                                : ("/api/vidora/v1/movie/" + tmdbId + "?source=" + srcKey);
                        Map<String, String> hVp = new HashMap<>();
                        hVp.put("User-Agent", USER_AGENT);
                        hVp.put("Referer", host + "/");
                        hVp.put("Origin", host);
                        hVp.put("x-player-key", "f3b72e73c80c9a996574379798703796a1936efa3516a7105cb0e43048b46b5a");
                        int reqTimeout = "w7dn".equals(srcKey) ? 5200 : 4000;
                        String vpRaw = new String(httpGetBytes(host + vpPath, hVp, reqTimeout), StandardCharsets.UTF_8);
                        JSONObject vpObj = new JSONObject(vpRaw);
                        if (!vpObj.optBoolean("result", true)) continue;
                        String retTitle = vpObj.optString("title", "");
                        int retYear = vpObj.optInt("year", 0);
                        if (!isReturnedTitlePlausible(expectedTitle, expectedYear, retTitle, retYear, origLang)) {
                            continue;
                        }
                        JSONArray sources = vpObj.optJSONArray("sources");
                        if (sources != null && sources.length() > 0) {
                            JSONObject s0 = sources.getJSONObject(0);
                            String actualSrc = s0.optString("source", srcKey);
                            // Block silent backend fallback to dubbed "vjej"
                            if ("vjej".equalsIgnoreCase(actualSrc)) {
                                continue;
                            }
                            if ("w7dn".equals(srcKey) && !"w7dn".equalsIgnoreCase(actualSrc) && attemptIdx == 0) {
                                continue;
                            }
                            String rawStreamUrl = s0.optString("url", "");
                            String rawLower = rawStreamUrl.toLowerCase();
                            boolean isBrokenOrDubbed = rawLower.contains("hscow.com")
                                    || rawLower.contains("johnkulumbe.workers.dev")
                                    || rawLower.contains("hakunaymatata.com/resource/")
                                    || rawLower.contains("hakunaymatata.com%2fresource%2f");
                            boolean isCloudFrontDashBlob = rawStreamUrl.contains("dash-mpd") && rawStreamUrl.contains("blob=");
                            if (isCloudFrontDashBlob) {
                                try {
                                    int bIdx = rawStreamUrl.indexOf("blob=");
                                    String bPart = rawStreamUrl.substring(bIdx + 5);
                                    int ampIdx = bPart.indexOf('&');
                                    if (ampIdx > 0) bPart = bPart.substring(0, ampIdx);
                                    bPart = URLDecoder.decode(bPart, "UTF-8").replace('-', '+').replace('_', '/');
                                    while (bPart.length() % 4 != 0) bPart += "=";
                                    String blobJsonStr = new String(Base64.decode(bPart, Base64.DEFAULT), StandardCharsets.UTF_8);
                                    String blobLower = blobJsonStr.toLowerCase();
                                    // Reject degraded 480p / low-bitrate p9fx streams
                                    if (blobLower.contains("/low/") || blobLower.contains("/480p/") || blobLower.contains("_480_h265_")) {
                                        isBrokenOrDubbed = true;
                                        isCloudFrontDashBlob = false;
                                    }
                                } catch (Exception ignoredBlob) {
                                }
                            }
                            if (isBrokenOrDubbed || (!isCloudFrontDashBlob && (!rawStreamUrl.startsWith("http") || rawStreamUrl.contains(".mpd") || rawStreamUrl.contains("/dash-")))) {
                                JSONArray quals = s0.optJSONArray("qualities");
                                if (quals == null) quals = vpObj.optJSONArray("qualities");
                                rawStreamUrl = "";
                                if (quals != null) {
                                    for (int qi = 0; qi < quals.length(); qi++) {
                                        JSONObject qObj = quals.optJSONObject(qi);
                                        if (qObj != null) {
                                            String qUrl = qObj.optString("url", "");
                                            String qLow = qUrl.toLowerCase();
                                            if (qUrl.startsWith("http")
                                                    && !qLow.contains(".mpd")
                                                    && !qLow.contains("hscow.com")
                                                    && !qLow.contains("johnkulumbe.workers.dev")
                                                    && !qLow.contains("hakunaymatata.com/resource/")
                                                    && !qLow.contains("hakunaymatata.com%2fresource%2f")) {
                                                rawStreamUrl = qUrl;
                                                break;
                                            }
                                        }
                                    }
                                }
                            }
                            if (rawStreamUrl.startsWith("http")) {
                                String finalStreamUrl = rawStreamUrl;
                                if (rawStreamUrl.contains("url=")) {
                                    try {
                                        String innerM3u8 = "";
                                        String innerOrigin = "https://vidrock.to";
                                        URI uWrap = new URI(rawStreamUrl);
                                        String qWrap = uWrap.getRawQuery();
                                        if (qWrap != null) {
                                            for (String pair : qWrap.split("&")) {
                                                int idx = pair.indexOf('=');
                                                if (idx > 0) {
                                                    String k = pair.substring(0, idx);
                                                    String v = URLDecoder.decode(pair.substring(idx + 1), "UTF-8");
                                                    if ("url".equals(k)) {
                                                        innerM3u8 = v;
                                                    } else if ("data".equals(k)) {
                                                        String padded = v;
                                                        while (padded.length() % 4 != 0) padded += "=";
                                                        String decData = new String(Base64.decode(padded, Base64.DEFAULT), StandardCharsets.UTF_8);
                                                        for (String dPart : decData.split("\\|")) {
                                                            if (dPart.startsWith("Origin=")) {
                                                                innerOrigin = dPart.substring("Origin=".length()).trim();
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                        if (innerM3u8.startsWith("http")) {
                                            finalStreamUrl = "http://127.0.0.1:" + PORT + "/api/hls-proxy?url="
                                                    + URLEncoder.encode(innerM3u8, "UTF-8")
                                                    + "&origin=" + URLEncoder.encode(innerOrigin, "UTF-8");
                                        }
                                    } catch (Exception ignoredUnwrap) {
                                    }
                                }
                                JSONObject fb = new JSONObject();
                                fb.put("ok", true);
                                fb.put("imdb_id", imdbId);
                                fb.put("source", actualSrc);
                                fb.put("title", retTitle);
                                fb.put("streamUrl", finalStreamUrl);
                                String fbStr = fb.toString();
                                directStreamCache.put(cacheKey, new CachedItem(now, fbStr));
                                return fbStr;
                            }
                        }
                    } catch (Exception ignored) {
                    }
                }
            }
        }
        try {
            JSONObject err = new JSONObject();
            err.put("ok", false);
            err.put("error", "Direct stream unavailable, falling back to multi-server player");
            err.put("imdb_id", imdbId);
            return err.toString();
        } catch (Exception ignored) {
            return "{\"ok\":false}";
        }
    }

    public String fetchOtaText(String key) {
        String k = (key != null) ? key.trim().toLowerCase() : "ver";
        if ("version".equals(k) || "version.json".equals(k)) k = "ver";
        else if ("styles.css".equals(k) || "style".equals(k)) k = "css";
        else if ("app.js".equals(k) || "app".equals(k)) k = "js";
        else if ("tv-navigation.js".equals(k) || "tv-navigation".equals(k)) k = "nav";
        else if ("catalog".equals(k) || "catalog_snapshot.json".equals(k)) k = "cat";
        if (!"ver".equals(k) && !"css".equals(k) && !"js".equals(k) && !"nav".equals(k) && !"cat".equals(k)) {
            return "";
        }
        try {
            Map<String, String> headers = new HashMap<>();
            headers.put("User-Agent", USER_AGENT);
            headers.put("Cache-Control", "no-cache, no-store, must-revalidate");
            headers.put("Pragma", "no-cache");
            HttpResult res = httpGetWithFinalUrl("https://is.gd/streamittv_" + k, headers, 8000);
            return new String(res.bytes, StandardCharsets.UTF_8);
        } catch (Exception e) {
            return "";
        }
    }

    private void handleOtaProxy(OutputStream out, Map<String, String> params) throws Exception {
        String key = getOrDefault(params, "key", "ver").trim().toLowerCase();
        String bodyText = fetchOtaText(key);
        if (bodyText.isEmpty()) {
            byte[] err = "{\"ok\":false,\"error\":\"OTA resource unavailable\"}".getBytes(StandardCharsets.UTF_8);
            sendResponse(out, 502, "application/json; charset=utf-8", err);
            return;
        }
        String contentType = "text/plain; charset=utf-8";
        if ("ver".equals(key) || "cat".equals(key)) {
            contentType = "application/json; charset=utf-8";
        } else if ("css".equals(key)) {
            contentType = "text/css; charset=utf-8";
        } else if ("js".equals(key) || "nav".equals(key)) {
            contentType = "application/javascript; charset=utf-8";
        }
        sendResponse(out, 200, contentType, bodyText.getBytes(StandardCharsets.UTF_8));
    }

    private void handleDirectStream(OutputStream out, Map<String, String> params) throws Exception {
        String itemType = getOrDefault(params, "type", "movie").trim();
        String imdbId = getOrDefault(params, "imdb_id", getOrDefault(params, "id", "")).split(":")[0].trim();
        String tmdbId = getOrDefault(params, "tmdb_id", "").trim();
        String season = getOrDefault(params, "season", "1").trim();
        String episode = getOrDefault(params, "episode", "1").trim();
        String origLang = getOrDefault(params, "orig_lang", "en").trim();
        String expectedTitle = getOrDefault(params, "expected_title", "").trim();
        String expectedYear = getOrDefault(params, "expected_year", "").trim();
        String jsonStr = resolveDirectStreamSync(itemType, imdbId, tmdbId, season, episode, origLang, expectedTitle, expectedYear);
        sendResponse(out, 200, "application/json; charset=utf-8", jsonStr.getBytes(StandardCharsets.UTF_8));
    }

    private void handleHlsProxy(OutputStream out, Map<String, String> params) throws Exception {
        String targetUrl = getOrDefault(params, "url", "").trim();
        String apiToken = getOrDefault(params, "api_token", "").trim();
        String playerOrigin = getOrDefault(params, "origin", "https://stellarconductornexus.com").trim();
        if (playerOrigin.isEmpty()) {
            playerOrigin = "https://stellarconductornexus.com";
        }

        if (!targetUrl.startsWith("http")) {
            byte[] err = "{\"ok\":false,\"error\":\"Invalid target url\"}".getBytes(StandardCharsets.UTF_8);
            sendResponse(out, 400, "application/json; charset=utf-8", err);
            return;
        }

        Map<String, String> headers = new HashMap<>();
        headers.put("User-Agent", USER_AGENT);
        if (!"live".equalsIgnoreCase(playerOrigin)) {
            headers.put("Origin", playerOrigin);
            headers.put("Referer", playerOrigin + "/");
        }

        try {
            if (!apiToken.isEmpty() && !targetUrl.contains("token=")) {
                URI uParsed = new URI(targetUrl);
                String cdnOrigin = uParsed.getScheme() + "://" + uParsed.getAuthority();
                String tokKey = cdnOrigin + ":" + apiToken;
                long now = System.currentTimeMillis();
                CachedItem cachedTok = hlsTokenCache.get(tokKey);
                String jwtTok = "";
                if (cachedTok != null && (now - cachedTok.timestampMs) < 600_000L) {
                    jwtTok = cachedTok.value;
                } else {
                    String genUrl = cdnOrigin + "/generate.php?api_token=" + URLEncoder.encode(apiToken, "UTF-8");
                    String rawTok = new String(httpGetBytes(genUrl, headers, 6000), StandardCharsets.UTF_8).trim();
                    if (rawTok.startsWith("{")) {
                        try {
                            JSONObject jTok = new JSONObject(rawTok);
                            jwtTok = jTok.optString("token", jTok.optString("data", jTok.optString("string", "")));
                        } catch (Exception ignored) {
                        }
                    } else {
                        jwtTok = rawTok;
                    }
                    if (!jwtTok.isEmpty()) {
                        hlsTokenCache.put(tokKey, new CachedItem(now, jwtTok));
                    }
                }
                if (!jwtTok.isEmpty()) {
                    String sep = targetUrl.contains("?") ? "&" : "?";
                    targetUrl = targetUrl + sep + "token=" + URLEncoder.encode(jwtTok, "UTF-8");
                }
            }

            HttpResult mediaRes = httpGetWithFinalUrl(targetUrl, headers, 10000);
            byte[] rawBytes = mediaRes.bytes;
            String finalUrl = mediaRes.finalUrl;

            // Check GZIP magic bytes
            if (rawBytes.length >= 2 && (rawBytes[0] & 0xFF) == 0x1F && (rawBytes[1] & 0xFF) == 0x8B) {
                try {
                    rawBytes = gunzip(rawBytes);
                } catch (Exception ignored) {
                }
            }

            String headPreview = new String(
                    rawBytes, 0, Math.min(rawBytes.length, 64), StandardCharsets.UTF_8
            ).trim();

            if (headPreview.startsWith("#EXTM3U")) {
                String m3u8Text = new String(rawBytes, StandardCharsets.UTF_8);
                String[] lines = m3u8Text.split("\\r?\\n");
                StringBuilder rewritten = new StringBuilder();
                Pattern uriPattern = Pattern.compile("URI=\"([^\"]+)\"");

                for (String rawLine : lines) {
                    String line = rawLine.trim();
                    if (line.isEmpty()) {
                        rewritten.append("\n");
                        continue;
                    }
                    if (line.startsWith("#")) {
                        String upperLine = line.toUpperCase();
                        if (upperLine.startsWith("#EXT-X-MEDIA:") &&
                                (upperLine.contains("TYPE=SUBTITLES") || upperLine.contains("TYPE=CLOSED-CAPTIONS"))) {
                            continue;
                        }
                        line = line.replaceAll("(?i),SUBTITLES=\"[^\"]*\"", "")
                                   .replaceAll("(?i),CLOSED-CAPTIONS=\"[^\"]*\"", "");
                        if (line.contains("URI=\"")) {
                            Matcher m = uriPattern.matcher(line);
                            StringBuffer sb = new StringBuffer();
                            while (m.find()) {
                                String wrapped = wrapProxyUrl(finalUrl, m.group(1), playerOrigin);
                                m.appendReplacement(sb, Matcher.quoteReplacement("URI=\"" + wrapped + "\""));
                            }
                            m.appendTail(sb);
                            line = sb.toString();
                        }
                        rewritten.append(line).append("\n");
                    } else {
                        rewritten.append(wrapProxyUrl(finalUrl, line, playerOrigin)).append("\n");
                    }
                }
                byte[] outBytes = rewritten.toString().getBytes(StandardCharsets.UTF_8);
                sendResponse(out, 200, "application/vnd.apple.mpegurl; charset=utf-8", outBytes);
                return;
            }

            int payloadOffset = 0;
            if (rawBytes.length > 64 && rawBytes[0] == (byte) 0x89 && rawBytes[1] == (byte) 0x50
                    && rawBytes[2] == (byte) 0x4E && rawBytes[3] == (byte) 0x47 && rawBytes[64] == (byte) 0x47) {
                payloadOffset = 64;
            }
            sendResponseRange(out, 200, "video/mp2t", rawBytes, payloadOffset, rawBytes.length - payloadOffset);
        } catch (Exception e) {
            byte[] err = ("{\"ok\":false,\"error\":\"" + e.getMessage() + "\"}").getBytes(StandardCharsets.UTF_8);
            sendResponse(out, 502, "application/json; charset=utf-8", err);
        }
    }

    private void handleTelegramChannelProxy(OutputStream out, Map<String, String> params) throws Exception {
        try {
            String rawCh = params.get("channel");
            if (rawCh == null || rawCh.trim().isEmpty()) {
                byte[] err = "{\"ok\":false,\"error\":\"Missing channel\"}".getBytes(StandardCharsets.UTF_8);
                sendResponse(out, 400, "application/json; charset=utf-8", err);
                return;
            }
            String cleanCh = rawCh.trim()
                    .replaceAll("^https?://(www\\.)?(t\\.me|telegram\\.me)/(s/)?", "")
                    .replaceAll("^@", "")
                    .replaceAll("[^a-zA-Z0-9_]", "");
            if (cleanCh.isEmpty()) {
                byte[] err = "{\"ok\":false,\"error\":\"Invalid channel\"}".getBytes(StandardCharsets.UTF_8);
                sendResponse(out, 400, "application/json; charset=utf-8", err);
                return;
            }
            String tgUrl = "https://t.me/s/" + cleanCh;
            Map<String, String> headers = new HashMap<>();
            headers.put("User-Agent", USER_AGENT);
            headers.put("Accept-Language", "he-IL,he;q=0.9,en-US;q=0.8,en;q=0.7");
            byte[] htmlBytes = httpGetBytes(tgUrl, headers, 10000);
            sendResponse(out, 200, "text/html; charset=utf-8", htmlBytes);
        } catch (Exception e) {
            byte[] err = ("{\"ok\":false,\"error\":\"" + e.getMessage() + "\"}").getBytes(StandardCharsets.UTF_8);
            sendResponse(out, 502, "application/json; charset=utf-8", err);
        }
    }

    private void handleYoutubeSearch(OutputStream out, Map<String, String> params) throws Exception {
        try {
            String q = params.get("q");
            if (q == null || q.trim().isEmpty()) {
                byte[] empty = "{\"ok\":true,\"results\":[]}".getBytes(StandardCharsets.UTF_8);
                sendResponse(out, 200, "application/json; charset=utf-8", empty);
                return;
            }
            String ytUrl = "https://www.youtube.com/results?search_query=" + URLEncoder.encode(q.trim(), "UTF-8");
            Map<String, String> headers = new HashMap<>();
            headers.put("User-Agent", USER_AGENT);
            String html = new String(httpGetBytes(ytUrl, headers, 7000), StandardCharsets.UTF_8);
            Pattern p = Pattern.compile("\"videoRenderer\":\\{\"videoId\":\"([a-zA-Z0-9_-]{11})\"");
            Matcher m = p.matcher(html);
            JSONArray results = new JSONArray();
            java.util.HashSet<String> seen = new java.util.HashSet<>();
            while (m.find() && results.length() < 5) {
                String vid = m.group(1);
                if (vid != null && seen.add(vid)) {
                    JSONObject item = new JSONObject();
                    item.put("videoId", vid);
                    results.put(item);
                }
            }
            JSONObject resp = new JSONObject();
            resp.put("ok", true);
            resp.put("results", results);
            sendResponse(out, 200, "application/json; charset=utf-8", resp.toString().getBytes(StandardCharsets.UTF_8));
        } catch (Exception e) {
            byte[] err = "{\"ok\":false,\"results\":[]}".getBytes(StandardCharsets.UTF_8);
            sendResponse(out, 200, "application/json; charset=utf-8", err);
        }
    }

    private String wrapProxyUrl(String baseUrl, String rawRelativeOrAbs, String playerOrigin) {
        try {
            String absUrl = resolveRelativeUrl(baseUrl, rawRelativeOrAbs);
            return "http://127.0.0.1:" + PORT + "/api/hls-proxy?url="
                    + URLEncoder.encode(absUrl, "UTF-8")
                    + "&origin=" + URLEncoder.encode(playerOrigin, "UTF-8");
        } catch (Exception e) {
            return rawRelativeOrAbs;
        }
    }

    private String resolveRelativeUrl(String baseUrl, String relativeUrl) {
        try {
            if (relativeUrl.startsWith("http://") || relativeUrl.startsWith("https://")) {
                return relativeUrl;
            }
            URL base = new URL(baseUrl);
            return new URL(base, relativeUrl).toString();
        } catch (Exception e) {
            return relativeUrl;
        }
    }

    private static class HttpResult {
        final byte[] bytes;
        final String finalUrl;

        HttpResult(byte[] bytes, String finalUrl) {
            this.bytes = bytes;
            this.finalUrl = finalUrl;
        }
    }

    private byte[] httpGetBytes(String urlStr, Map<String, String> headers, int timeoutMs) throws Exception {
        return httpGetWithFinalUrl(urlStr, headers, timeoutMs).bytes;
    }

    private HttpResult httpGetWithFinalUrl(String urlStr, Map<String, String> headers, int timeoutMs) throws Exception {
        String currentUrl = urlStr;
        for (int hop = 0; hop < 5; hop++) {
            HttpURLConnection conn = null;
            try {
                URL url = new URL(currentUrl);
                conn = (HttpURLConnection) url.openConnection();
                conn.setInstanceFollowRedirects(!currentUrl.contains("is.gd/"));
                conn.setConnectTimeout(timeoutMs);
                conn.setReadTimeout(timeoutMs);
                conn.setUseCaches(false);
                conn.setRequestMethod("GET");
                for (Map.Entry<String, String> entry : headers.entrySet()) {
                    conn.setRequestProperty(entry.getKey(), entry.getValue());
                }
                int status = conn.getResponseCode();
                if (status == HttpURLConnection.HTTP_MOVED_PERM
                        || status == HttpURLConnection.HTTP_MOVED_TEMP
                        || status == HttpURLConnection.HTTP_SEE_OTHER
                        || status == 307
                        || status == 308) {
                    String location = conn.getHeaderField("Location");
                    conn.disconnect();
                    if (location == null || location.trim().isEmpty()) {
                        throw new Exception("Redirect missing Location header");
                    }
                    URL nextUrl = new URL(url, location.trim());
                    String nextStr = nextUrl.toString();
                    if (currentUrl.contains("is.gd/") && !nextStr.contains("t=")) {
                        nextStr += (nextStr.contains("?") ? "&" : "?") + "t=" + System.currentTimeMillis();
                    }
                    currentUrl = nextStr;
                    continue;
                }
                InputStream in = (status >= 200 && status < 400) ? conn.getInputStream() : conn.getErrorStream();
                if (in == null) {
                    throw new Exception("HTTP " + status);
                }
                ByteArrayOutputStream buffer = new ByteArrayOutputStream();
                byte[] chunk = new byte[16384];
                int n;
                while ((n = in.read(chunk)) != -1) {
                    buffer.write(chunk, 0, n);
                }
                String finalUrl = conn.getURL() != null ? conn.getURL().toString() : currentUrl;
                return new HttpResult(buffer.toByteArray(), finalUrl);
            } finally {
                if (conn != null) {
                    conn.disconnect();
                }
            }
        }
        throw new Exception("Too many redirects for " + urlStr);
    }

    private byte[] gunzip(byte[] compressed) throws Exception {
        GZIPInputStream gis = new GZIPInputStream(new ByteArrayInputStream(compressed));
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        int len;
        while ((len = gis.read(buf)) != -1) {
            out.write(buf, 0, len);
        }
        return out.toByteArray();
    }

    private Map<String, String> parseQuery(String query) {
        Map<String, String> map = new HashMap<>();
        if (query == null || query.isEmpty()) return map;
        String[] pairs = query.split("&");
        for (String pair : pairs) {
            int idx = pair.indexOf('=');
            try {
                if (idx > 0) {
                    String k = URLDecoder.decode(pair.substring(0, idx), "UTF-8");
                    String v = URLDecoder.decode(pair.substring(idx + 1), "UTF-8");
                    map.put(k, v);
                } else if (!pair.isEmpty()) {
                    map.put(URLDecoder.decode(pair, "UTF-8"), "");
                }
            } catch (Exception ignored) {
            }
        }
        return map;
    }

    private String getOrDefault(Map<String, String> map, String key, String defVal) {
        String val = map.get(key);
        return (val != null) ? val : defVal;
    }

    private void sendResponse(OutputStream out, int statusCode, String contentType, byte[] body) throws Exception {
        sendResponseRange(out, statusCode, contentType, body, 0, body != null ? body.length : 0);
    }

    private void sendResponseRange(OutputStream out, int statusCode, String contentType, byte[] body, int offset, int length) throws Exception {
        String statusText = statusCode == 200 ? "OK" : statusCode == 204 ? "No Content" : "Error";
        StringBuilder headers = new StringBuilder();
        headers.append("HTTP/1.1 ").append(statusCode).append(" ").append(statusText).append("\r\n");
        headers.append("Content-Type: ").append(contentType).append("\r\n");
        headers.append("Content-Length: ").append(length).append("\r\n");
        headers.append("Access-Control-Allow-Origin: *\r\n");
        headers.append("Access-Control-Allow-Private-Network: true\r\n");
        headers.append("Access-Control-Allow-Methods: GET, POST, OPTIONS\r\n");
        headers.append("Access-Control-Allow-Headers: *\r\n");
        headers.append("Cache-Control: no-store\r\n");
        headers.append("Connection: close\r\n\r\n");
        out.write(headers.toString().getBytes(StandardCharsets.UTF_8));
        if (body != null && length > 0) {
            out.write(body, offset, length);
        }
        out.flush();
    }
}
