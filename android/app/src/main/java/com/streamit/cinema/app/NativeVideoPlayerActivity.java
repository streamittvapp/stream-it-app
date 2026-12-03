package com.streamit.cinema.app;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.text.TextUtils;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.SeekBar;
import android.widget.TextView;

import androidx.annotation.OptIn;
import androidx.appcompat.app.AppCompatActivity;
import androidx.media3.common.C;
import androidx.media3.common.MediaItem;
import androidx.media3.common.PlaybackException;
import androidx.media3.common.Player;
import androidx.media3.common.Tracks;
import androidx.media3.common.util.UnstableApi;
import androidx.media3.datasource.DefaultHttpDataSource;
import androidx.media3.exoplayer.DefaultLoadControl;
import androidx.media3.exoplayer.ExoPlayer;
import androidx.media3.exoplayer.source.DefaultMediaSourceFactory;
import androidx.media3.ui.AspectRatioFrameLayout;
import androidx.media3.ui.PlayerView;

import org.json.JSONArray;
import org.json.JSONObject;

import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * STREAM IT v10.0 — 100% Native Android TV 4K HDR ExoPlayer Activity.
 * - Zero WebView, Zero iframe, Zero "Please Disable Sandbox"!
 * - Native hardware-accelerated H.264 / H.265 HEVC / VP9 / AV1 via Media3 ExoPlayer
 * - Built-in live Source Picker (Nebula 1080p + ThePirateBay / YTS / 1337x / Torrentio + Real-Debrid)
 * - Built-in Multi-Provider Hebrew Subtitles Picker (Wizdom Israel + OpenSubtitles + Stremio + Real-Time AI)
 * - Clean 10-foot Android TV D-Pad remote ergonomics
 */
@OptIn(markerClass = UnstableApi.class)
public class NativeVideoPlayerActivity extends AppCompatActivity {
    public static final String EXTRA_PAYLOAD = "streamit_player_payload";
    public static final String RESULT_ITEM_ID = "item_id";
    public static final String RESULT_POSITION_SEC = "position_sec";
    public static final String RESULT_DURATION_SEC = "duration_sec";

    private static final String SUB_PREFS = "streamit_native_sub_prefs";

    private ExoPlayer exoPlayer;
    private PlayerView playerView;
    private FrameLayout rootLayout;

    // Loading & Status HUD
    private LinearLayout loadingOverlay;
    private ProgressBar loadingSpinner;
    private TextView loadingStatusText;
    private TextView loadingSubStatusText;

    // Subtitle overlay (crisp RTL Hebrew on top of hardware surface)
    private TextView subtitleTextView;

    // Cinema Controls Overlay (Top + Bottom bar)
    private FrameLayout controlsOverlay;
    private TextView titleTextView;
    private TextView sourceBadgeTextView;
    private TextView liveStatsTextView;
    private TextView currentTimeTextView;
    private TextView totalTimeTextView;
    private SeekBar seekBar;
    private Button btnPlayPause;
    private Button btnSources;
    private Button btnSubtitles;
    private Button btnAudio;
    private Button btnClose;

    // Overlay Panels (Sources Picker & Subtitles Picker)
    private LinearLayout sidePanelContainer;
    private TextView sidePanelTitle;
    private LinearLayout sidePanelQuickBar;
    private ScrollView sidePanelScroll;
    private LinearLayout sidePanelList;

    // Toast banner
    private TextView toastTextView;

    // State
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final ExecutorService bgExecutor = Executors.newCachedThreadPool();

    private String itemId = "";
    private String itemType = "movie";
    private String mediaTitle = "";
    private String mediaSubtitle = "";
    private String imdbId = "";
    private String tmdbId = "";
    private String season = "1";
    private String episode = "1";
    private String origLang = "en";
    private String year = "";
    private String debridProvider = "";
    private String debridKey = "";
    private long startOffsetMs = 0L;

    private final List<JSONObject> availableSources = new ArrayList<>();
    private int activeSourceIdx = -1;
    private boolean activeSourceIsTorrent = false;

    private final List<JSONObject> availableSubTracks = new ArrayList<>();
    private final List<JSONObject> availableEngTracks = new ArrayList<>();
    private String activeSubTrackId = "";
    private boolean subtitlesEnabled = true;

    private static class SubtitleCue {
        final long startMs;
        final long endMs;
        String text;

        SubtitleCue(long startMs, long endMs, String text) {
            this.startMs = startMs;
            this.endMs = endMs;
            this.text = text;
        }
    }

    private volatile List<SubtitleCue> parsedCues = new ArrayList<>();
    private volatile long subOffsetMs = 0L;
    private float subFontSizeSp = 26f;
    private boolean subYellowColor = false;

    private boolean controlsVisible = true;
    private String openPanelMode = ""; // "" | "sources" | "subtitles" | "audio"
    private boolean isDestroyedFlag = false;
    private volatile int aiTranslationSession = 0;

    private final Runnable hideControlsRunnable = () -> {
        if (openPanelMode.isEmpty() && exoPlayer != null && exoPlayer.isPlaying()) {
            setControlsVisible(false);
        }
    };

    private final Runnable hideToastRunnable = () -> {
        if (toastTextView != null) {
            toastTextView.setVisibility(View.GONE);
        }
    };

    private final Runnable uiTickRunnable = new Runnable() {
        @Override
        public void run() {
            if (isDestroyedFlag) return;
            updatePlaybackUiTick();
            mainHandler.postDelayed(this, 200);
        }
    };

    private final Runnable torrentStatsRunnable = new Runnable() {
        @Override
        public void run() {
            if (isDestroyedFlag) return;
            if (activeSourceIsTorrent) {
                StreamItEmbeddedServer srv = StreamItEmbeddedServer.getActiveInstance();
                if (srv != null && srv.getTorrentEngine() != null) {
                    try {
                        JSONObject st = new JSONObject(srv.getTorrentEngine().getStatusJson());
                        int peers = st.optInt("numPeers", 0);
                        int seeds = st.optInt("numSeeds", 0);
                        int rateBps = st.optInt("downloadRate", 0);
                        String stage = st.optString("stage", "");
                        double mbps = rateBps / (1024.0 * 1024.0);
                        String statStr = String.format(Locale.US, "🏴‍☠️ P2P • 👤 %d זורמים (%d) • %.2f MB/s", peers, seeds, mbps);
                        if (liveStatsTextView != null) {
                            liveStatsTextView.setText(statStr);
                            liveStatsTextView.setVisibility(View.VISIBLE);
                        }
                        if (loadingOverlay != null && loadingOverlay.getVisibility() == View.VISIBLE && loadingSubStatusText != null) {
                            String stageHe = "מתחבר לזורמי PirateBay / YTS...";
                            if ("fetching_metadata".equals(stage)) stageHe = "טוען מטא-דאטה מהרשת...";
                            else if ("buffering".equals(stage) || "streaming".equals(stage)) stageHe = "טוען באפר וידאו ישיר...";
                            loadingSubStatusText.setText(stageHe + "\n" + statStr);
                        }
                    } catch (Exception ignored) {
                    }
                }
                mainHandler.postDelayed(this, 1000);
            }
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN);

        loadSavedSubtitlePrefs();
        buildCinemaUi();
        initExoPlayer();
        parseIntentPayloadAndStart();
        mainHandler.post(uiTickRunnable);
    }

    private void loadSavedSubtitlePrefs() {
        try {
            SharedPreferences sp = getSharedPreferences(SUB_PREFS, Context.MODE_PRIVATE);
            subFontSizeSp = sp.getFloat("font_sp", 26f);
            subYellowColor = sp.getBoolean("yellow", false);
        } catch (Exception ignored) {
        }
    }

    private void saveSubtitlePrefs() {
        try {
            getSharedPreferences(SUB_PREFS, Context.MODE_PRIVATE)
                    .edit()
                    .putFloat("font_sp", subFontSizeSp)
                    .putBoolean("yellow", subYellowColor)
                    .apply();
        } catch (Exception ignored) {
        }
    }

    private int dp(int v) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()));
    }

    private GradientDrawable makeCardBg(int fillColor, int strokeColor, int strokeWidthDp, int radiusDp) {
        GradientDrawable gd = new GradientDrawable();
        gd.setColor(fillColor);
        gd.setCornerRadius(dp(radiusDp));
        if (strokeWidthDp > 0) {
            gd.setStroke(dp(strokeWidthDp), strokeColor);
        }
        return gd;
    }

    private void styleFocusableTvButton(Button btn, boolean primary) {
        btn.setAllCaps(false);
        btn.setTextColor(Color.WHITE);
        btn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        btn.setTypeface(Typeface.DEFAULT_BOLD);
        btn.setFocusable(true);
        btn.setFocusableInTouchMode(true);
        btn.setPadding(dp(18), dp(10), dp(18), dp(10));

        final int normalBg = primary ? Color.parseColor("#B91C1C") : Color.parseColor("#1E2430");
        final int focusedBg = primary ? Color.parseColor("#DC2626") : Color.parseColor("#334155");
        final int normalStroke = primary ? Color.parseColor("#EF4444") : Color.parseColor("#334155");

        btn.setBackground(makeCardBg(normalBg, normalStroke, 1, 8));
        btn.setOnFocusChangeListener((v, hasFocus) -> {
            if (hasFocus) {
                v.setBackground(makeCardBg(focusedBg, Color.WHITE, 2, 8));
                v.setScaleX(1.04f);
                v.setScaleY(1.04f);
            } else {
                v.setBackground(makeCardBg(normalBg, normalStroke, 1, 8));
                v.setScaleX(1.0f);
                v.setScaleY(1.0f);
            }
        });
    }

    private void buildCinemaUi() {
        rootLayout = new FrameLayout(this);
        rootLayout.setBackgroundColor(Color.BLACK);
        rootLayout.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);

        // 1. Hardware ExoPlayer Surface
        playerView = new PlayerView(this);
        playerView.setUseController(false);
        playerView.setResizeMode(AspectRatioFrameLayout.RESIZE_MODE_FIT);
        playerView.setBackgroundColor(Color.BLACK);
        playerView.setFocusable(false);
        rootLayout.addView(playerView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        // 2. Native Hebrew RTL Subtitle Overlay
        subtitleTextView = new TextView(this);
        subtitleTextView.setTextColor(subYellowColor ? Color.parseColor("#FDE047") : Color.WHITE);
        subtitleTextView.setTextSize(TypedValue.COMPLEX_UNIT_SP, subFontSizeSp);
        subtitleTextView.setTypeface(Typeface.DEFAULT_BOLD);
        subtitleTextView.setGravity(Gravity.CENTER);
        subtitleTextView.setTextDirection(View.TEXT_DIRECTION_RTL);
        subtitleTextView.setShadowLayer(6f, 0f, 2f, Color.BLACK);
        subtitleTextView.setPadding(dp(24), dp(8), dp(24), dp(8));
        subtitleTextView.setBackground(makeCardBg(Color.parseColor("#A6000000"), 0, 0, 6));
        subtitleTextView.setVisibility(View.GONE);
        FrameLayout.LayoutParams subLp = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        subLp.gravity = Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL;
        subLp.bottomMargin = dp(52);
        subLp.leftMargin = dp(48);
        subLp.rightMargin = dp(48);
        rootLayout.addView(subtitleTextView, subLp);

        // 3. Loading Overlay
        loadingOverlay = new LinearLayout(this);
        loadingOverlay.setOrientation(LinearLayout.VERTICAL);
        loadingOverlay.setGravity(Gravity.CENTER);
        loadingOverlay.setBackgroundColor(Color.parseColor("#CC07090E"));
        loadingOverlay.setPadding(dp(32), dp(32), dp(32), dp(32));

        loadingSpinner = new ProgressBar(this);
        loadingSpinner.setIndeterminate(true);
        LinearLayout.LayoutParams spLp = new LinearLayout.LayoutParams(dp(56), dp(56));
        spLp.bottomMargin = dp(18);
        loadingOverlay.addView(loadingSpinner, spLp);

        loadingStatusText = new TextView(this);
        loadingStatusText.setText("מאתר את מקור השידור האיכותי ביותר (4K / 1080p)...");
        loadingStatusText.setTextColor(Color.WHITE);
        loadingStatusText.setTextSize(TypedValue.COMPLEX_UNIT_SP, 20);
        loadingStatusText.setTypeface(Typeface.DEFAULT_BOLD);
        loadingStatusText.setGravity(Gravity.CENTER);
        loadingOverlay.addView(loadingStatusText);

        loadingSubStatusText = new TextView(this);
        loadingSubStatusText.setText("מתחבר למאגר PirateBay / YTS / Nebula 1080p וכתוביות Wizdom ישראל");
        loadingSubStatusText.setTextColor(Color.parseColor("#CBD5E1"));
        loadingSubStatusText.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        loadingSubStatusText.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams subStLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        subStLp.topMargin = dp(8);
        loadingOverlay.addView(loadingSubStatusText, subStLp);

        rootLayout.addView(loadingOverlay, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        // 4. Clean Cinema Controls HUD (Top Info + Bottom Transport & Pickers)
        controlsOverlay = new FrameLayout(this);
        controlsOverlay.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);

        // Top Bar
        LinearLayout topBar = new LinearLayout(this);
        topBar.setOrientation(LinearLayout.VERTICAL);
        topBar.setBackgroundColor(Color.parseColor("#CC0A0D14"));
        topBar.setPadding(dp(32), dp(18), dp(32), dp(16));

        LinearLayout topRow = new LinearLayout(this);
        topRow.setOrientation(LinearLayout.HORIZONTAL);
        topRow.setGravity(Gravity.CENTER_VERTICAL);

        titleTextView = new TextView(this);
        titleTextView.setTextColor(Color.WHITE);
        titleTextView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 21);
        titleTextView.setTypeface(Typeface.DEFAULT_BOLD);
        titleTextView.setMaxLines(1);
        titleTextView.setEllipsize(TextUtils.TruncateAt.END);
        LinearLayout.LayoutParams titleLp = new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f);
        topRow.addView(titleTextView, titleLp);

        sourceBadgeTextView = new TextView(this);
        sourceBadgeTextView.setTextColor(Color.WHITE);
        sourceBadgeTextView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        sourceBadgeTextView.setTypeface(Typeface.DEFAULT_BOLD);
        sourceBadgeTextView.setPadding(dp(12), dp(5), dp(12), dp(5));
        sourceBadgeTextView.setBackground(makeCardBg(Color.parseColor("#B91C1C"), Color.parseColor("#EF4444"), 1, 6));
        topRow.addView(sourceBadgeTextView);

        topBar.addView(topRow);

        liveStatsTextView = new TextView(this);
        liveStatsTextView.setTextColor(Color.parseColor("#94A3B8"));
        liveStatsTextView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        liveStatsTextView.setVisibility(View.GONE);
        LinearLayout.LayoutParams lsLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        lsLp.topMargin = dp(4);
        topBar.addView(liveStatsTextView, lsLp);

        FrameLayout.LayoutParams topLp = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        topLp.gravity = Gravity.TOP;
        controlsOverlay.addView(topBar, topLp);

        // Bottom Bar
        LinearLayout bottomBar = new LinearLayout(this);
        bottomBar.setOrientation(LinearLayout.VERTICAL);
        bottomBar.setBackgroundColor(Color.parseColor("#E60A0D14"));
        bottomBar.setPadding(dp(32), dp(14), dp(32), dp(22));

        // Timeline Row (LTR so time progresses left-to-right naturally)
        LinearLayout timeRow = new LinearLayout(this);
        timeRow.setOrientation(LinearLayout.HORIZONTAL);
        timeRow.setLayoutDirection(View.LAYOUT_DIRECTION_LTR);
        timeRow.setGravity(Gravity.CENTER_VERTICAL);

        currentTimeTextView = new TextView(this);
        currentTimeTextView.setText("00:00");
        currentTimeTextView.setTextColor(Color.WHITE);
        currentTimeTextView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14);
        timeRow.addView(currentTimeTextView);

        seekBar = new SeekBar(this);
        seekBar.setMax(1000);
        seekBar.setFocusable(false);
        LinearLayout.LayoutParams sbLp = new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f);
        sbLp.leftMargin = dp(14);
        sbLp.rightMargin = dp(14);
        timeRow.addView(seekBar, sbLp);

        totalTimeTextView = new TextView(this);
        totalTimeTextView.setText("00:00");
        totalTimeTextView.setTextColor(Color.parseColor("#CBD5E1"));
        totalTimeTextView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14);
        timeRow.addView(totalTimeTextView);

        bottomBar.addView(timeRow);

        // Action Buttons Row
        LinearLayout btnRow = new LinearLayout(this);
        btnRow.setOrientation(LinearLayout.HORIZONTAL);
        btnRow.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams brLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        brLp.topMargin = dp(12);

        btnPlayPause = new Button(this);
        btnPlayPause.setText("⏸ השהה");
        styleFocusableTvButton(btnPlayPause, true);
        btnPlayPause.setOnClickListener(v -> togglePlayPause());

        btnSources = new Button(this);
        btnSources.setText("🎬 מקורות ואיכות (PirateBay / 1080p)");
        styleFocusableTvButton(btnSources, false);
        btnSources.setOnClickListener(v -> openSidePanel("sources"));

        btnSubtitles = new Button(this);
        btnSubtitles.setText("💬 כתוביות בעברית (Wizdom)");
        styleFocusableTvButton(btnSubtitles, false);
        btnSubtitles.setOnClickListener(v -> openSidePanel("subtitles"));

        btnAudio = new Button(this);
        btnAudio.setText("🔊 שמע");
        styleFocusableTvButton(btnAudio, false);
        btnAudio.setOnClickListener(v -> openSidePanel("audio"));

        btnClose = new Button(this);
        btnClose.setText("✕ יציאה");
        styleFocusableTvButton(btnClose, false);
        btnClose.setOnClickListener(v -> exitPlayerCleanly());

        LinearLayout.LayoutParams gapLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        gapLp.setMarginEnd(dp(12));

        btnRow.addView(btnPlayPause, gapLp);
        btnRow.addView(btnSources, new LinearLayout.LayoutParams(gapLp));
        btnRow.addView(btnSubtitles, new LinearLayout.LayoutParams(gapLp));
        btnRow.addView(btnAudio, new LinearLayout.LayoutParams(gapLp));
        btnRow.addView(btnClose);

        bottomBar.addView(btnRow, brLp);

        TextView remoteHint = new TextView(this);
        remoteHint.setText("שלט TV: ◀ / ▶ קפיצה 10 שניות  •  ▲ החלפת מקור/איכות  •  ▼ כתוביות וסנכרון  •  OK השהיה/ניגון");
        remoteHint.setTextColor(Color.parseColor("#94A3B8"));
        remoteHint.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        LinearLayout.LayoutParams rhLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        rhLp.topMargin = dp(8);
        bottomBar.addView(remoteHint, rhLp);

        FrameLayout.LayoutParams botLp = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        botLp.gravity = Gravity.BOTTOM;
        controlsOverlay.addView(bottomBar, botLp);

        rootLayout.addView(controlsOverlay, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));

        // 5. Right/Center Modal Panel for Sources & Subtitles Pickers
        sidePanelContainer = new LinearLayout(this);
        sidePanelContainer.setOrientation(LinearLayout.VERTICAL);
        sidePanelContainer.setBackground(makeCardBg(Color.parseColor("#F20D111A"), Color.parseColor("#334155"), 1, 10));
        sidePanelContainer.setPadding(dp(22), dp(20), dp(22), dp(20));
        sidePanelContainer.setVisibility(View.GONE);
        sidePanelContainer.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);

        sidePanelTitle = new TextView(this);
        sidePanelTitle.setTextColor(Color.WHITE);
        sidePanelTitle.setTextSize(TypedValue.COMPLEX_UNIT_SP, 20);
        sidePanelTitle.setTypeface(Typeface.DEFAULT_BOLD);
        LinearLayout.LayoutParams sptLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        sptLp.bottomMargin = dp(12);
        sidePanelContainer.addView(sidePanelTitle, sptLp);

        sidePanelQuickBar = new LinearLayout(this);
        sidePanelQuickBar.setOrientation(LinearLayout.HORIZONTAL);
        sidePanelQuickBar.setVisibility(View.GONE);
        LinearLayout.LayoutParams spqLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        spqLp.bottomMargin = dp(12);
        sidePanelContainer.addView(sidePanelQuickBar, spqLp);

        sidePanelScroll = new ScrollView(this);
        sidePanelScroll.setFocusable(false);
        sidePanelList = new LinearLayout(this);
        sidePanelList.setOrientation(LinearLayout.VERTICAL);
        sidePanelScroll.addView(sidePanelList, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        sidePanelContainer.addView(sidePanelScroll, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));

        FrameLayout.LayoutParams panelLp = new FrameLayout.LayoutParams(dp(560), ViewGroup.LayoutParams.MATCH_PARENT);
        panelLp.gravity = Gravity.END | Gravity.CENTER_VERTICAL;
        panelLp.topMargin = dp(32);
        panelLp.bottomMargin = dp(32);
        panelLp.setMarginEnd(dp(28));
        rootLayout.addView(sidePanelContainer, panelLp);

        // 6. Crisp Toast Banner
        toastTextView = new TextView(this);
        toastTextView.setTextColor(Color.WHITE);
        toastTextView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
        toastTextView.setTypeface(Typeface.DEFAULT_BOLD);
        toastTextView.setPadding(dp(20), dp(10), dp(20), dp(10));
        toastTextView.setBackground(makeCardBg(Color.parseColor("#E6111827"), Color.parseColor("#EF4444"), 1, 8));
        toastTextView.setVisibility(View.GONE);
        FrameLayout.LayoutParams toastLp = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        toastLp.gravity = Gravity.TOP | Gravity.CENTER_HORIZONTAL;
        toastLp.topMargin = dp(82);
        rootLayout.addView(toastTextView, toastLp);

        setContentView(rootLayout);
    }

    private void initExoPlayer() {
        DefaultLoadControl loadControl = new DefaultLoadControl.Builder()
                .setBufferDurationsMs(15000, 60000, 2000, 4000)
                .build();

        DefaultHttpDataSource.Factory httpFactory = new DefaultHttpDataSource.Factory()
                .setAllowCrossProtocolRedirects(true)
                .setConnectTimeoutMs(15000)
                .setReadTimeoutMs(25000)
                .setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36");

        exoPlayer = new ExoPlayer.Builder(this)
                .setLoadControl(loadControl)
                .setMediaSourceFactory(new DefaultMediaSourceFactory(this).setDataSourceFactory(httpFactory))
                .build();

        exoPlayer.addListener(new Player.Listener() {
            @Override
            public void onPlaybackStateChanged(int playbackState) {
                if (playbackState == Player.STATE_READY) {
                    if (loadingOverlay != null) loadingOverlay.setVisibility(View.GONE);
                    if (startOffsetMs > 15000 && exoPlayer.getCurrentPosition() < 5000 && exoPlayer.getDuration() > startOffsetMs + 10000) {
                        exoPlayer.seekTo(startOffsetMs);
                        startOffsetMs = 0L;
                    }
                    scheduleControlsAutoHide();
                } else if (playbackState == Player.STATE_BUFFERING) {
                    if (loadingOverlay != null && exoPlayer.getCurrentPosition() < 1500) {
                        loadingOverlay.setVisibility(View.VISIBLE);
                    }
                } else if (playbackState == Player.STATE_ENDED) {
                    setControlsVisible(true);
                }
            }

            @Override
            public void onIsPlayingChanged(boolean isPlaying) {
                if (btnPlayPause != null) {
                    btnPlayPause.setText(isPlaying ? "⏸ השהה" : "▶ המשך");
                }
                if (isPlaying) {
                    scheduleControlsAutoHide();
                }
            }

            @Override
            public void onPlayerError(PlaybackException error) {
                showToast("מקור השידור נתקל בשגיאה — עובר אוטומטית למקור הבא...");
                tryNextAvailableSource();
            }
        });

        playerView.setPlayer(exoPlayer);
    }

    private void parseIntentPayloadAndStart() {
        String raw = getIntent() != null ? getIntent().getStringExtra(EXTRA_PAYLOAD) : null;
        if (raw == null || raw.trim().isEmpty()) {
            finish();
            return;
        }
        try {
            JSONObject p = new JSONObject(raw);
            itemId = p.optString("id", "");
            itemType = p.optString("type", "movie");
            mediaTitle = p.optString("title", "STREAM IT");
            mediaSubtitle = p.optString("subtitle", "");
            imdbId = p.optString("imdbId", "");
            tmdbId = p.optString("tmdbId", "");
            season = String.valueOf(p.optInt("season", 1));
            episode = String.valueOf(p.optInt("episode", 1));
            origLang = p.optString("origLang", "en");
            year = p.optString("year", "");
            debridProvider = p.optString("debridProvider", "");
            debridKey = p.optString("debridKey", "");
            startOffsetMs = Math.max(0L, p.optLong("startPositionSec", 0L) * 1000L);

            String fullTitle = mediaSubtitle.isEmpty() ? mediaTitle : (mediaTitle + " — " + mediaSubtitle);
            titleTextView.setText(fullTitle);

            String immediateUrl = p.optString("streamUrl", "").trim();
            String immediateLabel = p.optString("sourceLabel", "").trim();
            boolean immediateTorrent = p.optBoolean("isTorrent", false);
            JSONArray passedSources = p.optJSONArray("sources");
            if (passedSources != null) {
                for (int i = 0; i < passedSources.length(); i++) {
                    JSONObject sObj = passedSources.optJSONObject(i);
                    if (sObj != null) availableSources.add(sObj);
                }
            }

            // Load multi-provider Hebrew subtitles in parallel immediately (except Live TV)
            if (!"channel".equalsIgnoreCase(itemType) && !imdbId.isEmpty()) {
                loadSubtitleProvidersAsync();
            }

            if (!immediateUrl.isEmpty()) {
                JSONObject forced = new JSONObject();
                forced.put("id", "selected-source");
                forced.put("badge", immediateLabel.isEmpty() ? ("channel".equalsIgnoreCase(itemType) ? "LIVE HD" : "1080p HD") : immediateLabel);
                forced.put("title", immediateLabel.isEmpty() ? mediaTitle : immediateLabel);
                forced.put("streamUrl", immediateUrl);
                forced.put("isTorrent", immediateTorrent);
                availableSources.add(0, forced);
                playSourceAtIndex(0);
                // Also load full PirateBay/YTS/Direct sources list in background so user can switch live!
                if (!"channel".equalsIgnoreCase(itemType)) {
                    loadAllSourcesAsync(false);
                }
            } else if (!availableSources.isEmpty()) {
                playSourceAtIndex(0);
                loadAllSourcesAsync(false);
            } else {
                loadAllSourcesAsync(true);
            }
        } catch (Exception e) {
            showToast("שגיאה בטעינת נתוני הסרט");
            finish();
        }
    }

    private void loadAllSourcesAsync(boolean autoStartBest) {
        bgExecutor.execute(() -> {
            StreamItEmbeddedServer srv = StreamItEmbeddedServer.getActiveInstance();
            if (srv == null) return;
            String rawJson = srv.fetchAllStreamSourcesSync(
                    itemType, imdbId, tmdbId, season, episode, origLang, mediaTitle, year, debridProvider, debridKey
            );
            try {
                JSONObject root = new JSONObject(rawJson);
                JSONArray arr = root.optJSONArray("streams");
                List<JSONObject> fetched = new ArrayList<>();
                if (arr != null) {
                    for (int i = 0; i < arr.length(); i++) {
                        JSONObject o = arr.optJSONObject(i);
                        if (o != null && o.optString("streamUrl", "").startsWith("http")) {
                            fetched.add(o);
                        }
                    }
                }
                mainHandler.post(() -> {
                    if (isDestroyedFlag) return;
                    if (!fetched.isEmpty()) {
                        // Merge fetched sources without duplicating already-playing item
                        String activeUrl = (activeSourceIdx >= 0 && activeSourceIdx < availableSources.size())
                                ? availableSources.get(activeSourceIdx).optString("streamUrl", "")
                                : "";
                        for (JSONObject f : fetched) {
                            String fUrl = f.optString("streamUrl", "");
                            boolean exists = fUrl.equals(activeUrl);
                            if (!exists) {
                                for (JSONObject ex : availableSources) {
                                    if (fUrl.equals(ex.optString("streamUrl", ""))) {
                                        exists = true;
                                        break;
                                    }
                                }
                            }
                            if (!exists) {
                                availableSources.add(f);
                            }
                        }
                        btnSources.setText("🎬 מקורות (" + availableSources.size() + ")");
                        if ("sources".equals(openPanelMode)) {
                            populateSourcesPanel();
                        }
                        if (autoStartBest && activeSourceIdx < 0) {
                            playSourceAtIndex(0);
                        }
                    } else if (autoStartBest && activeSourceIdx < 0) {
                        loadingStatusText.setText("לא נמצאו מקורות שידור זמינים כרגע לכותר זה.");
                        loadingSubStatusText.setText("לחץ חזור לבחירת כותר אחר.");
                        loadingSpinner.setVisibility(View.GONE);
                    }
                });
            } catch (Exception ignored) {
            }
        });
    }

    private void playSourceAtIndex(int idx) {
        if (idx < 0 || idx >= availableSources.size() || exoPlayer == null) return;
        activeSourceIdx = idx;
        JSONObject src = availableSources.get(idx);
        String url = src.optString("streamUrl", src.optString("url", "")).trim();
        String badge = src.optString("badge", src.optString("quality", "HD"));
        boolean isTor = src.optBoolean("isTorrent", url.contains("/api/torrent-stream"));
        boolean isDebrid = src.optBoolean("isDebrid", url.contains("/api/debrid-resolve"));

        activeSourceIsTorrent = isTor;
        sourceBadgeTextView.setText(badge);
        loadingOverlay.setVisibility(View.VISIBLE);
        loadingSpinner.setVisibility(View.VISIBLE);
        loadingStatusText.setText("טוען: " + badge);
        loadingSubStatusText.setText(isTor
                ? "מתחבר לזורמי PirateBay / YTS (P2P ישיר ללא סנדבוקס)..."
                : "מכין ניגון חומרה Native (ExoPlayer)...");

        if (!isTor) {
            liveStatsTextView.setVisibility(View.GONE);
            bgExecutor.execute(() -> {
                StreamItEmbeddedServer srv = StreamItEmbeddedServer.getActiveInstance();
                if (srv != null && srv.getTorrentEngine() != null) {
                    srv.getTorrentEngine().stopActiveTorrent();
                }
            });
        } else {
            mainHandler.removeCallbacks(torrentStatsRunnable);
            mainHandler.post(torrentStatsRunnable);
        }

        if (isDebrid) {
            String hash = src.optString("infoHash", "");
            int fIdx = src.optInt("fileIdx", -1);
            bgExecutor.execute(() -> {
                StreamItEmbeddedServer srv = StreamItEmbeddedServer.getActiveInstance();
                String resolved = (srv != null) ? srv.resolveDebridStreamSync(debridProvider, debridKey, hash, fIdx) : "";
                mainHandler.post(() -> {
                    if (isDestroyedFlag) return;
                    if (!resolved.isEmpty()) {
                        startExoPlayerUrl(resolved);
                    } else {
                        showToast("קישור Debrid לא זמין — מנסה מקור הבא...");
                        tryNextAvailableSource();
                    }
                });
            });
        } else {
            startExoPlayerUrl(url);
        }
    }

    private void startExoPlayerUrl(String mediaUrl) {
        if (exoPlayer == null || mediaUrl == null || mediaUrl.isEmpty()) return;
        try {
            long resumePos = exoPlayer.getCurrentPosition();
            if (resumePos > 10000 && startOffsetMs == 0L) {
                startOffsetMs = resumePos;
            }
            MediaItem mediaItem = MediaItem.fromUri(Uri.parse(mediaUrl));
            exoPlayer.setMediaItem(mediaItem);
            exoPlayer.prepare();
            exoPlayer.setPlayWhenReady(true);
        } catch (Exception e) {
            tryNextAvailableSource();
        }
    }

    private void tryNextAvailableSource() {
        int next = activeSourceIdx + 1;
        if (next < availableSources.size()) {
            playSourceAtIndex(next);
        } else {
            loadingStatusText.setText("כל מקורות השידור נכשלו לכותר זה.");
            loadingSubStatusText.setText("לחץ ▲ כדי לנסות מקור אחר או חזור לתפריט.");
            loadingSpinner.setVisibility(View.GONE);
            setControlsVisible(true);
        }
    }

    // =========================================================================
    // MULTI-PROVIDER HEBREW SUBTITLES (Wizdom Israel + OpenSubtitles + Stremio + AI)
    // =========================================================================
    private void loadSubtitleProvidersAsync() {
        bgExecutor.execute(() -> {
            StreamItEmbeddedServer srv = StreamItEmbeddedServer.getActiveInstance();
            if (srv == null) return;
            String rawJson = srv.fetchSubtitleProvidersSync(itemType, imdbId, season, episode);
            try {
                JSONObject root = new JSONObject(rawJson);
                JSONArray tracks = root.optJSONArray("tracks");
                JSONArray engTracks = root.optJSONArray("englishTracks");
                List<JSONObject> hebList = new ArrayList<>();
                List<JSONObject> engList = new ArrayList<>();
                if (tracks != null) {
                    for (int i = 0; i < tracks.length(); i++) {
                        JSONObject o = tracks.optJSONObject(i);
                        if (o != null) hebList.add(o);
                    }
                }
                if (engTracks != null) {
                    for (int i = 0; i < engTracks.length(); i++) {
                        JSONObject o = engTracks.optJSONObject(i);
                        if (o != null) engList.add(o);
                    }
                }
                mainHandler.post(() -> {
                    if (isDestroyedFlag) return;
                    availableSubTracks.clear();
                    availableSubTracks.addAll(hebList);
                    availableEngTracks.clear();
                    availableEngTracks.addAll(engList);

                    if (!availableSubTracks.isEmpty()) {
                        String bestProv = availableSubTracks.get(0).optString("providerLabel", "עברית");
                        btnSubtitles.setText("💬 כתוביות: " + bestProv + " (" + availableSubTracks.size() + ")");
                        activateSubtitleTrack(availableSubTracks.get(0));
                    } else if (!availableEngTracks.isEmpty()) {
                        btnSubtitles.setText("💬 כתוביות: AI בעברית");
                        startAiHebrewSubtitleFallback();
                    } else {
                        btnSubtitles.setText("💬 כתוביות (לא נמצאו)");
                    }

                    if ("subtitles".equals(openPanelMode)) {
                        populateSubtitlesPanel();
                    }
                });
            } catch (Exception ignored) {
            }
        });
    }

    private void activateSubtitleTrack(JSONObject tr) {
        if (tr == null) return;
        aiTranslationSession++;
        subtitlesEnabled = true;
        activeSubTrackId = tr.optString("id", "");
        String rawUrl = tr.optString("rawUrl", tr.optString("url", ""));
        String label = tr.optString("providerLabel", "עברית");

        bgExecutor.execute(() -> {
            StreamItEmbeddedServer srv = StreamItEmbeddedServer.getActiveInstance();
            String srt = (srv != null) ? srv.fetchSubtitleTextSync(rawUrl) : "";
            List<SubtitleCue> cues = parseSrtText(srt);
            mainHandler.post(() -> {
                if (isDestroyedFlag) return;
                if (!cues.isEmpty()) {
                    parsedCues = cues;
                    btnSubtitles.setText("💬 " + label + " (" + cues.size() + ")");
                    showToast("כתוביות פעילות: " + tr.optString("label", label));
                } else {
                    showToast("קובץ הכתוביות ריק — נסה ספק אחר");
                }
                if ("subtitles".equals(openPanelMode)) {
                    populateSubtitlesPanel();
                }
            });
        });
    }

    private void startAiHebrewSubtitleFallback() {
        if (availableEngTracks.isEmpty()) {
            showToast("לא נמצאו כתוביות מקור לתרגום AI");
            return;
        }
        final int myAiSession = ++aiTranslationSession;
        subtitlesEnabled = true;
        activeSubTrackId = "ai-hebrew";
        String engUrl = availableEngTracks.get(0).optString("url", "");
        showToast("מפעיל תרגום AI לעברית בזמן אמת...");

        bgExecutor.execute(() -> {
            StreamItEmbeddedServer srv = StreamItEmbeddedServer.getActiveInstance();
            String engSrt = (srv != null) ? srv.fetchSubtitleTextSync(engUrl) : "";
            List<SubtitleCue> cues = parseSrtText(engSrt);
            if (cues.isEmpty() || myAiSession != aiTranslationSession) return;

            // Translate in 18-line indexed batches starting near current playback time
            int batchSize = 18;
            for (int start = 0; start < cues.size() && myAiSession == aiTranslationSession && !isDestroyedFlag; start += batchSize) {
                int end = Math.min(cues.size(), start + batchSize);
                StringBuilder joined = new StringBuilder();
                for (int i = start; i < end; i++) {
                    String cleanEn = cues.get(i).text
                            .replaceAll("\\[[^\\]]*\\]", "")
                            .replaceAll("\\([^)]*\\)", "")
                            .replace("\n", " ")
                            .trim();
                    joined.append("(").append(i - start).append(") ").append(cleanEn.isEmpty() ? "..." : cleanEn).append("\n");
                }
                String translated = translateBatchEnToHe(joined.toString());
                if (translated != null && !translated.isEmpty()) {
                    String[] outLines = translated.split("\\r?\\n");
                    Pattern idxPat = Pattern.compile("^\\((\\d+)\\)\\s*(.*)$");
                    for (String ol : outLines) {
                        Matcher m = idxPat.matcher(ol.trim());
                        if (m.matches()) {
                            int localIdx = Integer.parseInt(m.group(1));
                            String heTxt = fixHebrewRtlPunctuation(m.group(2).trim());
                            if (start + localIdx < end && !heTxt.isEmpty()) {
                                cues.get(start + localIdx).text = heTxt;
                            }
                        }
                    }
                    parsedCues = cues;
                }
            }
        });
    }

    private String translateBatchEnToHe(String text) {
        HttpURLConnection conn = null;
        try {
            String u = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=iw&dt=t&q="
                    + URLEncoder.encode(text, "UTF-8");
            conn = (HttpURLConnection) new URL(u).openConnection();
            conn.setConnectTimeout(6000);
            conn.setReadTimeout(8000);
            conn.setRequestProperty("User-Agent", "Mozilla/5.0");
            if (conn.getResponseCode() != 200) return "";
            java.io.ByteArrayOutputStream buf = new java.io.ByteArrayOutputStream();
            byte[] chunk = new byte[4096];
            int n;
            while ((n = conn.getInputStream().read(chunk)) != -1) buf.write(chunk, 0, n);
            JSONArray root = new JSONArray(new String(buf.toByteArray(), StandardCharsets.UTF_8));
            JSONArray segs = root.optJSONArray(0);
            if (segs == null) return "";
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < segs.length(); i++) {
                JSONArray seg = segs.optJSONArray(i);
                if (seg != null && seg.length() > 0 && !seg.isNull(0)) {
                    sb.append(seg.optString(0, ""));
                }
            }
            return sb.toString();
        } catch (Exception ignored) {
            return "";
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    private List<SubtitleCue> parseSrtText(String raw) {
        List<SubtitleCue> out = new ArrayList<>();
        if (raw == null || raw.isEmpty()) return out;
        String[] lines = raw.replace("\r\n", "\n").replace("\r", "\n").split("\n");
        Pattern adPat = Pattern.compile("(?i)opensubtitles|tryray\\.app|osdb\\.link|yts\\.mx|subtitles\\s+by|advertise\\s+your|www\\.|https?://");
        int i = 0;
        while (i < lines.length) {
            String ln = lines[i].trim();
            if (ln.contains("-->")) {
                String[] parts = ln.split("-->");
                long startMs = parseTsMs(parts[0]);
                long endMs = parts.length > 1 ? parseTsMs(parts[1].trim().split(" ")[0]) : (startMs + 2500);
                i++;
                StringBuilder txt = new StringBuilder();
                while (i < lines.length && !lines[i].trim().isEmpty()) {
                    String cleaned = lines[i].trim()
                            .replaceAll("<[^>]+>", "")
                            .replaceAll("\\{\\\\[^}]+\\}", "")
                            .trim();
                    if (!cleaned.isEmpty()) {
                        if (txt.length() > 0) txt.append("\n");
                        txt.append(cleaned);
                    }
                    i++;
                }
                String full = txt.toString().trim();
                if (!full.isEmpty() && !adPat.matcher(full).find() && endMs > startMs) {
                    out.add(new SubtitleCue(startMs, endMs, fixHebrewRtlPunctuation(full)));
                }
            } else {
                i++;
            }
        }
        return out;
    }

    private long parseTsMs(String ts) {
        try {
            String clean = ts.trim().replace(',', '.').replaceAll("[^0-9:.]", "");
            String[] segs = clean.split(":");
            if (segs.length == 3) {
                long h = Long.parseLong(segs[0]);
                long m = Long.parseLong(segs[1]);
                double s = Double.parseDouble(segs[2]);
                return (long) ((h * 3600.0 + m * 60.0 + s) * 1000.0);
            } else if (segs.length == 2) {
                long m = Long.parseLong(segs[0]);
                double s = Double.parseDouble(segs[1]);
                return (long) ((m * 60.0 + s) * 1000.0);
            }
        } catch (Exception ignored) {
        }
        return 0L;
    }

    private String fixHebrewRtlPunctuation(String text) {
        if (text == null || text.isEmpty()) return "";
        String[] lines = text.split("\n");
        StringBuilder sb = new StringBuilder();
        Pattern preFlipped = Pattern.compile("^([.?!,:;…]+)\\s*([\\u0590-\\u05FF].*)$");
        for (int i = 0; i < lines.length; i++) {
            String ln = lines[i].replaceAll("[\\u200E\\u200F\\u202A-\\u202E\\u2066-\\u2069]", "").trim();
            if (ln.isEmpty()) continue;
            Matcher m = preFlipped.matcher(ln);
            if (m.matches()) {
                String rest = m.group(2).trim();
                if (!rest.matches(".*[.?!,:;…]$")) {
                    ln = rest + m.group(1);
                }
            }
            if (sb.length() > 0) sb.append("\n");
            sb.append(ln).append('\u200F');
        }
        return sb.toString();
    }

    // =========================================================================
    // SIDE PANELS: REAL SOURCE PICKER, SUBTITLE PROVIDER PICKER, AUDIO TRACKS
    // =========================================================================
    private void openSidePanel(String mode) {
        openPanelMode = mode;
        mainHandler.removeCallbacks(hideControlsRunnable);
        setControlsVisible(true);
        sidePanelContainer.setVisibility(View.VISIBLE);
        sidePanelQuickBar.setVisibility(View.GONE);
        sidePanelQuickBar.removeAllViews();
        sidePanelList.removeAllViews();

        if ("sources".equals(mode)) {
            sidePanelTitle.setText("🎬 בחירת מקור ואיכות (PirateBay / YTS / 1080p)");
            populateSourcesPanel();
        } else if ("subtitles".equals(mode)) {
            sidePanelTitle.setText("💬 ספקי כתוביות בעברית וסנכרון");
            populateSubtitlesPanel();
        } else if ("audio".equals(mode)) {
            sidePanelTitle.setText("🔊 בחירת ערוץ שמע (Audio)");
            populateAudioPanel();
        }
    }

    private void closeSidePanel() {
        openPanelMode = "";
        sidePanelContainer.setVisibility(View.GONE);
        btnPlayPause.requestFocus();
        scheduleControlsAutoHide();
    }

    private void populateSourcesPanel() {
        sidePanelList.removeAllViews();
        if (availableSources.isEmpty()) {
            TextView tv = new TextView(this);
            tv.setText("טוען מקורות שידור מ-PirateBay / YTS / Nebula...");
            tv.setTextColor(Color.parseColor("#CBD5E1"));
            tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
            sidePanelList.addView(tv);
            return;
        }
        View firstFocus = null;
        for (int i = 0; i < availableSources.size(); i++) {
            final int idx = i;
            JSONObject s = availableSources.get(i);
            boolean active = (i == activeSourceIdx);
            String badge = s.optString("badge", "HD");
            String title = s.optString("title", "");
            String meta = s.optString("meta", "");
            String line = (active ? "✔ " : "") + badge + "\n" + title + (meta.isEmpty() ? "" : ("  •  " + meta));

            Button b = new Button(this);
            b.setText(line);
            b.setGravity(Gravity.START | Gravity.CENTER_VERTICAL);
            b.setTextDirection(View.TEXT_DIRECTION_RTL);
            styleFocusableTvButton(b, active);
            b.setOnClickListener(v -> {
                closeSidePanel();
                playSourceAtIndex(idx);
            });
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            lp.bottomMargin = dp(8);
            sidePanelList.addView(b, lp);
            if (active || firstFocus == null) firstFocus = b;
        }
        if (firstFocus != null) firstFocus.requestFocus();
    }

    private void populateSubtitlesPanel() {
        sidePanelQuickBar.setVisibility(View.VISIBLE);
        sidePanelQuickBar.removeAllViews();
        sidePanelList.removeAllViews();

        // Quick sync & style bar
        Button bMinus = new Button(this);
        bMinus.setText("-0.5s");
        styleFocusableTvButton(bMinus, false);
        bMinus.setOnClickListener(v -> {
            subOffsetMs -= 500L;
            showToast(String.format(Locale.US, "סנכרון כתוביות: %+.1fs", subOffsetMs / 1000.0));
        });

        Button bReset = new Button(this);
        bReset.setText("0.0s");
        styleFocusableTvButton(bReset, false);
        bReset.setOnClickListener(v -> {
            subOffsetMs = 0L;
            showToast("סנכרון כתוביות אופס ל-0.0s");
        });

        Button bPlus = new Button(this);
        bPlus.setText("+0.5s");
        styleFocusableTvButton(bPlus, false);
        bPlus.setOnClickListener(v -> {
            subOffsetMs += 500L;
            showToast(String.format(Locale.US, "סנכרון כתוביות: %+.1fs", subOffsetMs / 1000.0));
        });

        Button bSize = new Button(this);
        bSize.setText("גודל");
        styleFocusableTvButton(bSize, false);
        bSize.setOnClickListener(v -> {
            subFontSizeSp = (subFontSizeSp >= 34f) ? 22f : (subFontSizeSp + 4f);
            subtitleTextView.setTextSize(TypedValue.COMPLEX_UNIT_SP, subFontSizeSp);
            saveSubtitlePrefs();
            showToast("גודל כתוביות: " + Math.round(subFontSizeSp));
        });

        Button bColor = new Button(this);
        bColor.setText(subYellowColor ? "צהוב" : "לבן");
        styleFocusableTvButton(bColor, false);
        bColor.setOnClickListener(v -> {
            subYellowColor = !subYellowColor;
            subtitleTextView.setTextColor(subYellowColor ? Color.parseColor("#FDE047") : Color.WHITE);
            bColor.setText(subYellowColor ? "צהוב" : "לבן");
            saveSubtitlePrefs();
        });

        LinearLayout.LayoutParams qLp = new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f);
        qLp.setMarginEnd(dp(6));
        sidePanelQuickBar.addView(bMinus, new LinearLayout.LayoutParams(qLp));
        sidePanelQuickBar.addView(bReset, new LinearLayout.LayoutParams(qLp));
        sidePanelQuickBar.addView(bPlus, new LinearLayout.LayoutParams(qLp));
        sidePanelQuickBar.addView(bSize, new LinearLayout.LayoutParams(qLp));
        sidePanelQuickBar.addView(bColor, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));

        View firstFocus = null;
        for (int i = 0; i < availableSubTracks.size(); i++) {
            final JSONObject tr = availableSubTracks.get(i);
            String tid = tr.optString("id", "");
            boolean active = subtitlesEnabled && tid.equals(activeSubTrackId);
            Button b = new Button(this);
            b.setText((active ? "✔ " : "") + tr.optString("label", "עברית"));
            b.setGravity(Gravity.START | Gravity.CENTER_VERTICAL);
            b.setTextDirection(View.TEXT_DIRECTION_RTL);
            styleFocusableTvButton(b, active);
            b.setOnClickListener(v -> {
                activateSubtitleTrack(tr);
                closeSidePanel();
            });
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            lp.bottomMargin = dp(8);
            sidePanelList.addView(b, lp);
            if (active || firstFocus == null) firstFocus = b;
        }

        // AI Hebrew Option
        boolean aiActive = subtitlesEnabled && "ai-hebrew".equals(activeSubTrackId);
        Button bAi = new Button(this);
        bAi.setText((aiActive ? "✔ " : "") + "✨ תרגום AI לעברית (בזמן אמת מאנגלית)");
        bAi.setGravity(Gravity.START | Gravity.CENTER_VERTICAL);
        bAi.setTextDirection(View.TEXT_DIRECTION_RTL);
        styleFocusableTvButton(bAi, aiActive);
        bAi.setOnClickListener(v -> {
            startAiHebrewSubtitleFallback();
            closeSidePanel();
        });
        LinearLayout.LayoutParams aiLp = new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        aiLp.bottomMargin = dp(8);
        sidePanelList.addView(bAi, aiLp);
        if (firstFocus == null) firstFocus = bAi;

        // Off Option
        Button bOff = new Button(this);
        bOff.setText((!subtitlesEnabled ? "✔ " : "") + "✕ ללא כתוביות");
        bOff.setGravity(Gravity.START | Gravity.CENTER_VERTICAL);
        bOff.setTextDirection(View.TEXT_DIRECTION_RTL);
        styleFocusableTvButton(bOff, !subtitlesEnabled);
        bOff.setOnClickListener(v -> {
            subtitlesEnabled = false;
            subtitleTextView.setVisibility(View.GONE);
            btnSubtitles.setText("💬 כתוביות כבויות");
            closeSidePanel();
        });
        sidePanelList.addView(bOff, new LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));

        if (firstFocus != null) firstFocus.requestFocus();
    }

    private void populateAudioPanel() {
        sidePanelList.removeAllViews();
        if (exoPlayer == null) return;
        Tracks tracks = exoPlayer.getCurrentTracks();
        View firstFocus = null;
        int idx = 0;
        for (Tracks.Group grp : tracks.getGroups()) {
            if (grp.getType() != C.TRACK_TYPE_AUDIO) continue;
            for (int t = 0; t < grp.length; t++) {
                idx++;
                String lang = grp.getTrackFormat(t).language;
                String label = grp.getTrackFormat(t).label;
                boolean selected = grp.isTrackSelected(t);
                String display = (selected ? "✔ " : "") + "ערוץ שמע #" + idx
                        + (lang != null ? (" • " + lang.toUpperCase(Locale.US)) : "")
                        + (label != null ? (" (" + label + ")") : "");

                final String targetLang = lang;
                Button b = new Button(this);
                b.setText(display);
                b.setGravity(Gravity.START | Gravity.CENTER_VERTICAL);
                b.setTextDirection(View.TEXT_DIRECTION_RTL);
                styleFocusableTvButton(b, selected);
                b.setOnClickListener(v -> {
                    if (targetLang != null && exoPlayer != null) {
                        exoPlayer.setTrackSelectionParameters(
                                exoPlayer.getTrackSelectionParameters()
                                        .buildUpon()
                                        .setPreferredAudioLanguage(targetLang)
                                        .build()
                        );
                        showToast("ערוץ שמע הוחלף ל-" + targetLang.toUpperCase(Locale.US));
                    }
                    closeSidePanel();
                });
                LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT);
                lp.bottomMargin = dp(8);
                sidePanelList.addView(b, lp);
                if (selected || firstFocus == null) firstFocus = b;
            }
        }
        if (idx == 0) {
            TextView tv = new TextView(this);
            tv.setText("ערוץ שמע מקורי יחיד פעיל בסרט זה.");
            tv.setTextColor(Color.parseColor("#CBD5E1"));
            tv.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
            sidePanelList.addView(tv);
        }
        if (firstFocus != null) firstFocus.requestFocus();
    }

    // =========================================================================
    // PLAYBACK TICK, SUBTITLE SYNC & REMOTE KEYS
    // =========================================================================
    private void updatePlaybackUiTick() {
        if (exoPlayer == null) return;
        long posMs = Math.max(0L, exoPlayer.getCurrentPosition());
        long durMs = Math.max(0L, exoPlayer.getDuration());

        if (controlsVisible) {
            currentTimeTextView.setText(formatMs(posMs));
            totalTimeTextView.setText(durMs > 0 ? formatMs(durMs) : "LIVE");
            if (durMs > 0) {
                seekBar.setProgress((int) Math.min(1000, (posMs * 1000L) / durMs));
            }
        }

        // Render synced Hebrew subtitle cue
        if (!subtitlesEnabled || parsedCues.isEmpty()) {
            if (subtitleTextView.getVisibility() != View.GONE) {
                subtitleTextView.setVisibility(View.GONE);
            }
            return;
        }
        long lookupMs = posMs + subOffsetMs;
        List<SubtitleCue> cues = parsedCues;
        String activeText = null;
        for (int i = 0; i < cues.size(); i++) {
            SubtitleCue c = cues.get(i);
            if (lookupMs >= c.startMs && lookupMs <= c.endMs) {
                activeText = c.text;
                break;
            }
            if (c.startMs > lookupMs) break;
        }
        if (activeText != null && !activeText.isEmpty()) {
            if (!activeText.contentEquals(subtitleTextView.getText())) {
                subtitleTextView.setText(activeText);
            }
            if (subtitleTextView.getVisibility() != View.VISIBLE) {
                subtitleTextView.setVisibility(View.VISIBLE);
            }
        } else if (subtitleTextView.getVisibility() != View.GONE) {
            subtitleTextView.setVisibility(View.GONE);
        }
    }

    private String formatMs(long ms) {
        long totalSec = Math.max(0L, ms / 1000L);
        long h = totalSec / 3600L;
        long m = (totalSec % 3600L) / 60L;
        long s = totalSec % 60L;
        if (h > 0) {
            return String.format(Locale.US, "%d:%02d:%02d", h, m, s);
        }
        return String.format(Locale.US, "%02d:%02d", m, s);
    }

    private void togglePlayPause() {
        if (exoPlayer == null) return;
        if (exoPlayer.isPlaying()) {
            exoPlayer.pause();
            setControlsVisible(true);
            showToast("⏸ הושהתה הצפייה");
        } else {
            exoPlayer.play();
            scheduleControlsAutoHide();
            showToast("▶ ממשיך צפייה");
        }
    }

    private void seekByMs(long deltaMs) {
        if (exoPlayer == null) return;
        long dur = exoPlayer.getDuration();
        long target = Math.max(0L, exoPlayer.getCurrentPosition() + deltaMs);
        if (dur > 0) target = Math.min(dur - 1000L, target);
        exoPlayer.seekTo(target);
        setControlsVisible(true);
        scheduleControlsAutoHide();
        showToast((deltaMs > 0 ? "⏩ +" : "⏪ ") + (deltaMs / 1000L) + " שניות (" + formatMs(target) + ")");
    }

    private void setControlsVisible(boolean visible) {
        controlsVisible = visible;
        if (controlsOverlay != null) {
            controlsOverlay.setVisibility(visible ? View.VISIBLE : View.GONE);
        }
        if (visible && openPanelMode.isEmpty() && btnPlayPause != null && !btnPlayPause.hasFocus()
                && !btnSources.hasFocus() && !btnSubtitles.hasFocus() && !btnAudio.hasFocus() && !btnClose.hasFocus()) {
            btnPlayPause.requestFocus();
        }
    }

    private void scheduleControlsAutoHide() {
        mainHandler.removeCallbacks(hideControlsRunnable);
        mainHandler.postDelayed(hideControlsRunnable, 5000);
    }

    private void showToast(String msg) {
        if (toastTextView == null || msg == null) return;
        toastTextView.setText(msg);
        toastTextView.setVisibility(View.VISIBLE);
        mainHandler.removeCallbacks(hideToastRunnable);
        mainHandler.postDelayed(hideToastRunnable, 2600);
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        if (event.getAction() == KeyEvent.ACTION_DOWN) {
            int code = event.getKeyCode();

            if (code == KeyEvent.KEYCODE_BACK || code == KeyEvent.KEYCODE_ESCAPE) {
                if (!openPanelMode.isEmpty()) {
                    closeSidePanel();
                    return true;
                }
                if (controlsVisible && exoPlayer != null && exoPlayer.isPlaying()) {
                    setControlsVisible(false);
                    return true;
                }
                exitPlayerCleanly();
                return true;
            }

            // When a side panel (Sources / Subtitles / Audio) is open, let Android D-Pad navigate it natively
            if (!openPanelMode.isEmpty()) {
                return super.dispatchKeyEvent(event);
            }

            if (code == KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE || code == KeyEvent.KEYCODE_MEDIA_PLAY || code == KeyEvent.KEYCODE_MEDIA_PAUSE) {
                togglePlayPause();
                return true;
            }
            if (code == KeyEvent.KEYCODE_MEDIA_FAST_FORWARD) {
                seekByMs(15000L);
                return true;
            }
            if (code == KeyEvent.KEYCODE_MEDIA_REWIND) {
                seekByMs(-15000L);
                return true;
            }

            // When HUD is hidden, remote arrows give instant cinema shortcuts!
            if (!controlsVisible) {
                if (code == KeyEvent.KEYCODE_DPAD_CENTER || code == KeyEvent.KEYCODE_ENTER) {
                    togglePlayPause();
                    return true;
                }
                if (code == KeyEvent.KEYCODE_DPAD_RIGHT) {
                    seekByMs(10000L);
                    return true;
                }
                if (code == KeyEvent.KEYCODE_DPAD_LEFT) {
                    seekByMs(-10000L);
                    return true;
                }
                if (code == KeyEvent.KEYCODE_DPAD_UP) {
                    openSidePanel("sources");
                    return true;
                }
                if (code == KeyEvent.KEYCODE_DPAD_DOWN) {
                    openSidePanel("subtitles");
                    return true;
                }
            } else {
                scheduleControlsAutoHide();
            }
        }
        return super.dispatchKeyEvent(event);
    }

    private void exitPlayerCleanly() {
        Intent res = new Intent();
        res.putExtra(RESULT_ITEM_ID, itemId);
        if (exoPlayer != null) {
            res.putExtra(RESULT_POSITION_SEC, Math.max(0L, exoPlayer.getCurrentPosition() / 1000L));
            res.putExtra(RESULT_DURATION_SEC, Math.max(0L, exoPlayer.getDuration() / 1000L));
        }
        setResult(RESULT_OK, res);
        finish();
    }

    @Override
    protected void onDestroy() {
        isDestroyedFlag = true;
        aiTranslationSession++;
        mainHandler.removeCallbacksAndMessages(null);
        if (exoPlayer != null) {
            try {
                exoPlayer.release();
            } catch (Exception ignored) {
            }
            exoPlayer = null;
        }
        bgExecutor.execute(() -> {
            StreamItEmbeddedServer srv = StreamItEmbeddedServer.getActiveInstance();
            if (srv != null && srv.getTorrentEngine() != null) {
                srv.getTorrentEngine().stopActiveTorrent();
            }
        });
        bgExecutor.shutdownNow();
        super.onDestroy();
    }
}
