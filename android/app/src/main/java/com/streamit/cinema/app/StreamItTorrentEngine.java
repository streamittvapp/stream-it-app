package com.streamit.cinema.app;

import org.json.JSONObject;
import org.libtorrent4j.FileStorage;
import org.libtorrent4j.Priority;
import org.libtorrent4j.SessionHandle;
import org.libtorrent4j.SessionManager;
import org.libtorrent4j.Sha1Hash;
import org.libtorrent4j.TorrentFlags;
import org.libtorrent4j.TorrentHandle;
import org.libtorrent4j.TorrentInfo;
import org.libtorrent4j.TorrentStatus;

import java.io.File;
import java.io.OutputStream;
import java.io.RandomAccessFile;
import java.net.Socket;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Locale;

/**
 * Native Embedded BitTorrent Sequential Streaming Engine (libtorrent4j C++).
 * Connects directly to ThePirateBay, YTS, 1337x, RARBG & Torrentio swarms
 * and serves HTTP/1.1 206 Partial Content byte-range video directly to Media3 ExoPlayer.
 */
public class StreamItTorrentEngine {
    private static final String[] PUBLIC_TRACKERS = new String[]{
            "udp://tracker.opentrackr.org:1337/announce",
            "udp://open.stealth.si:80/announce",
            "udp://tracker.torrent.eu.org:451/announce",
            "udp://tracker.bittor.pw:1337/announce",
            "udp://public.popcorn-tracker.org:6969/announce",
            "udp://tracker.dler.org:6969/announce",
            "udp://exodus.desync.com:6969/announce",
            "udp://open.demonii.com:1337/announce",
            "udp://tracker.openbittorrent.com:6969/announce",
            "udp://tracker.tiny-vps.com:6969/announce",
            "udp://tracker.moeking.me:6969/announce",
            "http://tracker.opentrackr.org:1337/announce"
    };

    private final File cacheRootDir;
    private final Object lock = new Object();
    private SessionManager sessionManager;
    private volatile boolean started = false;

    private volatile String activeHash = "";
    private volatile int activeFileIdx = -1;
    private volatile long activeFileOffset = 0L;
    private volatile long activeFileSize = 0L;
    private volatile String activeFileName = "";
    private volatile File activeVideoFile = null;
    private volatile int activePieceLength = 0;
    private volatile int activeNumPieces = 0;
    private volatile TorrentHandle activeHandle = null;
    private volatile String activeStage = "idle";
    private volatile long activeSessionSeq = 0L;

    public StreamItTorrentEngine(File appCacheDir) {
        this.cacheRootDir = new File(appCacheDir != null ? appCacheDir : new File("/data/local/tmp"), "streamit_torrents");
        if (!this.cacheRootDir.exists()) {
            //noinspection ResultOfMethodCallIgnored
            this.cacheRootDir.mkdirs();
        }
    }

    public synchronized void ensureStarted() {
        if (started && sessionManager != null && sessionManager.isRunning()) {
            return;
        }
        try {
            if (sessionManager == null) {
                sessionManager = new SessionManager();
            }
            if (!sessionManager.isRunning()) {
                sessionManager.start();
            }
            started = true;
        } catch (Throwable t) {
            started = false;
        }
    }

    public synchronized void stopActiveTorrent() {
        activeSessionSeq++;
        activeStage = "stopped";
        try {
            if (sessionManager != null && sessionManager.isRunning() && activeHandle != null && activeHandle.isValid()) {
                sessionManager.remove(activeHandle, SessionHandle.DELETE_FILES);
            }
        } catch (Throwable ignored) {
        }
        activeHandle = null;
        activeHash = "";
        activeFileIdx = -1;
        activeFileOffset = 0L;
        activeFileSize = 0L;
        activeFileName = "";
        activeVideoFile = null;
        activePieceLength = 0;
        activeNumPieces = 0;
        cleanupCacheDir();
    }

    public synchronized void shutdown() {
        stopActiveTorrent();
        try {
            if (sessionManager != null && sessionManager.isRunning()) {
                sessionManager.stop();
            }
        } catch (Throwable ignored) {
        }
        started = false;
    }

    private void cleanupCacheDir() {
        try {
            File[] children = cacheRootDir.listFiles();
            if (children != null) {
                for (File f : children) {
                    deleteRecursively(f);
                }
            }
        } catch (Throwable ignored) {
        }
    }

    private void deleteRecursively(File f) {
        if (f == null || !f.exists()) return;
        if (f.isDirectory()) {
            File[] list = f.listFiles();
            if (list != null) {
                for (File c : list) {
                    deleteRecursively(c);
                }
            }
        }
        //noinspection ResultOfMethodCallIgnored
        f.delete();
    }

    private String buildMagnetUri(String infoHash, String title) {
        StringBuilder sb = new StringBuilder();
        sb.append("magnet:?xt=urn:btih:").append(infoHash.toLowerCase(Locale.US));
        try {
            if (title != null && !title.trim().isEmpty()) {
                sb.append("&dn=").append(URLEncoder.encode(title.trim(), "UTF-8"));
            }
            for (String tr : PUBLIC_TRACKERS) {
                sb.append("&tr=").append(URLEncoder.encode(tr, "UTF-8"));
            }
        } catch (Exception ignored) {
        }
        return sb.toString();
    }

    private boolean isVideoFileName(String path) {
        if (path == null) return false;
        String lower = path.toLowerCase(Locale.US);
        if (lower.contains("sample") && lower.length() < 60) return false;
        return lower.endsWith(".mp4") || lower.endsWith(".mkv") || lower.endsWith(".webm")
                || lower.endsWith(".m4v") || lower.endsWith(".avi") || lower.endsWith(".mov") || lower.endsWith(".ts");
    }

    public boolean prepareTorrent(String rawHash, int requestedFileIdx, String title) {
        if (rawHash == null) return false;
        String cleanHash = rawHash.trim().toLowerCase(Locale.US).replaceAll("[^a-f0-9]", "");
        if (cleanHash.length() < 32) return false;

        synchronized (lock) {
            ensureStarted();
            if (!started || sessionManager == null) {
                activeStage = "engine_error";
                return false;
            }

            // Already prepared and valid
            if (cleanHash.equals(activeHash) && activeHandle != null && activeHandle.isValid() && activeVideoFile != null) {
                if (requestedFileIdx < 0 || requestedFileIdx == activeFileIdx) {
                    return true;
                }
            }

            // Switch to new torrent: cleanly drop old one and reclaim cache space
            stopActiveTorrent();
            long mySeq = ++activeSessionSeq;
            activeHash = cleanHash;
            activeStage = "fetching_metadata";

            File saveDir = new File(cacheRootDir, cleanHash);
            if (!saveDir.exists()) {
                //noinspection ResultOfMethodCallIgnored
                saveDir.mkdirs();
            }

            String magnet = buildMagnetUri(cleanHash, title);
            byte[] tiBytes = null;
            try {
                tiBytes = sessionManager.fetchMagnet(magnet, 24, saveDir);
            } catch (Throwable ignored) {
            }

            if (mySeq != activeSessionSeq) {
                return false;
            }

            if (tiBytes == null || tiBytes.length == 0) {
                activeStage = "metadata_timeout";
                return false;
            }

            try {
                TorrentInfo ti = new TorrentInfo(tiBytes);
                if (!ti.isValid()) {
                    activeStage = "invalid_torrent";
                    return false;
                }

                FileStorage fs = ti.files();
                int numFiles = fs.numFiles();
                if (numFiles <= 0) {
                    activeStage = "empty_torrent";
                    return false;
                }

                int chosenIdx = -1;
                if (requestedFileIdx >= 0 && requestedFileIdx < numFiles) {
                    chosenIdx = requestedFileIdx;
                } else {
                    long maxVidSize = -1L;
                    int largestAnyIdx = 0;
                    long maxAnySize = -1L;
                    for (int i = 0; i < numFiles; i++) {
                        long fSize = fs.fileSize(i);
                        String fPath = fs.filePath(i);
                        if (fSize > maxAnySize) {
                            maxAnySize = fSize;
                            largestAnyIdx = i;
                        }
                        if (isVideoFileName(fPath) && fSize > maxVidSize) {
                            maxVidSize = fSize;
                            chosenIdx = i;
                        }
                    }
                    if (chosenIdx < 0) {
                        chosenIdx = largestAnyIdx;
                    }
                }

                activeStage = "starting_swarm";
                sessionManager.download(ti, saveDir);

                TorrentHandle handle = null;
                Sha1Hash sha1 = ti.infoHash();
                for (int wait = 0; wait < 20; wait++) {
                    handle = sessionManager.find(sha1);
                    if (handle != null && handle.isValid()) break;
                    Thread.sleep(100);
                }

                if (handle == null || !handle.isValid()) {
                    activeStage = "handle_failed";
                    return false;
                }

                // Prioritize ONLY the target video file so zero bandwidth is wasted on extras/samples
                Priority[] filePriorities = new Priority[numFiles];
                for (int i = 0; i < numFiles; i++) {
                    filePriorities[i] = (i == chosenIdx) ? Priority.DEFAULT : Priority.IGNORE;
                }
                handle.prioritizeFiles(filePriorities);
                handle.setFlags(TorrentFlags.SEQUENTIAL_DOWNLOAD);
                handle.resume();

                long fileOffset = fs.fileOffset(chosenIdx);
                long fileSize = fs.fileSize(chosenIdx);
                String relPath = fs.filePath(chosenIdx);
                int pieceLen = ti.pieceLength();
                int numPieces = ti.numPieces();

                activeHandle = handle;
                activeFileIdx = chosenIdx;
                activeFileOffset = fileOffset;
                activeFileSize = fileSize;
                activeFileName = relPath;
                activeVideoFile = new File(saveDir, relPath);
                activePieceLength = pieceLen;
                activeNumPieces = numPieces;

                // Prioritize first 5 pieces + last 2 pieces (MP4 moov atom & MKV cues)
                int firstPiece = (int) (fileOffset / pieceLen);
                int lastPiece = (int) Math.min(numPieces - 1, (fileOffset + Math.max(0, fileSize - 1)) / pieceLen);
                for (int p = firstPiece; p <= Math.min(lastPiece, firstPiece + 4); p++) {
                    handle.piecePriority(p, Priority.TOP_PRIORITY);
                    handle.setPieceDeadline(p, (p - firstPiece) * 60 + 50);
                }
                if (lastPiece > firstPiece + 4) {
                    handle.piecePriority(lastPiece, Priority.TOP_PRIORITY);
                    handle.setPieceDeadline(lastPiece, 120);
                    if (lastPiece - 1 > firstPiece + 4) {
                        handle.piecePriority(lastPiece - 1, Priority.TOP_PRIORITY);
                        handle.setPieceDeadline(lastPiece - 1, 180);
                    }
                }

                activeStage = "buffering";
                return true;
            } catch (Throwable t) {
                activeStage = "prepare_error";
                return false;
            }
        }
    }

    private void prioritizeWindowForByteOffset(long fileBytePos) {
        TorrentHandle handle = activeHandle;
        int pieceLen = activePieceLength;
        int numPieces = activeNumPieces;
        if (handle == null || !handle.isValid() || pieceLen <= 0 || numPieces <= 0) return;
        try {
            int startPiece = (int) ((activeFileOffset + fileBytePos) / pieceLen);
            int maxFilePiece = (int) Math.min(numPieces - 1, (activeFileOffset + Math.max(0, activeFileSize - 1)) / pieceLen);
            int endPiece = Math.min(maxFilePiece, startPiece + 10);
            for (int p = startPiece; p <= endPiece; p++) {
                if (!handle.havePiece(p)) {
                    handle.piecePriority(p, Priority.TOP_PRIORITY);
                    handle.setPieceDeadline(p, (p - startPiece) * 80 + 40);
                }
            }
        } catch (Throwable ignored) {
        }
    }

    private boolean waitForPiece(int pieceIdx, long seqSnap, int timeoutMs) {
        long deadline = System.currentTimeMillis() + timeoutMs;
        while (System.currentTimeMillis() < deadline) {
            if (seqSnap != activeSessionSeq) return false;
            TorrentHandle handle = activeHandle;
            if (handle == null || !handle.isValid()) return false;
            try {
                if (handle.havePiece(pieceIdx)) {
                    return true;
                }
            } catch (Throwable ignored) {
                return false;
            }
            try {
                Thread.sleep(120);
            } catch (InterruptedException ie) {
                return false;
            }
        }
        return false;
    }

    public void serveHttpRangeStream(Socket client, OutputStream out, String method, String rangeHeader, String rawHash, int fileIdx, String title) throws Exception {
        if (!prepareTorrent(rawHash, fileIdx, title)) {
            byte[] err = "{\"ok\":false,\"error\":\"Torrent metadata unavailable or timed out\"}".getBytes(StandardCharsets.UTF_8);
            writeSimpleHttp(out, 503, "application/json; charset=utf-8", err);
            return;
        }

        long seqSnap = activeSessionSeq;
        long totalLen = activeFileSize;
        File targetFile = activeVideoFile;
        int pieceLen = activePieceLength;
        if (totalLen <= 0 || targetFile == null || pieceLen <= 0) {
            byte[] err = "{\"ok\":false,\"error\":\"Invalid torrent video file\"}".getBytes(StandardCharsets.UTF_8);
            writeSimpleHttp(out, 500, "application/json; charset=utf-8", err);
            return;
        }

        long rangeStart = 0L;
        long rangeEnd = totalLen - 1L;
        boolean isPartial = false;

        if (rangeHeader != null && rangeHeader.toLowerCase(Locale.US).startsWith("bytes=")) {
            isPartial = true;
            String spec = rangeHeader.substring(6).trim();
            int commaIdx = spec.indexOf(',');
            if (commaIdx > 0) spec = spec.substring(0, commaIdx).trim();
            int dashIdx = spec.indexOf('-');
            if (dashIdx >= 0) {
                String startStr = spec.substring(0, dashIdx).trim();
                String endStr = spec.substring(dashIdx + 1).trim();
                try {
                    if (!startStr.isEmpty()) {
                        rangeStart = Long.parseLong(startStr);
                        if (!endStr.isEmpty()) {
                            rangeEnd = Long.parseLong(endStr);
                        }
                    } else if (!endStr.isEmpty()) {
                        long suffix = Long.parseLong(endStr);
                        rangeStart = Math.max(0L, totalLen - suffix);
                    }
                } catch (Exception ignored) {
                }
            }
        }

        if (rangeStart < 0) rangeStart = 0;
        if (rangeEnd >= totalLen) rangeEnd = totalLen - 1;
        if (rangeStart > rangeEnd) {
            String resp = "HTTP/1.1 416 Range Not Satisfiable\r\n"
                    + "Content-Range: bytes */" + totalLen + "\r\n"
                    + "Access-Control-Allow-Origin: *\r\n"
                    + "Connection: close\r\n\r\n";
            out.write(resp.getBytes(StandardCharsets.UTF_8));
            out.flush();
            return;
        }

        long contentLength = (rangeEnd - rangeStart) + 1L;
        String mimeType = guessVideoMimeType(activeFileName);

        StringBuilder hdr = new StringBuilder();
        hdr.append(isPartial ? "HTTP/1.1 206 Partial Content\r\n" : "HTTP/1.1 200 OK\r\n");
        hdr.append("Content-Type: ").append(mimeType).append("\r\n");
        hdr.append("Content-Length: ").append(contentLength).append("\r\n");
        hdr.append("Accept-Ranges: bytes\r\n");
        if (isPartial) {
            hdr.append("Content-Range: bytes ").append(rangeStart).append("-").append(rangeEnd).append("/").append(totalLen).append("\r\n");
        }
        hdr.append("Access-Control-Allow-Origin: *\r\n");
        hdr.append("Cache-Control: no-store\r\n");
        hdr.append("Connection: close\r\n\r\n");
        out.write(hdr.toString().getBytes(StandardCharsets.UTF_8));
        out.flush();

        if ("HEAD".equalsIgnoreCase(method)) {
            return;
        }

        // Prioritize the starting window right away
        prioritizeWindowForByteOffset(rangeStart);

        // Wait for the very first needed piece + disk file creation before reading
        int firstPieceNeeded = (int) ((activeFileOffset + rangeStart) / pieceLen);
        if (!waitForPiece(firstPieceNeeded, seqSnap, 45000)) {
            return;
        }

        long fileWaitDeadline = System.currentTimeMillis() + 5000;
        while (!targetFile.exists() && System.currentTimeMillis() < fileWaitDeadline && seqSnap == activeSessionSeq) {
            Thread.sleep(100);
        }
        if (!targetFile.exists()) {
            return;
        }

        activeStage = "streaming";
        byte[] buf = new byte[65536];
        long pos = rangeStart;
        long remaining = contentLength;
        int lastPrioritizedPiece = -1;

        try (RandomAccessFile raf = new RandomAccessFile(targetFile, "r")) {
            raf.seek(pos);
            while (remaining > 0 && seqSnap == activeSessionSeq && !client.isClosed()) {
                int curPiece = (int) ((activeFileOffset + pos) / pieceLen);
                if (curPiece != lastPrioritizedPiece) {
                    prioritizeWindowForByteOffset(pos);
                    lastPrioritizedPiece = curPiece;
                }
                if (!waitForPiece(curPiece, seqSnap, 35000)) {
                    break;
                }

                long pieceEndInFile = ((long) (curPiece + 1) * pieceLen) - activeFileOffset;
                long safeInPiece = Math.max(1L, pieceEndInFile - pos);
                int toRead = (int) Math.min(buf.length, Math.min(remaining, safeInPiece));

                int n = raf.read(buf, 0, toRead);
                if (n <= 0) {
                    Thread.sleep(100);
                    continue;
                }
                out.write(buf, 0, n);
                pos += n;
                remaining -= n;
            }
            out.flush();
        } catch (Exception ignored) {
            // Normal when ExoPlayer cancels a range request on seek or close
        }
    }

    public String getStatusJson() {
        JSONObject obj = new JSONObject();
        try {
            obj.put("ok", true);
            obj.put("stage", activeStage);
            obj.put("hash", activeHash);
            obj.put("fileName", activeFileName);
            obj.put("fileSize", activeFileSize);
            TorrentHandle handle = activeHandle;
            if (handle != null && handle.isValid()) {
                TorrentStatus st = handle.status();
                obj.put("downloadRate", st.downloadRate());
                obj.put("numPeers", st.numPeers());
                obj.put("numSeeds", st.numSeeds());
                obj.put("progress", st.progress());
            } else {
                obj.put("downloadRate", 0);
                obj.put("numPeers", 0);
                obj.put("numSeeds", 0);
                obj.put("progress", 0.0);
            }
        } catch (Exception ignored) {
        }
        return obj.toString();
    }

    private static String guessVideoMimeType(String name) {
        if (name == null) return "video/mp4";
        String lower = name.toLowerCase(Locale.US);
        if (lower.endsWith(".mkv")) return "video/x-matroska";
        if (lower.endsWith(".webm")) return "video/webm";
        if (lower.endsWith(".avi")) return "video/x-msvideo";
        if (lower.endsWith(".ts")) return "video/mp2t";
        return "video/mp4";
    }

    private static void writeSimpleHttp(OutputStream out, int code, String contentType, byte[] body) throws Exception {
        String statusText = (code == 200) ? "OK" : (code == 503 ? "Service Unavailable" : "Error");
        String hdr = "HTTP/1.1 " + code + " " + statusText + "\r\n"
                + "Content-Type: " + contentType + "\r\n"
                + "Content-Length: " + body.length + "\r\n"
                + "Access-Control-Allow-Origin: *\r\n"
                + "Connection: close\r\n\r\n";
        out.write(hdr.getBytes(StandardCharsets.UTF_8));
        out.write(body);
        out.flush();
    }
}
