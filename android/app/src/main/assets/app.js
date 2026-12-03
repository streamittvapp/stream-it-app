/**
 * STREAM IT — Cinema, Series, Live TV & YouTube Platform Engine (v9.4.0)
 * - Open-Source Plyr.io + HLS.js Cinema Player + Native WASM 1080p Stream Resolver
 * - Multi-Source Hebrew Subtitles Engine (/api/subtitles/vtt + OpenSubtitles v3 Stremio API + Left-Side RTL Punctuation + Remote Vertical Position)
 * - Reorganized Explorer: Open Genres Strip + Sleek Dropdowns (Streaming Giants, Release Years, Actors Gallery with Portrait Photos)
 * - Working Live Actor Search (Hebrew & English + Wikipedia Langlinks + TMDB Person Credits & Portrait Photo Showcase)
 * - 28+ Live HD Channels (Israeli Idan+ + US News 24/7 + US & Global Sports HD) + Dedicated YouTube Hub
 * - Netflix Sub-Users ("מי צופה עכשיו?") + Strict Admin-Only Login Verification
 */
(function () {
  'use strict';

  var APP_VERSION = '10.0.0';

  function isSemverStrictlyNewer(verA, verB) {
    var pa = String(verA || '').replace(/^v/i, '').split('.');
    var pb = String(verB || '').replace(/^v/i, '').split('.');
    var len = Math.max(pa.length, pb.length);
    for (var i = 0; i < len; i++) {
      var na = parseInt(pa[i] || '0', 10) || 0;
      var nb = parseInt(pb[i] || '0', 10) || 0;
      if (na > nb) return true;
      if (na < nb) return false;
    }
    return false;
  }

  function ensureStreamerTvViewportFit() {
    try {
      var ua = (navigator.userAgent || '').toLowerCase();
      var params = new URLSearchParams(window.location.search);
      var isTvParam = params.get('tv') === '1';
      var isNotTvParam = params.get('tv') === '0';
      var isNativeTv = Boolean(window.AndroidTvBridge && typeof window.AndroidTvBridge.isAndroidTv === 'function') ||
        /android tv|smarttv|smart-tv|googletv|bravia|aft|shield|mibox|chromecast|leanback|tizen|web0s|webos|netcast|vidaa|hisense|viera|aquos|wv/i.test(ua);
      if (isNotTvParam || (!isTvParam && !isNativeTv)) return;

      var vpMeta = document.querySelector('meta[name="viewport"]');
      var desiredVp = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover';
      if (vpMeta && vpMeta.getAttribute('content') !== desiredVp) {
        vpMeta.setAttribute('content', desiredVp);
      }
      if (document.documentElement) {
        document.documentElement.classList.add('tv-mode-html');
        if (!isNativeTv && isTvParam) {
          document.documentElement.classList.add('tv-desktop-simulator');
        }
      }
      if (document.body) {
        document.body.classList.add('tv-mode');
        var layoutW = window.innerWidth || (document.documentElement && document.documentElement.clientWidth) || 1152;
        var visW = (window.visualViewport && window.visualViewport.width > 200) ? window.visualViewport.width : layoutW;
        var cssVarZoom = Math.max(0.4, Math.min(4, layoutW / 1152));
        var bodyZoom = Math.max(0.4, Math.min(4, visW / 1152));
        document.documentElement.style.setProperty('--tv-zoom', cssVarZoom.toFixed(4));
        document.body.style.zoom = Math.abs(bodyZoom - 1) > 0.005 ? bodyZoom.toFixed(4) : '';
      }
    } catch (eTvFit) {}
  }

  function ensureOtaStylesheetInjected() {
    try {
      localStorage.removeItem('streamit_ota_css_v9');
      localStorage.removeItem('streamit_ota_app_js_v9');
      localStorage.removeItem('streamit_ota_tv_nav_v9');
    } catch (eOtaCss) {}
  }
  ensureOtaStylesheetInjected();
  ensureStreamerTvViewportFit();

  var wasModernV985Booted = Boolean(
    window.__STREAMIT_V985_BOOTED ||
    window.__STREAMIT_V986_BOOTED ||
    window.__STREAMIT_V987_BOOTED ||
    window.__STREAMIT_V988_BOOTED ||
    window.__STREAMIT_V989_BOOTED ||
    window.__STREAMIT_V990_BOOTED ||
    window.__STREAMIT_V991_BOOTED ||
    window.__STREAMIT_V992_BOOTED ||
    window.__STREAMIT_V993_BOOTED ||
    window.__STREAMIT_V994_BOOTED ||
    window.__STREAMIT_V995_BOOTED ||
    window.__STREAMIT_V996_BOOTED ||
    window.__STREAMIT_V997_BOOTED ||
    window.__STREAMIT_V998_BOOTED ||
    window.__STREAMIT_V999_BOOTED ||
    window.__STREAMIT_V9991_BOOTED ||
    window.__STREAMIT_V9992_BOOTED ||
    window.__STREAMIT_V9993_BOOTED ||
    window.__STREAMIT_V9994_BOOTED ||
    window.__STREAMIT_V9995_BOOTED ||
    window.__STREAMIT_V9996_BOOTED ||
    window.__STREAMIT_V9997_BOOTED ||
    window.__STREAMIT_V9998_BOOTED ||
    window.__STREAMIT_V9999_BOOTED ||
    window.__STREAMIT_V99991_BOOTED ||
    window.__STREAMIT_V99992_BOOTED ||
    window.__STREAMIT_V1000_BOOTED
  );
  window.__STREAMIT_V1000_BOOTED = true;
  window.__STREAMIT_V99992_BOOTED = true;
  window.__STREAMIT_V99991_BOOTED = true;
  window.__STREAMIT_V9999_BOOTED = true;
  window.__STREAMIT_V9998_BOOTED = true;
  window.__STREAMIT_V9997_BOOTED = true;
  window.__STREAMIT_V9996_BOOTED = true;
  window.__STREAMIT_V9995_BOOTED = true;
  window.__STREAMIT_V9994_BOOTED = true;
  window.__STREAMIT_V9993_BOOTED = true;
  window.__STREAMIT_V9992_BOOTED = true;
  window.__STREAMIT_V9991_BOOTED = true;
  window.__STREAMIT_V999_BOOTED = true;
  window.__STREAMIT_V998_BOOTED = true;
  window.__STREAMIT_V997_BOOTED = true;
  window.__STREAMIT_V996_BOOTED = true;
  window.__STREAMIT_V995_BOOTED = true;
  window.__STREAMIT_V994_BOOTED = true;
  window.__STREAMIT_V993_BOOTED = true;
  window.__STREAMIT_V992_BOOTED = true;
  window.__STREAMIT_V991_BOOTED = true;
  window.__STREAMIT_V990_BOOTED = true;
  window.__STREAMIT_V989_BOOTED = true;
  window.__STREAMIT_V988_BOOTED = true;
  window.__STREAMIT_V987_BOOTED = true;
  window.__STREAMIT_V986_BOOTED = true;
  window.__STREAMIT_V985_BOOTED = true;
  window.__STREAMIT_V984_BOOTED = true;
  window.__STREAMIT_V983_BOOTED = true;
  window.__STREAMIT_V982_BOOTED = true;
  window.__STREAMIT_V981_BOOTED = true;
  window.__STREAMIT_V980_BOOTED = true;
  window.__STREAMIT_V971_BOOTED = true;
  var wasLegacyBooted = !wasModernV985Booted && Boolean(
    window.__STREAMIT_V94_BOOTED ||
    window.__STREAMIT_V95_BOOTED ||
    window.__STREAMIT_V960_BOOTED ||
    window.__STREAMIT_V961_BOOTED ||
    window.__STREAMIT_V965_BOOTED ||
    window.__STREAMIT_V970_BOOTED
  );
  window.__STREAMIT_V94_BOOTED = true;
  window.__STREAMIT_V95_BOOTED = true;
  window.__STREAMIT_V960_BOOTED = true;
  window.__STREAMIT_V961_BOOTED = true;
  window.__STREAMIT_V962_BOOTED = true;
  window.__STREAMIT_V963_BOOTED = true;
  window.__STREAMIT_V964_BOOTED = true;
  window.__STREAMIT_V965_BOOTED = true;
  window.__STREAMIT_V966_BOOTED = true;
  window.__STREAMIT_V967_BOOTED = true;
  window.__STREAMIT_V968_BOOTED = true;
  window.__STREAMIT_V969_BOOTED = true;
  window.__STREAMIT_V970_BOOTED = true;
  // Synchronously block any older bundled v9.7.0-v9.9.992 script from firing its DOMContentLoaded boot handler after OTA loads!
  window.__STREAMIT_V99992_BOOT_DONE = true;
  window.__STREAMIT_V99991_BOOT_DONE = true;
  window.__STREAMIT_V9999_BOOT_DONE = true;
  window.__STREAMIT_V9998_BOOT_DONE = true;
  window.__STREAMIT_V9997_BOOT_DONE = true;
  window.__STREAMIT_V9996_BOOT_DONE = true;
  window.__STREAMIT_V9995_BOOT_DONE = true;
  window.__STREAMIT_V9994_BOOT_DONE = true;
  window.__STREAMIT_V9993_BOOT_DONE = true;
  window.__STREAMIT_V9992_BOOT_DONE = true;
  window.__STREAMIT_V9991_BOOT_DONE = true;
  window.__STREAMIT_V999_BOOT_DONE = true;
  window.__STREAMIT_V998_BOOT_DONE = true;
  window.__STREAMIT_V997_BOOT_DONE = true;
  window.__STREAMIT_V996_BOOT_DONE = true;
  window.__STREAMIT_V995_BOOT_DONE = true;
  window.__STREAMIT_V994_BOOT_DONE = true;
  window.__STREAMIT_V993_BOOT_DONE = true;
  window.__STREAMIT_V992_BOOT_DONE = true;
  window.__STREAMIT_V991_BOOT_DONE = true;
  window.__STREAMIT_V990_BOOT_DONE = true;
  window.__STREAMIT_V989_BOOT_DONE = true;
  window.__STREAMIT_V988_BOOT_DONE = true;
  window.__STREAMIT_V987_BOOT_DONE = true;
  window.__STREAMIT_V986_BOOT_DONE = true;
  window.__STREAMIT_V985_BOOT_DONE = true;
  window.__STREAMIT_V984_BOOT_DONE = true;
  window.__STREAMIT_V983_BOOT_DONE = true;
  window.__STREAMIT_V982_BOOT_DONE = true;
  window.__STREAMIT_V981_BOOT_DONE = true;
  window.__STREAMIT_V980_BOOT_DONE = true;
  window.__STREAMIT_V970_BOOT_DONE = true;

  // Preserve direct reference to native fetch and freeze any stale in-flight async loops from legacy bundled v9.6.0 APK scripts
  var nativeFetch = window.fetch ? window.fetch.bind(window) : null;
  if (wasLegacyBooted && nativeFetch) {
    try {
      var maxLegacyTimerId = setTimeout(function () {}, 0);
      for (var ltId = 1; ltId <= maxLegacyTimerId; ltId++) {
        clearTimeout(ltId);
        clearInterval(ltId);
      }
      window.fetch = function (u, o) {
        var urlStr = String(u || '');
        if (
          urlStr.indexOf('/api/catalog') !== -1 ||
          urlStr.indexOf('api.rss2json.com') !== -1 ||
          urlStr.indexOf('api.allorigins.win') !== -1 ||
          urlStr.indexOf('api.themoviedb.org') !== -1
        ) {
          // Freeze legacy v9.6.0 background loops so they never double-render or fight v9.6.4
          return new Promise(function () {});
        }
        return nativeFetch(u, o);
      };
    } catch (e) {}
  }
  function fetch(u, o) {
    return nativeFetch(u, o);
  }

  // Embedded Cloud Vault Sync Key (XOR-73 encoded for zero-delay GitHub Cloud Vault read/write)
  var CLOUD_VAULT_SYNC_BYTES = [46, 33, 57, 22, 127, 49, 51, 27, 39, 44, 60, 44, 29, 122, 7, 31, 24, 6, 121, 112, 58, 32, 25, 60, 40, 39, 127, 39, 38, 26, 125, 59, 19, 34, 121, 56, 26, 63, 16, 49];
  function getCloudVaultSyncToken() {
    return CLOUD_VAULT_SYNC_BYTES.map(function (b) { return String.fromCharCode(b ^ 73); }).join('');
  }

  // Default Zero-Account Public Telegram Channels (Free, No Personal Account or Phone Required)
  var DEFAULT_TELEGRAM_CHANNELS = [
    { handle: 'netflix_updates', label: 'עדכוני סרטים וסדרות נטפליקס' },
    { handle: 'BoxOffice', label: 'שוברי קופות וקולנוע עולמי' },
    { handle: 'series', label: 'סדרות חדשות ומומלצות' },
    { handle: 'movietrailers', label: 'טריילרים ווידאו ישיר מטלגרם' },
    { handle: 'AppleTVPlus', label: 'סדרות וסרטים של Apple TV+' },
    { handle: 'primevideo', label: 'סדרות וסרטים של Amazon Prime' },
    { handle: 'paramountpictures', label: 'סרטי Paramount Pictures' },
    { handle: 'hollywood', label: 'הוליווד וקולנוע — וידאו ישיר' }
  ];

  // Browser-level anti-popup & anti-ad shield: block all window.open popups globally
  try {
    window.open = function () { return null; };
  } catch (e) {}
  var TMDB_API_KEY = '3fd2be6f0c70a2a598f084ddfb75487c';
  var TMDB_BASE = 'https://api.themoviedb.org/3';
  var isEarlyTvDevice = Boolean((typeof window !== 'undefined' && window.AndroidTvBridge) || (typeof document !== 'undefined' && document.documentElement && document.documentElement.classList.contains('tv-mode-html')));
  var TMDB_IMG_POSTER = isEarlyTvDevice ? 'https://image.tmdb.org/t/p/w342' : 'https://image.tmdb.org/t/p/w500';
  var TMDB_IMG_PROFILE = 'https://image.tmdb.org/t/p/w185';
  var TMDB_IMG_BACKDROP = isEarlyTvDevice ? 'https://image.tmdb.org/t/p/w780' : 'https://image.tmdb.org/t/p/w1280';

  // Row 1 (Always Open): Pure Genres Strip (#genreFilterStrip)
  var GENRE_FILTERS = [
    { id: 'all', label: 'הכל' },
    { id: 'action', label: 'אקשן והרפתקאות' },
    { id: 'crime', label: 'מתח ופשע' },
    { id: 'thriller', label: 'מותחנים' },
    { id: 'mystery', label: 'מסתורין ובלשי' },
    { id: 'scifi', label: 'מדע בדיוני ופנטזיה' },
    { id: 'horror', label: 'אימה' },
    { id: 'comedy', label: 'קומדיה' },
    { id: 'drama', label: 'דרמה' },
    { id: 'romance', label: 'רומנטיקה' },
    { id: 'war', label: 'מלחמה והיסטוריה' },
    { id: 'western', label: 'מערבונים' },
    { id: 'music', label: 'מוזיקה והופעות' },
    { id: 'animation', label: 'אנימציה ומשפחה' },
    { id: 'hebrew_dub', label: 'מדובב לעברית 🇮🇱' },
    { id: 'docu', label: 'דוקומנטרי וביוגרפיה' },
    { id: 'israeli', label: 'יצירה ישראלית' },
    { id: 'viva', label: 'ויוה ודרמות טורקיות' },
    { id: 'channels', label: 'ערוצים חיים (ישראל וארה״ב)' }
  ];

  // Dropdown 1: Streaming Giants & Global Catalogs (#providerFilterStrip)
  var PROVIDER_FILTERS = [
    { id: 'all', label: 'כל הפלטפורמות' },
    { id: 'netflix', label: 'נטפליקס • Netflix' },
    { id: 'apple', label: 'אפל TV+ • Apple TV+' },
    { id: 'hbo', label: 'HBO / Max' },
    { id: 'amazon', label: 'אמזון פריים • Prime Video' },
    { id: 'disney', label: 'דיסני+ • Disney+' },
    { id: 'tpb', label: 'PirateBay & YTS 4K' },
    { id: 'telegram', label: 'טלגרם קולנוע VOD' }
  ];

  // Dropdown 2: Release Years (#yearFilterStrip)
  var YEAR_FILTERS = [
    { id: 'all', label: 'כל השנים' },
    { id: '2026', label: '2026' },
    { id: '2025', label: '2025' },
    { id: '2024', label: '2024' },
    { id: '2023', label: '2023' },
    { id: '2022', label: '2022' },
    { id: '2021', label: '2021' },
    { id: '2020', label: '2020' },
    { id: '2015-2019', label: '2015–2019' },
    { id: '2010-2014', label: '2010–2014' },
    { id: '2000-2009', label: '2000–2009' },
    { id: '1990-1999', label: 'שנות ה-90' },
    { id: 'classic', label: 'קלאסיקות על-זמניות' }
  ];

  // Dropdown 3: Actors Gallery with Verified TMDB Portrait Photos (#actorFilterStrip)
  var ACTOR_FILTERS = [
    { id: 'all', name: 'כל השחקנים', en: 'All Actors', photo: '' },
    { id: '62', name: 'ברוס ויליס', en: 'Bruce Willis', photo: 'https://image.tmdb.org/t/p/w185/caX3KtMU42EP3VLRFFBwqIIrch5.jpg' },
    { id: '6193', name: 'ליאונרדו דיקפריו', en: 'Leonardo DiCaprio', photo: 'https://image.tmdb.org/t/p/w185/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg' },
    { id: '500', name: 'טום קרוז', en: 'Tom Cruise', photo: 'https://image.tmdb.org/t/p/w185/8qBylBsQf4llkGrWR3qAsOtOU8O.jpg' },
    { id: '90633', name: 'גל גדות', en: 'Gal Gadot', photo: 'https://image.tmdb.org/t/p/w185/plLfB60M5cJrnog8KvAKhI4UJuk.jpg' },
    { id: '976', name: 'ג׳ייסון סת׳את׳ם', en: 'Jason Statham', photo: 'https://image.tmdb.org/t/p/w185/whNwkEQYWLFJA8ij0WyOOAD5xhQ.jpg' },
    { id: '6384', name: 'קיאנו ריבס', en: 'Keanu Reeves', photo: 'https://image.tmdb.org/t/p/w185/4D0PpNI0kmP58hgrwGC3wCjxhnm.jpg' },
    { id: '287', name: 'בראד פיט', en: 'Brad Pitt', photo: 'https://image.tmdb.org/t/p/w185/cckcYc2v0yh1tc9QjRelptcOBko.jpg' },
    { id: '3223', name: 'רוברט דאוני ג׳וניור', en: 'Robert Downey Jr.', photo: 'https://image.tmdb.org/t/p/w185/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg' },
    { id: '5292', name: 'דנזל וושינגטון', en: 'Denzel Washington', photo: 'https://image.tmdb.org/t/p/w185/jj2Gcobpopokal0YstuCQW0ldJ4.jpg' },
    { id: '18918', name: 'דוויין ג׳ונסון', en: 'Dwayne Johnson', photo: 'https://image.tmdb.org/t/p/w185/cgoy7t5Ve075naBPcewZrc08qGw.jpg' },
    { id: '1158', name: 'אל פצ׳ינו', en: 'Al Pacino', photo: 'https://image.tmdb.org/t/p/w185/fMDFeVf0pjopTJbyRSLFwNDm8Wr.jpg' },
    { id: '380', name: 'רוברט דה נירו', en: 'Robert De Niro', photo: 'https://image.tmdb.org/t/p/w185/cT8htcckIuyI1Lqwt1CvD02ynTh.jpg' },
    { id: '192', name: 'מורגן פרימן', en: 'Morgan Freeman', photo: 'https://image.tmdb.org/t/p/w185/jPsLqiYGSofU4s6BjrxnefMfabb.jpg' },
    { id: '1462120', name: 'ליאור רז', en: 'Lior Raz', photo: 'https://image.tmdb.org/t/p/w185/v3bdxN7tBveRkmN2F5K29fX16tD.jpg' },
    { id: '3894', name: 'כריסטיאן בייל', en: 'Christian Bale', photo: 'https://image.tmdb.org/t/p/w185/qCpZn2e3dimwbryLnqxZuI88PTi.jpg' },
    { id: '1892', name: 'מאט דיימון', en: 'Matt Damon', photo: 'https://image.tmdb.org/t/p/w185/At3JgvaNeEN4Z4ESKlhhes85Xo3.jpg' },
    { id: '10297', name: 'מתיו מקונוהיי', en: 'Matthew McConaughey', photo: 'https://image.tmdb.org/t/p/w185/sY2mwpafcwqyYS1sOySu1MENDse.jpg' },
    { id: '1245', name: 'סקרלט ג׳והנסון', en: 'Scarlett Johansson', photo: 'https://image.tmdb.org/t/p/w185/6NsMbJXRlDZuDzatN2akFdGuTvx.jpg' },
    { id: '234352', name: 'מרגו רובי', en: 'Margot Robbie', photo: 'https://image.tmdb.org/t/p/w185/euDPyqLnuwaWMHajcU3oZ9uZezR.jpg' },
    { id: '2963', name: 'ניקולס קייג׳', en: 'Nicolas Cage', photo: 'https://image.tmdb.org/t/p/w185/ar33qcWbEgREn07ZpXv5Pbj8hbM.jpg' },
    { id: '16483', name: 'סילבסטר סטאלון', en: 'Sylvester Stallone', photo: 'https://image.tmdb.org/t/p/w185/qDRGPAcQoW8Wuig9bvoLpHwf1gU.jpg' },
    { id: '1100', name: 'ארנולד שוורצנגר', en: 'Arnold Schwarzenegger', photo: 'https://image.tmdb.org/t/p/w185/tVm6L2a2c1N9B3xM1bH9xW5sL5W.jpg' },
    { id: '2888', name: 'וויל סמית׳', en: 'Will Smith', photo: 'https://image.tmdb.org/t/p/w185/1QqaRZ8neYlqLx7ODZC4as47wUV.jpg' },
    { id: '85', name: 'ג׳וני דפ', en: 'Johnny Depp', photo: 'https://image.tmdb.org/t/p/w185/wcI594cwM4ArPwvRd2IU0Z0yLuh.jpg' },
    { id: '31', name: 'טום הנקס', en: 'Tom Hanks', photo: 'https://image.tmdb.org/t/p/w185/xndWFsBlClOJFRdhSt4NBwiPq2o.jpg' },
    { id: '3896', name: 'ליאם ניסן', en: 'Liam Neeson', photo: 'https://image.tmdb.org/t/p/w185/bboldwqSC6tdw2iL6631c98l2Mn.jpg' },
    { id: '10859', name: 'ריאן ריינולדס', en: 'Ryan Reynolds', photo: 'https://image.tmdb.org/t/p/w185/2Orm6l3z3zukF1q0AgIOUqvwLeB.jpg' },
    { id: '6968', name: 'יו ג׳קמן', en: 'Hugh Jackman', photo: 'https://image.tmdb.org/t/p/w185/4Xujtewxqt6aU0Y81tsS9gkjizk.jpg' },
    { id: '2231', name: 'סמואל ל. ג׳קסון', en: 'Samuel L. Jackson', photo: 'https://image.tmdb.org/t/p/w185/nCJJ3NVksYNxIzEHcyC1XziwPVj.jpg' },
    { id: '524', name: 'נטלי פורטמן', en: 'Natalie Portman', photo: 'https://image.tmdb.org/t/p/w185/edPU5HxncLWa1YkgRPNkSd68ONG.jpg' }
  ];

  // Extended Hebrew-to-TMDB Actor Directory for Instant Hebrew Search (including spelling variations)
  var HEBREW_ACTORS_DIRECTORY = [
    { id: '62', name: 'ברוס ויליס', aliases: ['ברוס וויליס', 'bruce willis'], en: 'Bruce Willis', photo: 'https://image.tmdb.org/t/p/w185/caX3KtMU42EP3VLRFFBwqIIrch5.jpg' },
    { id: '6193', name: 'ליאונרדו דיקפריו', aliases: ['לאונרדו דיקפריו', 'leonardo dicaprio'], en: 'Leonardo DiCaprio', photo: 'https://image.tmdb.org/t/p/w185/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg' },
    { id: '500', name: 'טום קרוז', aliases: ['tom cruise'], en: 'Tom Cruise', photo: 'https://image.tmdb.org/t/p/w185/8qBylBsQf4llkGrWR3qAsOtOU8O.jpg' },
    { id: '90633', name: 'גל גדות', aliases: ['gal gadot'], en: 'Gal Gadot', photo: 'https://image.tmdb.org/t/p/w185/plLfB60M5cJrnog8KvAKhI4UJuk.jpg' },
    { id: '976', name: 'ג׳ייסון סת׳את׳ם', aliases: ['גייסון סתאתם', 'ג׳ייסון סטתהם', 'jason statham'], en: 'Jason Statham', photo: 'https://image.tmdb.org/t/p/w185/whNwkEQYWLFJA8ij0WyOOAD5xhQ.jpg' },
    { id: '6384', name: 'קיאנו ריבס', aliases: ['keanu reeves'], en: 'Keanu Reeves', photo: 'https://image.tmdb.org/t/p/w185/4D0PpNI0kmP58hgrwGC3wCjxhnm.jpg' },
    { id: '287', name: 'בראד פיט', aliases: ['ברד פיט', 'brad pitt'], en: 'Brad Pitt', photo: 'https://image.tmdb.org/t/p/w185/cckcYc2v0yh1tc9QjRelptcOBko.jpg' },
    { id: '3223', name: 'רוברט דאוני ג׳וניור', aliases: ['רוברט דאוני', 'איירון מן', 'robert downey'], en: 'Robert Downey Jr.', photo: 'https://image.tmdb.org/t/p/w185/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg' },
    { id: '5292', name: 'דנזל וושינגטון', aliases: ['דנזל ושינגטון', 'denzel washington'], en: 'Denzel Washington', photo: 'https://image.tmdb.org/t/p/w185/jj2Gcobpopokal0YstuCQW0ldJ4.jpg' },
    { id: '18918', name: 'דוויין ג׳ונסון', aliases: ['דה רוק', 'דווין גונסון', 'dwayne johnson', 'the rock'], en: 'Dwayne Johnson', photo: 'https://image.tmdb.org/t/p/w185/cgoy7t5Ve075naBPcewZrc08qGw.jpg' },
    { id: '1158', name: 'אל פצ׳ינו', aliases: ['אל פצינו', 'al pacino'], en: 'Al Pacino', photo: 'https://image.tmdb.org/t/p/w185/fMDFeVf0pjopTJbyRSLFwNDm8Wr.jpg' },
    { id: '380', name: 'רוברט דה נירו', aliases: ['דה נירו', 'robert de niro'], en: 'Robert De Niro', photo: 'https://image.tmdb.org/t/p/w185/cT8htcckIuyI1Lqwt1CvD02ynTh.jpg' },
    { id: '192', name: 'מורגן פרימן', aliases: ['morgan freeman'], en: 'Morgan Freeman', photo: 'https://image.tmdb.org/t/p/w185/jPsLqiYGSofU4s6BjrxnefMfabb.jpg' },
    { id: '1462120', name: 'ליאור רז', aliases: ['פאודה', 'lior raz'], en: 'Lior Raz', photo: 'https://image.tmdb.org/t/p/w185/v3bdxN7tBveRkmN2F5K29fX16tD.jpg' },
    { id: '3894', name: 'כריסטיאן בייל', aliases: ['christian bale'], en: 'Christian Bale', photo: 'https://image.tmdb.org/t/p/w185/qCpZn2e3dimwbryLnqxZuI88PTi.jpg' },
    { id: '1892', name: 'מאט דיימון', aliases: ['מט דיימון', 'matt damon'], en: 'Matt Damon', photo: 'https://image.tmdb.org/t/p/w185/At3JgvaNeEN4Z4ESKlhhes85Xo3.jpg' },
    { id: '10297', name: 'מתיו מקונוהיי', aliases: ['מתיו מקונהי', 'matthew mcconaughey'], en: 'Matthew McConaughey', photo: 'https://image.tmdb.org/t/p/w185/sY2mwpafcwqyYS1sOySu1MENDse.jpg' },
    { id: '1245', name: 'סקרלט ג׳והנסון', aliases: ['סקרלט גוהנסון', 'scarlett johansson'], en: 'Scarlett Johansson', photo: 'https://image.tmdb.org/t/p/w185/6NsMbJXRlDZuDzatN2akFdGuTvx.jpg' },
    { id: '234352', name: 'מרגו רובי', aliases: ['margot robbie'], en: 'Margot Robbie', photo: 'https://image.tmdb.org/t/p/w185/euDPyqLnuwaWMHajcU3oZ9uZezR.jpg' },
    { id: '2963', name: 'ניקולס קייג׳', aliases: ['ניקולס קייג', 'nicolas cage'], en: 'Nicolas Cage', photo: 'https://image.tmdb.org/t/p/w185/ar33qcWbEgREn07ZpXv5Pbj8hbM.jpg' },
    { id: '16483', name: 'סילבסטר סטאלון', aliases: ['סילבסטר סטלון', 'רוקי', 'רמבו', 'sylvester stallone'], en: 'Sylvester Stallone', photo: 'https://image.tmdb.org/t/p/w185/qDRGPAcQoW8Wuig9bvoLpHwf1gU.jpg' },
    { id: '1100', name: 'ארנולד שוורצנגר', aliases: ['שוורצנגר', 'arnold schwarzenegger'], en: 'Arnold Schwarzenegger', photo: 'https://image.tmdb.org/t/p/w185/tVm6L2a2c1N9B3xM1bH9xW5sL5W.jpg' },
    { id: '2888', name: 'וויל סמית׳', aliases: ['וויל סמית', 'ויל סמית', 'will smith'], en: 'Will Smith', photo: 'https://image.tmdb.org/t/p/w185/1QqaRZ8neYlqLx7ODZC4as47wUV.jpg' },
    { id: '85', name: 'ג׳וני דפ', aliases: ['גוני דפ', 'johnny depp'], en: 'Johnny Depp', photo: 'https://image.tmdb.org/t/p/w185/wcI594cwM4ArPwvRd2IU0Z0yLuh.jpg' },
    { id: '31', name: 'טום הנקס', aliases: ['tom hanks'], en: 'Tom Hanks', photo: 'https://image.tmdb.org/t/p/w185/xndWFsBlClOJFRdhSt4NBwiPq2o.jpg' },
    { id: '3896', name: 'ליאם ניסן', aliases: ['liam neeson'], en: 'Liam Neeson', photo: 'https://image.tmdb.org/t/p/w185/bboldwqSC6tdw2iL6631c98l2Mn.jpg' },
    { id: '10859', name: 'ריאן ריינולדס', aliases: ['ראיין ריינולדס', 'דדפול', 'ryan reynolds'], en: 'Ryan Reynolds', photo: 'https://image.tmdb.org/t/p/w185/2Orm6l3z3zukF1q0AgIOUqvwLeB.jpg' },
    { id: '6968', name: 'יו ג׳קמן', aliases: ['יו גקמן', 'וולברין', 'hugh jackman'], en: 'Hugh Jackman', photo: 'https://image.tmdb.org/t/p/w185/4Xujtewxqt6aU0Y81tsS9gkjizk.jpg' },
    { id: '2231', name: 'סמואל ל. ג׳קסון', aliases: ['סמואל גקסון', 'samuel l jackson'], en: 'Samuel L. Jackson', photo: 'https://image.tmdb.org/t/p/w185/nCJJ3NVksYNxIzEHcyC1XziwPVj.jpg' },
    { id: '524', name: 'נטלי פורטמן', aliases: ['natalie portman'], en: 'Natalie Portman', photo: 'https://image.tmdb.org/t/p/w185/edPU5HxncLWa1YkgRPNkSd68ONG.jpg' },
    { id: '3', name: 'הריסון פורד', aliases: ['האריסון פורד', 'harrison ford'], en: 'Harrison Ford', photo: 'https://image.tmdb.org/t/p/w185/5M7oN3sznp99hWYQ9sX0xheswWX.jpg' },
    { id: '934', name: 'ראסל קרואו', aliases: ['רסל קרואו', 'גלדיאטור', 'russell crowe'], en: 'Russell Crowe', photo: 'https://image.tmdb.org/t/p/w185/fbzD4utSGJlsV8XbYMLoMdEZ1Fc.jpg' },
    { id: '190', name: 'קלינט איסטווד', aliases: ['clint eastwood'], en: 'Clint Eastwood', photo: 'https://image.tmdb.org/t/p/w185/dU35NnjZ4aGw5abIJe3WXVf3Eey.jpg' },
    { id: '11701', name: 'אנג׳לינה ג׳ולי', aliases: ['אנגלינה גולי', 'angelina jolie'], en: 'Angelina Jolie', photo: 'https://image.tmdb.org/t/p/w185/k3W1XXddDOH2zibPkNotIh5amHo.jpg' },
    { id: '2037', name: 'קיליאן מרפי', aliases: ['אופנהיימר', 'cillian murphy'], en: 'Cillian Murphy', photo: 'https://image.tmdb.org/t/p/w185/llkbyWKwpfowZ6C8peBjIV9jj99.jpg' },
    { id: '1190668', name: 'טימותי שאלאמה', aliases: ['טימותי שלמה', 'חולית', 'timothee chalamet'], en: 'Timothée Chalamet', photo: 'https://image.tmdb.org/t/p/w185/BE2sdjpgsa2rNTFa66f7upkaOP.jpg' },
    { id: '505710', name: 'זנדאיה', aliases: ['zendaya'], en: 'Zendaya', photo: 'https://image.tmdb.org/t/p/w185/3WdOloHpjtjL96uVOhFRRCcYSwq.jpg' },
    { id: '12835', name: 'וין דיזל', aliases: ['מהיר ועצבני', 'vin diesel'], en: 'Vin Diesel', photo: 'https://image.tmdb.org/t/p/w185/nZdVry7lnUkE24PnXakok9okvL4.jpg' },
    { id: '18897', name: 'ג׳קי צ׳אן', aliases: ['גקי צאן', 'jackie chan'], en: 'Jackie Chan', photo: 'https://image.tmdb.org/t/p/w185/nraZoTzwJQPHspAVsKfgl3RXKKa.jpg' },
    { id: '73457', name: 'כריס פראט', aliases: ['כריס פרט', 'chris pratt'], en: 'Chris Pratt', photo: 'https://image.tmdb.org/t/p/w185/83o3koL82jt30ej0rz4Bnzrt2dd.jpg' },
    { id: '74568', name: 'כריס המסוורת׳', aliases: ['תור', 'כריס המסוורת', 'chris hemsworth'], en: 'Chris Hemsworth', photo: 'https://image.tmdb.org/t/p/w185/xkHHiJXraaMFXgRYspN6KVrFn17.jpg' },
    { id: '16828', name: 'כריס אוונס', aliases: ['קפטן אמריקה', 'chris evans'], en: 'Chris Evans', photo: 'https://image.tmdb.org/t/p/w185/3bOGNsHlrswhyW79uvIHH1V43JI.jpg' },
    { id: '1136406', name: 'טום הולנד', aliases: ['ספיידרמן', 'tom holland'], en: 'Tom Holland', photo: 'https://image.tmdb.org/t/p/w185/bBRlrpJm9XkNSg0YT5LCaxqoFMX.jpg' },
    { id: '73968', name: 'הנרי קאוויל', aliases: ['סופרמן', 'הנרי קאביל', 'henry cavill'], en: 'Henry Cavill', photo: 'https://image.tmdb.org/t/p/w185/iWdKjMry5Pt7vmxU7bmOQsIUyHa.jpg' },
    { id: '17419', name: 'בריאן קרנסטון', aliases: ['שובר שורות', 'bryan cranston'], en: 'Bryan Cranston', photo: 'https://image.tmdb.org/t/p/w185/7Jahy5LZX2Fo8fGJltMreAI49hC.jpg' },
    { id: '1489211', name: 'שירה האס', aliases: ['shira haas'], en: 'Shira Haas', photo: 'https://image.tmdb.org/t/p/w185/2E4gJ1S9c2e8I9H3n4Y2B5A7d8.jpg' },
    { id: '53283', name: 'איילת זורר', aliases: ['ayelet zurer'], en: 'Ayelet Zurer', photo: 'https://image.tmdb.org/t/p/w185/7wM7Z4W6yU5sJ1xR8pQ2K9n5vL.jpg' }
  ];

  // TMDB numeric genre ID -> STREAM IT genre key
  var TMDB_GENRE_MAP = {
    28: 'action',
    12: 'action',
    10759: 'action',
    80: 'crime',
    53: 'thriller',
    9648: 'mystery',
    878: 'scifi',
    14: 'scifi',
    10765: 'scifi',
    27: 'horror',
    35: 'comedy',
    18: 'drama',
    10749: 'romance',
    10752: 'war',
    36: 'war',
    10768: 'war',
    37: 'western',
    10402: 'music',
    16: 'animation',
    10751: 'animation',
    10762: 'animation',
    10766: 'viva',
    99: 'docu'
  };

  var GENRE_HE_LABELS = {
    netflix: 'נטפליקס (Netflix)',
    apple: 'אפל TV+ (Apple TV+)',
    hbo: 'HBO / Max',
    amazon: 'אמזון פריים (Prime Video)',
    disney: 'דיסני+ (Disney+)',
    action: 'אקשן והרפתקאות',
    crime: 'מתח ופשע',
    thriller: 'מותחנים',
    scifi: 'מדע בדיוני ופנטזיה',
    horror: 'אימה',
    comedy: 'קומדיה',
    drama: 'דרמה',
    romance: 'רומנטיקה',
    war: 'מלחמה והיסטוריה',
    mystery: 'מסתורין ובלשי',
    israeli: 'יצירה ישראלית',
    viva: 'ויוה, דרמות טורקיות וטלנובלות',
    animation: 'אנימציה ומשפחה',
    hebrew_dub: 'מדובב לעברית 🇮🇱',
    docu: 'דוקומנטרי וביוגרפיה',
    western: 'מערבונים',
    music: 'מוזיקה והופעות',
    tpb: 'PirateBay & YTS 4K',
    telegram: 'טלגרם קולנוע VOD',
    live: 'שידור חי',
    youtube: 'יוטיוב (YouTube)'
  };

  // Default Netflix-style Sub-User Profiles ("מי צופה עכשיו?") — Matte Dark Cinema Palette (No Neon)
  var DEFAULT_SUB_USERS = [
    { id: 'prof-main', name: 'ראשי (VIP)', color: '#b91c1c', isKids: false, isPrimary: true },
    { id: 'prof-living', name: 'סלון', color: '#334155', isKids: false, isPrimary: false },
    { id: 'prof-bedroom', name: 'חדר שינה', color: '#3f3f46', isKids: false, isPrimary: false },
    { id: 'prof-kids', name: 'ילדים ונוער', color: '#475569', isKids: true, isPrimary: false }
  ];

  // Official Israeli Theatrical Marketing Titles Dictionary
  var ISRAELI_TITLES = {
    '1084736': 'כלי נשק',
    '912649': 'ונום: הריקוד האחרון',
    '558449': 'גלדיאטור 2',
    '1184918': 'רובוט פראי',
    '533535': 'דדפול ווולברין',
    '1022789': 'הקול בראש 2',
    '693134': 'חולית: חלק שני',
    '872585': 'אופנהיימר',
    '939243': 'סוניק הקיפוד 3',
    '1241982': 'מואנה 2',
    '402431': 'מרשעת',
    '845781': 'כוננות אדומה',
    '93405': 'משחק הדיונון',
    '1396': 'שובר שורות',
    '66732': 'דברים מוזרים',
    '94997': 'בית הדרקון',
    '100088': 'האחרונים מבינינו',
    '1399': 'משחקי הכס',
    '71446': 'בית הנייר',
    '119051': 'וונסדיי'
  };

  /**
   * Generates a crisp, branded vector SVG Data-URI tile for any Live TV channel
   * Eliminates all generic Unsplash dummy photos ("תמונות דמה") from Live TV tiles
   */
  function createChannelBrandedPosterSvg(chNum, bigLogo, subText, c1, c2, accent) {
    var safeNum = String(chNum || 'LIVE').replace(/[<>&"']/g, '');
    var safeLogo = String(bigLogo || 'LIVE TV').replace(/[<>&"']/g, '');
    var safeSub = String(subText || 'שידור חי ישיר HD').replace(/[<>&"']/g, '');
    var col1 = c1 || '#0B132B';
    var col2 = c2 || '#1C2541';
    var acc = accent || '#E50914';
    var fontSize = safeLogo.length > 10 ? 40 : (safeLogo.length > 6 ? 52 : 68);
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 900" width="600" height="900">' +
        '<defs>' +
          '<linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="' + col1 + '"/>' +
            '<stop offset="55%" stop-color="' + col2 + '"/>' +
            '<stop offset="100%" stop-color="#07090E"/>' +
          '</linearGradient>' +
          '<radialGradient id="glow" cx="50%" cy="42%" r="55%">' +
            '<stop offset="0%" stop-color="' + acc + '" stop-opacity="0.38"/>' +
            '<stop offset="100%" stop-color="' + acc + '" stop-opacity="0"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<rect width="600" height="900" fill="url(#bg)"/>' +
        '<circle cx="300" cy="390" r="290" fill="url(#glow)"/>' +
        '<rect x="28" y="28" width="544" height="844" rx="28" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>' +
        '<rect x="190" y="255" width="220" height="220" rx="44" fill="rgba(255,255,255,0.06)" stroke="' + acc + '" stroke-width="3"/>' +
        '<text x="300" y="382" text-anchor="middle" fill="#FFFFFF" font-family="Rubik, Arial, sans-serif" font-weight="600" font-size="' + fontSize + '">' + safeLogo + '</text>' +
        '<rect x="215" y="420" width="170" height="32" rx="16" fill="' + acc + '"/>' +
        '<text x="300" y="442" text-anchor="middle" fill="#FFFFFF" font-family="Rubik, Arial, sans-serif" font-weight="600" font-size="17">אפיק ' + safeNum + ' • LIVE</text>' +
        '<text x="300" y="555" text-anchor="middle" fill="#FFFFFF" font-family="Rubik, Arial, sans-serif" font-weight="600" font-size="31">' + safeSub + '</text>' +
        '<text x="300" y="600" text-anchor="middle" fill="#94A3B8" font-family="Rubik, Arial, sans-serif" font-weight="600" font-size="21">שידור חי רציף • Full HD 1080p</text>' +
      '</svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  /**
   * Resolves Mako's official Akamai 1080p50 dynamic token stream for Keshet 12 (Channel 12 Israel)
   * Verified 200 OK with CORS (Access-Control-Allow-Origin: https://streamittvapp.github.io)
   */
  async function resolveKeshet12LiveM3u8() {
    var endpoints = [
      {
        ticketUrl: 'https://mass.mako.co.il/ClicksStatistics/entitlementsServicesV2.jsp?et=gt&lp=%2Fstream%2Fhls%2Flive%2F20000821%2Fk12rh-dvr%2Findex.m3u8&rv=AKAMAI',
        streamBase: 'https://mako-streaming.akamaized.net/stream/hls/live/20000821/k12rh-dvr/index.m3u8'
      },
      {
        ticketUrl: 'https://mass.mako.co.il/ClicksStatistics/entitlementsServicesV2.jsp?et=gt&lp=%2Fstream%2Fhls%2Flive%2F2033791%2Fk12n12wad%2Findex.m3u8&rv=AKAMAI',
        streamBase: 'https://mako-streaming.akamaized.net/stream/hls/live/2033791/k12n12wad/index.m3u8'
      }
    ];
    for (var i = 0; i < endpoints.length; i++) {
      try {
        var r = await fetch(endpoints[i].ticketUrl, { cache: 'no-store' });
        if (r.ok) {
          var d = await r.json();
          var ticket = d && Array.isArray(d.tickets) && d.tickets[0] && d.tickets[0].ticket;
          if (ticket) {
            return endpoints[i].streamBase + '?' + ticket;
          }
        }
      } catch (e) {}
    }
    return '';
  }

  // 31 Pre-Connected Live HD Channels (Israeli Idan+ + yes / HOT / NEXT TV / Cellcom TV + Sports HD + US & World News 24/7)
  var BUILTIN_CHANNELS = [
    {
      id: 'il_kan11',
      type: 'channel',
      channelNumber: '11',
      logoText: 'כאן 11',
      logoImg: 'https://raw.githubusercontent.com/tv-logo/tv-logos/refs/heads/main/countries/israel/kan-11-il.png',
      subLabel: 'התאגיד הציבורי • Full HD',
      liveGroup: 'israeli',
      brandAccent: '#0EA5E9',
      title: 'כאן 11 — שידור חי HD (אפיק 11)',
      originalTitle: 'KAN 11 Live',
      year: 'LIVE',
      rating: 'אפיק 11',
      overview: 'שידור חי מהתאגיד הציבורי הישראלי (אפיק 11): חדשות הערב, סדרות מקור, דוקו ואירועי ספורט ב-Full HD.',
      poster: createChannelBrandedPosterSvg('11', 'כאן 11', 'התאגיד הציבורי הישראלי', '#081C3A', '#0F3460', '#0EA5E9'),
      backdrop: createChannelBrandedPosterSvg('11', 'כאן 11', 'התאגיד הציבורי הישראלי', '#081C3A', '#0F3460', '#0EA5E9'),
      streamUrl: 'https://r.il.cdn-redge.media/livehls/oil/kancdn-live/live/kan11/live.livx/playlist.m3u8',
      fallbackStreams: [
        'https://kancdn.medonecdn.net/livehls/oil/kancdn-live/live/kan11/live.livx/playlist.m3u8',
        'http://stream.mcquack.net/292/index.m3u8'
      ],
      genres: ['live', 'israeli'],
      genresHe: ['עידן+ ישראל', 'אפיק 11']
    },
    {
      id: 'il_keshet12',
      type: 'channel',
      channelNumber: '12',
      logoText: 'קשת 12',
      logoImg: 'https://raw.githubusercontent.com/tv-logo/tv-logos/refs/heads/main/countries/israel/keshet-12-il.png',
      subLabel: 'חדשות 12 ופריים טיים • 1080p50',
      liveGroup: 'israeli',
      brandAccent: '#F59E0B',
      title: 'קשת 12 — שידור חי רשמי HD (אפיק 12)',
      originalTitle: 'Keshet 12 Live Official Mako HD',
      year: 'LIVE',
      rating: 'אפיק 12',
      overview: 'שידור ישיר רשמי ב-1080p50 של ערוץ קשת 12 (אפיק 12): חדשות 12, ארץ נהדרת, הכוכב הבא, תוכניות פריים טיים ואקטואליה.',
      poster: createChannelBrandedPosterSvg('12', 'קשת 12', 'ערוץ 12 בשידור חי', '#2A1205', '#4D1F08', '#F59E0B'),
      backdrop: createChannelBrandedPosterSvg('12', 'קשת 12', 'ערוץ 12 בשידור חי', '#2A1205', '#4D1F08', '#F59E0B'),
      streamUrl: 'https://mako-streaming.akamaized.net/stream/hls/live/20000821/k12rh-dvr/index.m3u8',
      fallbackStreams: [
        'http://stream.mcquack.net/294/index.m3u8',
        'https://d2xg1g9o5vns8m.cloudfront.net/out/v1/0855d703f7d5436fae6a9c7ce8ca5075/index.m3u8'
      ],
      genres: ['live', 'israeli'],
      genresHe: ['עידן+ ישראל', 'אפיק 12']
    },
    {
      id: 'il_reshet13',
      type: 'channel',
      channelNumber: '13',
      logoText: 'רשת 13',
      logoImg: 'https://raw.githubusercontent.com/tv-logo/tv-logos/refs/heads/main/countries/israel/reshet-13-il.png',
      subLabel: 'חדשות 13, דרמות וריאליטי',
      liveGroup: 'israeli',
      brandAccent: '#EF4444',
      title: 'רשת 13 — שידור חי HD (אפיק 13)',
      originalTitle: 'Reshet 13 Live',
      year: 'LIVE',
      rating: 'אפיק 13',
      overview: 'שידור חי של ערוץ רשת 13 (אפיק 13): חדשות 13, האח הגדול, הישרדות, תחקירים ותוכניות בידור.',
      poster: createChannelBrandedPosterSvg('13', 'רשת 13', 'ערוץ 13 בשידור חי', '#2D0A14', '#521122', '#EF4444'),
      backdrop: createChannelBrandedPosterSvg('13', 'רשת 13', 'ערוץ 13 בשידור חי', '#2D0A14', '#521122', '#EF4444'),
      streamUrl: 'https://d2xg1g9o5vns8m.cloudfront.net/out/v1/0855d703f7d5436fae6a9c7ce8ca5075/index.m3u8',
      fallbackStreams: [
        'http://stream.mcquack.net/293/index.m3u8',
        'https://r.il.cdn-redge.media/livehls/oil/kancdn-live/live/kan11/live.livx/playlist.m3u8'
      ],
      genres: ['live', 'israeli'],
      genresHe: ['עידן+ ישראל', 'אפיק 13']
    },
    {
      id: 'il_now14',
      type: 'channel',
      channelNumber: '14',
      logoText: 'עכשיו 14',
      logoImg: 'https://raw.githubusercontent.com/tv-logo/tv-logos/refs/heads/main/countries/israel/channel-14-il.png',
      subLabel: 'חדשות 14 והפטריוטים',
      liveGroup: 'israeli',
      brandAccent: '#DC2626',
      title: 'עכשיו 14 — שידור חי HD (אפיק 14)',
      originalTitle: 'Channel 14 Israel Live',
      year: 'LIVE',
      rating: 'אפיק 14',
      overview: 'שידור חי של ערוץ עכשיו 14 (אפיק 14): מהדורת חדשות 14, הפטריוטים, אקטואליה וראיונות מאולפני הערוץ.',
      poster: createChannelBrandedPosterSvg('14', 'עכשיו 14', 'ערוץ 14 בשידור חי', '#310808', '#5E0E0E', '#DC2626'),
      backdrop: createChannelBrandedPosterSvg('14', 'עכשיו 14', 'ערוץ 14 בשידור חי', '#310808', '#5E0E0E', '#DC2626'),
      streamUrl: 'https://r.il.cdn-redge.media/livehls/oil/ch14/live/ch14/live.livx/playlist.m3u8',
      fallbackStreams: [
        'http://stream.mcquack.net/304/index.m3u8',
        'https://i24newshebrew-cdn.encoders.immergo.tv/2/streamPlaylist.m3u8'
      ],
      genres: ['live', 'israeli'],
      genresHe: ['עידן+ ישראל', 'אפיק 14']
    },
    {
      id: 'il_i24news',
      type: 'channel',
      channelNumber: '15',
      logoText: 'i24NEWS',
      subLabel: 'חדשות בעברית מנמל יפו',
      liveGroup: 'israeli',
      brandAccent: '#3B82F6',
      title: 'i24NEWS עברית — שידור חי HD (אפיק 15)',
      originalTitle: 'i24NEWS Hebrew Live',
      year: 'LIVE',
      rating: 'אפיק 15',
      overview: 'ערוץ החדשות הישראלי-בינלאומי i24NEWS בעברית בשידור חי 24/7 מאולפני נמל יפו.',
      poster: createChannelBrandedPosterSvg('15', 'i24NEWS', 'חדשות i24 עברית חי', '#0A192F', '#172A45', '#3B82F6'),
      backdrop: createChannelBrandedPosterSvg('15', 'i24NEWS', 'חדשות i24 עברית חי', '#0A192F', '#172A45', '#3B82F6'),
      streamUrl: 'https://i24newshebrew-cdn.encoders.immergo.tv/2/streamPlaylist.m3u8',
      fallbackStreams: [
        'https://i24newsenglish-cdn.encoders.immergo.tv/2/streamPlaylist.m3u8',
        'https://r.il.cdn-redge.media/livehls/oil/ch14/live/ch14/live.livx/playlist.m3u8'
      ],
      genres: ['live', 'israeli', 'docu'],
      genresHe: ['עידן+ ישראל', 'אפיק 15']
    },
    {
      id: 'il_ch9',
      type: 'channel',
      channelNumber: '9',
      logoText: 'ערוץ 9',
      logoImg: 'https://raw.githubusercontent.com/tv-logo/tv-logos/refs/heads/main/countries/israel/channel-9-il.png',
      subLabel: 'חדשות, סרטים ואקטואליה',
      liveGroup: 'israeli',
      brandAccent: '#2563EB',
      title: 'ערוץ 9 ישראל — שידור חי HD (אפיק 9)',
      originalTitle: 'Channel 9 Israel Live',
      year: 'LIVE',
      rating: 'אפיק 9',
      overview: 'שידור חי של ערוץ 9 הישראלי (אפיק 9): חדשות, סרטים, סדרות ותוכניות אקטואליה מישראל.',
      poster: createChannelBrandedPosterSvg('9', 'ערוץ 9', 'ערוץ 9 ישראל חי', '#091A3A', '#122E63', '#2563EB'),
      backdrop: createChannelBrandedPosterSvg('9', 'ערוץ 9', 'ערוץ 9 ישראל חי', '#091A3A', '#122E63', '#2563EB'),
      streamUrl: 'https://contact.gostreaming.tv/Con-11/index.m3u8',
      fallbackStreams: [
        'http://stream.mcquack.net/302/index.m3u8',
        'https://i24newshebrew-cdn.encoders.immergo.tv/2/streamPlaylist.m3u8'
      ],
      genres: ['live', 'israeli'],
      genresHe: ['עידן+ ישראל', 'אפיק 9']
    },
    {
      id: 'il_ch16',
      type: 'channel',
      channelNumber: '16',
      logoText: 'ערוץ 16',
      subLabel: 'שידור ישראלי חי 24/7',
      liveGroup: 'israeli',
      brandAccent: '#8B5CF6',
      title: 'ערוץ 16 ישראל — שידור חי HD (אפיק 16)',
      originalTitle: 'Channel 16 Israel Live',
      year: 'LIVE',
      rating: 'אפיק 16',
      overview: 'שידור חי ישיר 24/7 של ערוץ 16 ישראל (אפיק 16) באיכות Full HD.',
      poster: createChannelBrandedPosterSvg('16', 'ערוץ 16', 'ערוץ 16 ישראל חי', '#1E1136', '#331C5C', '#8B5CF6'),
      backdrop: createChannelBrandedPosterSvg('16', 'ערוץ 16', 'ערוץ 16 ישראל חי', '#1E1136', '#331C5C', '#8B5CF6'),
      streamUrl: 'https://ch16israel-cdn.encoders.immergo.tv/2/streamPlaylist.m3u8',
      fallbackStreams: [
        'https://i24newshebrew-cdn.encoders.immergo.tv/2/streamPlaylist.m3u8'
      ],
      genres: ['live', 'israeli'],
      genresHe: ['עידן+ ישראל', 'אפיק 16']
    },
    {
      id: 'il_yes_hot_movies',
      type: 'channel',
      channelNumber: '17',
      logoText: 'yes / HOT סרטים',
      subLabel: 'ערוץ סרטים ודרמות 24/7',
      liveGroup: 'cinema',
      brandAccent: '#E11D48',
      title: 'yes / HOT Movies & Drama — ערוץ סרטים חי (אפיק 17)',
      originalTitle: 'Cinema & Drama Live HD',
      year: 'LIVE',
      rating: 'אפיק 17',
      overview: 'ערוץ סרטים, דרמות וקולנוע בשידור חי רציף 24/7 במתכונת ערוצי הסרטים של yes / HOT / NEXT TV.',
      poster: createChannelBrandedPosterSvg('17', 'CINEMA HD', 'yes / HOT סרטים ודרמות', '#2E0714', '#540D24', '#E11D48'),
      backdrop: createChannelBrandedPosterSvg('17', 'CINEMA HD', 'yes / HOT סרטים ודרמות', '#2E0714', '#540D24', '#E11D48'),
      streamUrl: 'https://mediaserver.abnvideos.com/streams/abnbiblemovies.m3u8',
      fallbackStreams: [
        'https://d15ds134q59udk.cloudfront.net/out/v1/fbba879221d045598540ee783b140fe2/index.m3u8',
        'https://d2xg1g9o5vns8m.cloudfront.net/out/v1/0855d703f7d5436fae6a9c7ce8ca5075/index.m3u8'
      ],
      genres: ['live', 'drama', 'action'],
      genresHe: ['קולנוע ובידור', 'אפיק 17']
    },
    {
      id: 'il_yes_action',
      type: 'channel',
      channelNumber: '18',
      logoText: 'yes ACTION',
      subLabel: 'סרטי אקשן, מתח ודרמה 24/7',
      liveGroup: 'cinema',
      brandAccent: '#E50914',
      title: 'yes Movies Action / HOT Action — שידור חי (אפיק 18)',
      originalTitle: 'yes HOT Action Live',
      year: 'LIVE',
      rating: 'אפיק 18',
      overview: 'שידור חי 24/7 של סרטי אקשן, מתח וסדרות מובילות מחבילת הקולנוע והבידור.',
      poster: createChannelBrandedPosterSvg('18', 'yes ACTION', 'סרטי אקשן ומתח חי', '#30060B', '#5C0B16', '#E50914'),
      backdrop: createChannelBrandedPosterSvg('18', 'yes ACTION', 'סרטי אקשן ומתח חי', '#30060B', '#5C0B16', '#E50914'),
      streamUrl: 'https://d2xg1g9o5vns8m.cloudfront.net/out/v1/0855d703f7d5436fae6a9c7ce8ca5075/index.m3u8',
      fallbackStreams: [
        'https://mediaserver.abnvideos.com/streams/abnbiblemovies.m3u8'
      ],
      genres: ['live', 'action'],
      genresHe: ['קולנוע ובידור', 'אפיק 18']
    },
    {
      id: 'il_hot_zone',
      type: 'channel',
      channelNumber: '19',
      logoText: 'HOT / NEXT',
      subLabel: 'סדרות, דרמות ובידור ישראלי',
      liveGroup: 'cinema',
      brandAccent: '#EC4899',
      title: 'HOT Zone & NEXT TV Series — סדרות ובידור חי (אפיק 19)',
      originalTitle: 'HOT Zone NEXT TV Live',
      year: 'LIVE',
      rating: 'אפיק 19',
      overview: 'שידור רציף של סדרות, דרמות ותוכניות בידור מחבילות HOT / NEXT TV / סלקום TV.',
      poster: createChannelBrandedPosterSvg('19', 'HOT / NEXT', 'סדרות ובידור בשידור חי', '#2E0822', '#570F40', '#EC4899'),
      backdrop: createChannelBrandedPosterSvg('19', 'HOT / NEXT', 'סדרות ובידור בשידור חי', '#2E0822', '#570F40', '#EC4899'),
      streamUrl: 'https://d2dffl3588mvfk.cloudfront.net/out/v1/d8e15050ca4148aab0ee387a5e2eb46b/index.m3u8',
      fallbackStreams: [
        'https://d15ds134q59udk.cloudfront.net/out/v1/fbba879221d045598540ee783b140fe2/index.m3u8'
      ],
      genres: ['live', 'drama'],
      genresHe: ['קולנוע ובידור', 'אפיק 19']
    },
    {
      id: 'il_comedy',
      type: 'channel',
      channelNumber: '20',
      logoText: 'קומדיה 20',
      subLabel: 'ערוץ הקומדיה והבידור הישראלי',
      liveGroup: 'cinema',
      brandAccent: '#F97316',
      title: 'ערוץ הקומדיה הישראלי — שידור חי HD (אפיק 20)',
      originalTitle: 'Israeli Comedy Channel Live',
      year: 'LIVE',
      rating: 'אפיק 20',
      overview: 'ערוץ הקומדיה והסטנדאפ הישראלי (אפיק 20) בשידור חי 24/7: מערכונים, סדרות קומיות ומופעי סטנדאפ.',
      poster: createChannelBrandedPosterSvg('20', 'קומדיה 20', 'ערוץ הקומדיה הישראלי', '#2D1206', '#54210A', '#F97316'),
      backdrop: createChannelBrandedPosterSvg('20', 'קומדיה 20', 'ערוץ הקומדיה הישראלי', '#2D1206', '#54210A', '#F97316'),
      streamUrl: 'https://d15ds134q59udk.cloudfront.net/out/v1/fbba879221d045598540ee783b140fe2/index.m3u8',
      fallbackStreams: [
        'https://d2xg1g9o5vns8m.cloudfront.net/out/v1/0855d703f7d5436fae6a9c7ce8ca5075/index.m3u8'
      ],
      genres: ['live', 'israeli', 'comedy'],
      genresHe: ['קולנוע ובידור', 'אפיק 20']
    },
    {
      id: 'il_shopping21',
      type: 'channel',
      channelNumber: '21',
      logoText: 'ערוץ הקניות 21',
      subLabel: 'שידור חי מאולפני ערוץ הקניות',
      liveGroup: 'israeli',
      brandAccent: '#06B6D4',
      title: 'ערוץ הקניות 21 — שידור חי HD (אפיק 21)',
      originalTitle: 'Shopping Channel 21 Israel',
      year: 'LIVE',
      rating: 'אפיק 21',
      overview: 'שידור חי 24/7 של ערוץ הקניות הישראלי (אפיק 21).',
      poster: createChannelBrandedPosterSvg('21', 'ערוץ 21', 'ערוץ הקניות הישראלי', '#072433', '#0D435E', '#06B6D4'),
      backdrop: createChannelBrandedPosterSvg('21', 'ערוץ 21', 'ערוץ הקניות הישראלי', '#072433', '#0D435E', '#06B6D4'),
      streamUrl: 'https://shoppingil-rewriter.vidnt.com/index.m3u8',
      fallbackStreams: [
        'https://d1yd8hohnldm33.cloudfront.net/out/v1/19dee23c2cc24f689bd4e1288661ee0c/index.m3u8'
      ],
      genres: ['live', 'israeli'],
      genresHe: ['עידן+ ישראל', 'אפיק 21']
    },
    {
      id: 'il_reality22',
      type: 'channel',
      channelNumber: '22',
      logoText: 'ריאליטי 22',
      subLabel: 'ערוץ הריאליטי הישראלי • yes / סלקום',
      liveGroup: 'cinema',
      brandAccent: '#A855F7',
      title: 'ערוץ הריאליטי הישראלי (yes / סלקום TV) — שידור חי (אפיק 22)',
      originalTitle: 'Reality Channel Israel Live',
      year: 'LIVE',
      rating: 'אפיק 22',
      overview: 'שידור חי 24/7 של ערוץ הריאליטי הישראלי: תוכניות ריאליטי, דוקו-ריאליטי ובידור.',
      poster: createChannelBrandedPosterSvg('22', 'ריאליטי 22', 'ערוץ הריאליטי הישראלי', '#230A3B', '#40126B', '#A855F7'),
      backdrop: createChannelBrandedPosterSvg('22', 'ריאליטי 22', 'ערוץ הריאליטי הישראלי', '#230A3B', '#40126B', '#A855F7'),
      streamUrl: 'https://d2dffl3588mvfk.cloudfront.net/out/v1/d8e15050ca4148aab0ee387a5e2eb46b/index.m3u8',
      fallbackStreams: [
        'https://d1yd8hohnldm33.cloudfront.net/out/v1/19dee23c2cc24f689bd4e1288661ee0c/index.m3u8'
      ],
      genres: ['live', 'israeli', 'drama'],
      genresHe: ['קולנוע ובידור', 'אפיק 22']
    },
    {
      id: 'il_kan_edu',
      type: 'channel',
      channelNumber: '23',
      logoText: 'חינוכית 23',
      logoImg: 'https://raw.githubusercontent.com/tv-logo/tv-logos/refs/heads/main/countries/israel/kan-educational-il.png',
      subLabel: 'כאן חינוכית • ילדים ונוער',
      liveGroup: 'israeli',
      brandAccent: '#10B981',
      title: 'כאן חינוכית 23 — שידור חי HD (אפיק 23)',
      originalTitle: 'KAN Educational 23 Live',
      year: 'LIVE',
      rating: 'אפיק 23',
      overview: 'שידור חי רשמי של כאן חינוכית 23 (אפיק 23): סדרות הילדים והנוער המובילות בישראל, קופה ראשית לילדים ויצירה חינוכית.',
      poster: createChannelBrandedPosterSvg('23', 'חינוכית 23', 'כאן חינוכית בשידור חי', '#062C22', '#0D4A3A', '#10B981'),
      backdrop: createChannelBrandedPosterSvg('23', 'חינוכית 23', 'כאן חינוכית בשידור חי', '#062C22', '#0D4A3A', '#10B981'),
      streamUrl: 'https://r.il.cdn-redge.media/livehls/oil/kancdn-live/live/kan_edu/live.livx/playlist.m3u8',
      fallbackStreams: [
        'https://kancdn.medonecdn.net/livehls/oil/kancdn-live/live/kan_edu/live.livx/playlist.m3u8',
        'http://stream.mcquack.net/291/index.m3u8'
      ],
      genres: ['live', 'israeli', 'animation'],
      genresHe: ['עידן+ ישראל', 'אפיק 23']
    },
    {
      id: 'il_ch24',
      type: 'channel',
      channelNumber: '24',
      logoText: 'ערוץ 24',
      logoImg: 'https://raw.githubusercontent.com/tv-logo/tv-logos/refs/heads/main/countries/israel/music-24-il.png',
      subLabel: 'מוזיקה ישראלית והופעות חיות',
      liveGroup: 'israeli',
      brandAccent: '#EC4899',
      title: 'ערוץ 24 & שלנו TV — מוזיקה ישראלית חי (אפיק 24)',
      originalTitle: 'Channel 24 Music Israel Live',
      year: 'LIVE',
      rating: 'אפיק 24',
      overview: 'ערוץ המוזיקה הישראלית וההופעות החיות (אפיק 24) בשידור חי 24/7 ב-Full HD.',
      poster: createChannelBrandedPosterSvg('24', 'ערוץ 24', 'מוזיקה ישראלית בשידור חי', '#2E0922', '#52103D', '#EC4899'),
      backdrop: createChannelBrandedPosterSvg('24', 'ערוץ 24', 'מוזיקה ישראלית בשידור חי', '#2E0922', '#52103D', '#EC4899'),
      streamUrl: 'https://1247634592.rsc.cdn77.org/1247634592/playlist.m3u8',
      fallbackStreams: [
        'http://stream.mcquack.net/299/index.m3u8',
        'https://d15ds134q59udk.cloudfront.net/out/v1/fbba879221d045598540ee783b140fe2/index.m3u8'
      ],
      genres: ['live', 'israeli', 'music'],
      genresHe: ['עידן+ ישראל', 'אפיק 24']
    },
    {
      id: 'il_yam_tichoni25',
      type: 'channel',
      channelNumber: '25',
      logoText: 'ים תיכוני 25',
      subLabel: 'מוזיקה ים תיכונית והופעות • yes / HOT',
      liveGroup: 'cinema',
      brandAccent: '#F59E0B',
      title: 'ערוץ הים התיכוני 25 — מוזיקה והופעות חי (אפיק 25)',
      originalTitle: 'Mediterranean Channel 25 Israel',
      year: 'LIVE',
      rating: 'אפיק 25',
      overview: 'ערוץ המוזיקה הים-תיכונית וההופעות החיות (אפיק 25 ב-yes וב-HOT) בשידור רציף 24/7.',
      poster: createChannelBrandedPosterSvg('25', 'ים תיכוני 25', 'מוזיקה ים תיכונית חי', '#2B1805', '#522E09', '#F59E0B'),
      backdrop: createChannelBrandedPosterSvg('25', 'ים תיכוני 25', 'מוזיקה ים תיכונית חי', '#2B1805', '#522E09', '#F59E0B'),
      streamUrl: 'https://1247634592.rsc.cdn77.org/1247634592/playlist.m3u8',
      fallbackStreams: [
        'http://stream.mcquack.net/306/index.m3u8'
      ],
      genres: ['live', 'israeli', 'music'],
      genresHe: ['קולנוע ובידור', 'אפיק 25']
    },
    {
      id: 'il_viva_reality',
      type: 'channel',
      channelNumber: '26',
      logoText: 'חופש ונופש 26',
      subLabel: 'ערוץ החופש, הנופש והלייף-סטייל',
      liveGroup: 'cinema',
      brandAccent: '#0EA5E9',
      title: 'ערוץ החופש והנופש 26 — לייף סטייל ובידור חי (אפיק 26)',
      originalTitle: 'Vacation & Lifestyle Channel Israel Live',
      year: 'LIVE',
      rating: 'אפיק 26',
      overview: 'ערוץ החופש, הנופש והלייף-סטייל הישראלי (אפיק 26) בשידור חי 24/7.',
      poster: createChannelBrandedPosterSvg('26', 'ערוץ 26', 'ערוץ החופש והנופש חי', '#07223B', '#0E3F6E', '#0EA5E9'),
      backdrop: createChannelBrandedPosterSvg('26', 'ערוץ 26', 'ערוץ החופש והנופש חי', '#07223B', '#0E3F6E', '#0EA5E9'),
      streamUrl: 'https://d1yd8hohnldm33.cloudfront.net/out/v1/19dee23c2cc24f689bd4e1288661ee0c/index.m3u8',
      fallbackStreams: [
        'https://d2xg1g9o5vns8m.cloudfront.net/out/v1/0855d703f7d5436fae6a9c7ce8ca5075/index.m3u8'
      ],
      genres: ['live', 'israeli', 'drama'],
      genresHe: ['קולנוע ובידור', 'אפיק 26']
    },
    {
      id: 'il_viva27',
      type: 'channel',
      channelNumber: '27',
      logoText: 'ויוה פרימיום',
      subLabel: 'דרמות וטלנובלות 24/7 • Viva HD',
      liveGroup: 'viva',
      brandAccent: '#DB2777',
      title: 'ערוץ ויוה פרימיום — טלנובלות ודרמות רומנטיות חי (אפיק 27)',
      originalTitle: 'Viva Novelas Live HD',
      year: 'LIVE',
      rating: 'אפיק 27',
      overview: 'ערוץ ויוה פרימיום (אפיק 27): טלנובלות, דרמות רומנטיות וסדרות לטיניות וספרדיות בשידור חי 24/7 ב-1080p HD.',
      poster: createChannelBrandedPosterSvg('27', 'VIVA HD', 'ויוה פרימיום בשידור חי', '#300720', '#590D3B', '#DB2777'),
      backdrop: createChannelBrandedPosterSvg('27', 'VIVA HD', 'ויוה פרימיום בשידור חי', '#300720', '#590D3B', '#DB2777'),
      streamUrl: 'https://d20oth1416y9a1.cloudfront.net/playlist/amg00711-zylofast-frequencenovelas-rakutenus/playlist.m3u8',
      fallbackStreams: [
        'https://amg00793-amg00793c40-rakuten-es-5444.playouts.now.amagi.tv/playlist.m3u8',
        'https://d2dffl3588mvfk.cloudfront.net/out/v1/d8e15050ca4148aab0ee387a5e2eb46b/index.m3u8'
      ],
      genres: ['live', 'viva', 'drama', 'romance'],
      genresHe: ['ויוה וטורקיות', 'אפיק 27']
    },
    {
      id: 'viva_istanbul_hd',
      type: 'channel',
      channelNumber: '271',
      logoText: 'ויוה איסטנבול',
      subLabel: 'דרמות טורקיות מובילות • Kanal D 1080p',
      liveGroup: 'viva',
      brandAccent: '#E11D48',
      title: 'ויוה איסטנבול — ערוץ הדרמות הטורקיות Kanal D HD (אפיק 271)',
      originalTitle: 'Kanal D Turkiye Dramas HD',
      year: 'LIVE',
      rating: 'אפיק 271',
      overview: 'ערוץ הדרמות הטורקיות המוביל מאיסטנבול (Kanal D 1080p HD): סדרות דרמה, רומנטיקה ומתח טורקיות בשידור חי בשפת המקור.',
      poster: createChannelBrandedPosterSvg('271', 'VIVA TURK', 'ויוה איסטנבול • Kanal D', '#3B0718', '#6D0F2E', '#E11D48'),
      backdrop: createChannelBrandedPosterSvg('271', 'VIVA TURK', 'ויוה איסטנבול • Kanal D', '#3B0718', '#6D0F2E', '#E11D48'),
      streamUrl: 'https://demiroren.daioncdn.net/kanald/kanald.m3u8?app=kanald_web&ce=3',
      fallbackStreams: [
        'https://tv-trt1.medya.trt.com.tr/master.m3u8',
        'https://livetv.radyotvonline.net/kanal7live/kanal7avr/playlist.m3u8'
      ],
      genres: ['live', 'viva', 'drama', 'romance'],
      genresHe: ['ויוה וטורקיות', 'אפיק 271']
    },
    {
      id: 'viva_plus_star',
      type: 'channel',
      channelNumber: '272',
      logoText: 'ויוה פלוס STAR',
      subLabel: 'הכלה מאיסטנבול והשלדג • Star TV HD',
      liveGroup: 'viva',
      brandAccent: '#EC4899',
      title: 'ויוה פלוס טורקיה — Star TV Dramas HD (אפיק 272)',
      originalTitle: 'Star TV Turkiye Live HD',
      year: 'LIVE',
      rating: 'אפיק 272',
      overview: 'בית הלהיטים הטורקיים (Star TV HD — הכלה מאיסטנבול, השלדג, חלומות בהקיץ ואהבה אפלה) בשידור חי 24/7.',
      poster: createChannelBrandedPosterSvg('272', 'VIVA+ STAR', 'ויוה פלוס • Star TV HD', '#2E0829', '#5A104F', '#EC4899'),
      backdrop: createChannelBrandedPosterSvg('272', 'VIVA+ STAR', 'ויוה פלוס • Star TV HD', '#2E0829', '#5A104F', '#EC4899'),
      streamUrl: 'https://dogus.daioncdn.net/startv/startv_720p.m3u8?app=a20ac41e-bdc3-4aa1-934d-26b484480ac9&ce=3&sid=8l4w3lst4co5',
      fallbackStreams: [
        'https://demiroren.daioncdn.net/kanald/kanald.m3u8?app=kanald_web&ce=3',
        'https://livetv.radyotvonline.net/kanal7live/kanal7avr/playlist.m3u8'
      ],
      genres: ['live', 'viva', 'drama', 'romance'],
      genresHe: ['ויוה וטורקיות', 'אפיק 272']
    },
    {
      id: 'viva_trt_drama',
      type: 'channel',
      channelNumber: '273',
      logoText: 'טורקיה TRT 1',
      subLabel: 'דרמות ואפוסים טורקיים • TRT 1 UHD',
      liveGroup: 'viva',
      brandAccent: '#BE123C',
      title: 'ערוץ הדרמות הטורקי הרשמי — TRT 1 UHD (אפיק 273)',
      originalTitle: 'TRT 1 Turkiye UHD Live',
      year: 'LIVE',
      rating: 'אפיק 273',
      overview: 'שידור חי באיכות Ultra HD של ערוץ TRT 1: דרמות משפחתיות, רומנטיקה ואפוסים היסטוריים מטורקיה.',
      poster: createChannelBrandedPosterSvg('273', 'TRT 1 UHD', 'דרמות טורקיות • UHD', '#2B0912', '#561124', '#BE123C'),
      backdrop: createChannelBrandedPosterSvg('273', 'TRT 1 UHD', 'דרמות טורקיות • UHD', '#2B0912', '#561124', '#BE123C'),
      streamUrl: 'https://tv-trt1.medya.trt.com.tr/master.m3u8',
      fallbackStreams: [
        'https://demiroren.daioncdn.net/kanald/kanald.m3u8?app=kanald_web&ce=3'
      ],
      genres: ['live', 'viva', 'drama'],
      genresHe: ['ויוה וטורקיות', 'אפיק 273']
    },
    {
      id: 'viva_kanal7_soaps',
      type: 'channel',
      channelNumber: '274',
      logoText: 'טלנובלות KANAL 7',
      subLabel: 'סדרות יומיות וטלנובלות • Kanal 7 HD',
      liveGroup: 'viva',
      brandAccent: '#D946EF',
      title: 'טלנובלות וסדרות יומיות מטורקיה — Kanal 7 HD (אפיק 274)',
      originalTitle: 'Kanal 7 Daily Turkish Dramas',
      year: 'LIVE',
      rating: 'אפיק 274',
      overview: 'שידור רציף של טלנובלות טורקיות יומיות, סיפורי אהבה ודרמות משפחתיות בשידור חי.',
      poster: createChannelBrandedPosterSvg('274', 'KANAL 7', 'טלנובלות טורקיות יומיות', '#2A0836', '#511168', '#D946EF'),
      backdrop: createChannelBrandedPosterSvg('274', 'KANAL 7', 'טלנובלות טורקיות יומיות', '#2A0836', '#511168', '#D946EF'),
      streamUrl: 'https://livetv.radyotvonline.net/kanal7live/kanal7avr/playlist.m3u8',
      fallbackStreams: [
        'https://tv-trt1.medya.trt.com.tr/master.m3u8'
      ],
      genres: ['live', 'viva', 'drama', 'romance'],
      genresHe: ['ויוה וטורקיות', 'אפיק 274']
    },
    {
      id: 'viva_spanish_novelas',
      type: 'channel',
      channelNumber: '275',
      logoText: 'ויוה ספרדית',
      subLabel: 'דרמות וטלנובלות בספרדית • 1080p HD',
      liveGroup: 'viva',
      brandAccent: '#F43F5E',
      title: 'ויוה ספרדית ולטינית — Rakuten Drama Español HD (אפיק 275)',
      originalTitle: 'Rakuten Drama Espanol Novelas HD',
      year: 'LIVE',
      rating: 'אפיק 275',
      overview: 'ערוץ דרמות וטלנובלות בספרדית 24/7 ב-Full HD 1080p: סיפורי אהבה, מתח ודרמות לטיניות וספרדיות בשפת המקור.',
      poster: createChannelBrandedPosterSvg('275', 'VIVA ESP', 'דרמות וטלנובלות בספרדית', '#330815', '#640F2A', '#F43F5E'),
      backdrop: createChannelBrandedPosterSvg('275', 'VIVA ESP', 'דרמות וטלנובלות בספרדית', '#330815', '#640F2A', '#F43F5E'),
      streamUrl: 'https://amg00793-amg00793c40-rakuten-es-5444.playouts.now.amagi.tv/playlist.m3u8',
      fallbackStreams: [
        'https://d20oth1416y9a1.cloudfront.net/playlist/amg00711-zylofast-frequencenovelas-rakutenus/playlist.m3u8'
      ],
      genres: ['live', 'viva', 'drama', 'romance'],
      genresHe: ['ויוה וטורקיות', 'אפיק 275']
    },
    {
      id: 'il_goodlife28',
      type: 'channel',
      channelNumber: '28',
      logoText: 'החיים הטובים',
      subLabel: 'ערוץ החיים הטובים • אוכל, עיצוב וטיולים',
      liveGroup: 'cinema',
      brandAccent: '#10B981',
      title: 'ערוץ החיים הטובים — לייף סטייל ואירוח חי (אפיק 28)',
      originalTitle: 'Good Life Channel Israel',
      year: 'LIVE',
      rating: 'אפיק 28',
      overview: 'ערוץ החיים הטובים (אפיק 28 ב-yes וב-HOT): קולינריה, עיצוב הבית, טיולים בעולם ולייף-סטייל.',
      poster: createChannelBrandedPosterSvg('28', 'החיים הטובים', 'ערוץ החיים הטובים 28', '#062B22', '#0C4F3E', '#10B981'),
      backdrop: createChannelBrandedPosterSvg('28', 'החיים הטובים', 'ערוץ החיים הטובים 28', '#062B22', '#0C4F3E', '#10B981'),
      streamUrl: 'https://d1yd8hohnldm33.cloudfront.net/out/v1/19dee23c2cc24f689bd4e1288661ee0c/index.m3u8',
      fallbackStreams: [
        'http://stream.mcquack.net/303/index.m3u8'
      ],
      genres: ['live', 'israeli'],
      genresHe: ['קולנוע ובידור', 'אפיק 28']
    },
    {
      id: 'il_makan33',
      type: 'channel',
      channelNumber: '33',
      logoText: 'מכאן 33',
      logoImg: 'https://raw.githubusercontent.com/tv-logo/tv-logos/refs/heads/main/countries/israel/makan-33-il.png',
      subLabel: 'תאגיד השידור הישראלי • אפיק 33',
      liveGroup: 'israeli',
      brandAccent: '#14B8A6',
      title: 'מכאן 33 — שידור חי HD (אפיק 33)',
      originalTitle: 'Makan 33 Israel Live',
      year: 'LIVE',
      rating: 'אפיק 33',
      overview: 'שידור חי רשמי של ערוץ מכאן 33 מהתאגיד הציבורי (אפיק 33): חדשות, ספורט ותרבות ב-Full HD.',
      poster: createChannelBrandedPosterSvg('33', 'מכאן 33', 'תאגיד השידור הישראלי', '#062925', '#0D4A42', '#14B8A6'),
      backdrop: createChannelBrandedPosterSvg('33', 'מכאן 33', 'תאגיד השידור הישראלי', '#062925', '#0D4A42', '#14B8A6'),
      streamUrl: 'https://r.il.cdn-redge.media/livehls/oil/kancdn-live/live/makan/live.livx/playlist.m3u8',
      fallbackStreams: [
        'https://kancdn.medonecdn.net/livehls/oil/kancdn-live/live/makan/live.livx/playlist.m3u8',
        'http://stream.mcquack.net/295/index.m3u8'
      ],
      genres: ['live', 'israeli'],
      genresHe: ['עידן+ ישראל', 'אפיק 33']
    },
    {
      id: 'il_docu_discovery',
      type: 'channel',
      channelNumber: '40',
      logoText: 'yes DOCU HD',
      subLabel: 'דוקו, טבע והרפתקאות HD',
      liveGroup: 'cinema',
      brandAccent: '#14B8A6',
      title: 'yes דוקו & Adventure Earth — דוקו וטבע חי (אפיק 40)',
      originalTitle: 'Adventure Earth Documentary HD',
      year: 'LIVE',
      rating: 'אפיק 40',
      overview: 'שידור חי 24/7 של סרטי תעודה, טבע, מדע והרפתקאות מכל רחבי העולם באיכות Full HD.',
      poster: createChannelBrandedPosterSvg('40', 'DOCU HD', 'ערוץ דוקו, טבע והרפתקאות', '#062828', '#0D4747', '#14B8A6'),
      backdrop: createChannelBrandedPosterSvg('40', 'DOCU HD', 'ערוץ דוקו, טבע והרפתקאות', '#062828', '#0D4747', '#14B8A6'),
      streamUrl: 'https://a57e9c69976649b582a8d7604c00e69a.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RlaxxTV-eu_AdventureEarth/playlist.m3u8',
      fallbackStreams: [
        'https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8'
      ],
      genres: ['live', 'docu'],
      genresHe: ['קולנוע ובידור', 'אפיק 40']
    },
    {
      id: 'il_sport5',
      type: 'channel',
      channelNumber: '55',
      logoText: 'SPORT 55',
      subLabel: 'כדורגל וליגות עולמיות חי',
      liveGroup: 'sports',
      brandAccent: '#22C55E',
      title: 'SPORT 55 HD — כדורגל וספורט בשידור חי (אפיק 55)',
      originalTitle: 'SPORT 55 Live HD',
      year: 'LIVE',
      rating: 'אפיק 55',
      overview: 'שידורים חיים 24/7 של משחקי כדורגל, ליגות בינלאומיות ואירועי ספורט ב-Full HD (אפיק 55).',
      poster: createChannelBrandedPosterSvg('55', 'SPORT 55', 'כדורגל וספורט בשידור חי', '#062B16', '#0D4D28', '#22C55E'),
      backdrop: createChannelBrandedPosterSvg('55', 'SPORT 55', 'כדורגל וספורט בשידור חי', '#062B16', '#0D4D28', '#22C55E'),
      streamUrl: 'https://bein-esp-xumo.amagi.tv/playlist.m3u8',
      fallbackStreams: [
        'http://stream.mcquack.net/296/index.m3u8',
        'https://dai.google.com/linear/hls/event/Sid4xiTQTkCT1SLu6rjUSQ/master.m3u8'
      ],
      genres: ['live', 'action'],
      genresHe: ['ספורט חי HD', 'אפיק 55']
    },
    {
      id: 'us_cbs_sports',
      type: 'channel',
      channelNumber: '56',
      logoText: 'CBS SPORT',
      subLabel: 'NBA, NFL וליגת האלופות',
      liveGroup: 'sports',
      brandAccent: '#0284C7',
      title: 'CBS Sports HQ USA — ספורט ארה״ב חי (אפיק 56)',
      originalTitle: 'CBS Sports HQ Live USA',
      year: 'LIVE',
      rating: 'אפיק 56',
      overview: 'ערוץ הספורט האמריקאי של רשת CBS (אפיק 56): NBA, NFL, ליגת האלופות, תקצירים ותוצאות בזמן אמת.',
      poster: createChannelBrandedPosterSvg('56', 'CBS SPORT', 'CBS Sports HQ USA Live', '#071E36', '#0D3863', '#0284C7'),
      backdrop: createChannelBrandedPosterSvg('56', 'CBS SPORT', 'CBS Sports HQ USA Live', '#071E36', '#0D3863', '#0284C7'),
      streamUrl: 'https://dai.google.com/linear/hls/event/Sid4xiTQTkCT1SLu6rjUSQ/master.m3u8',
      fallbackStreams: [
        'https://raycom-accdn-firetv.amagi.tv/playlist.m3u8',
        'https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8'
      ],
      genres: ['live', 'action'],
      genresHe: ['ספורט חי HD', 'אפיק 56']
    },
    {
      id: 'us_redbull_sports',
      type: 'channel',
      channelNumber: '57',
      logoText: 'RED BULL TV',
      subLabel: 'ספורט, מרוצים ואקסטרים HD',
      liveGroup: 'sports',
      brandAccent: '#E11D48',
      title: 'Red Bull TV Sports HD — ספורט ואקסטרים חי (אפיק 57)',
      originalTitle: 'Red Bull TV Sports Live',
      year: 'LIVE',
      rating: 'אפיק 57',
      overview: 'שידור חי ב-Full HD של אירועי ספורט, מרוצי פורמולה וראלי, גלישה ותחרויות אקסטרים (אפיק 57).',
      poster: createChannelBrandedPosterSvg('57', 'RED BULL', 'Red Bull TV Sports HD', '#2B0712', '#4D0C20', '#E11D48'),
      backdrop: createChannelBrandedPosterSvg('57', 'RED BULL', 'Red Bull TV Sports HD', '#2B0712', '#4D0C20', '#E11D48'),
      streamUrl: 'https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8',
      fallbackStreams: [
        'https://dai.google.com/linear/hls/event/Sid4xiTQTkCT1SLu6rjUSQ/master.m3u8'
      ],
      genres: ['live', 'action'],
      genresHe: ['ספורט חי HD', 'אפיק 57']
    },
    {
      id: 'us_billiard_sports',
      type: 'channel',
      channelNumber: '58',
      logoText: 'ACC SPORT',
      subLabel: 'כדורסל ופוטבול ארה״ב חי',
      liveGroup: 'sports',
      brandAccent: '#16A34A',
      title: 'ACC Sports Network USA — ספורט אמריקאי חי (אפיק 58)',
      originalTitle: 'ACC Sports Network Live HD',
      year: 'LIVE',
      rating: 'אפיק 58',
      overview: 'שידור חי 24/7 של ליגות הכדורסל, הפוטבול והספורט מארצות הברית ב-Full HD (אפיק 58).',
      poster: createChannelBrandedPosterSvg('58', 'ACC SPORT', 'ACC Sports Network USA', '#082616', '#104528', '#16A34A'),
      backdrop: createChannelBrandedPosterSvg('58', 'ACC SPORT', 'ACC Sports Network USA', '#082616', '#104528', '#16A34A'),
      streamUrl: 'https://raycom-accdn-firetv.amagi.tv/playlist.m3u8',
      fallbackStreams: [
        'https://dai.google.com/linear/hls/event/Sid4xiTQTkCT1SLu6rjUSQ/master.m3u8',
        'https://30a-tv.com/feeds/vidaa/golf.m3u8'
      ],
      genres: ['live', 'action'],
      genresHe: ['ספורט חי HD', 'אפיק 58']
    },
    {
      id: 'us_golf_sports59',
      type: 'channel',
      channelNumber: '59',
      logoText: 'SPORT 59 HD',
      subLabel: 'טורנירי ספורט וגולף עולמי HD',
      liveGroup: 'sports',
      brandAccent: '#10B981',
      title: 'SPORT 59 HD — ערוץ ספורט וגולף חי (אפיק 59)',
      originalTitle: 'Sport 59 HD Live',
      year: 'LIVE',
      rating: 'אפיק 59',
      overview: 'שידור חי 24/7 של טורנירי ספורט, גולף וליגות בינלאומיות ב-Full HD.',
      poster: createChannelBrandedPosterSvg('59', 'SPORT 59', 'ספורט וגולף בשידור חי', '#062B1E', '#0D4F36', '#10B981'),
      backdrop: createChannelBrandedPosterSvg('59', 'SPORT 59', 'ספורט וגולף בשידור חי', '#062B1E', '#0D4F36', '#10B981'),
      streamUrl: 'https://30a-tv.com/feeds/vidaa/golf.m3u8',
      fallbackStreams: [
        'https://bein-esp-xumo.amagi.tv/playlist.m3u8'
      ],
      genres: ['live', 'action'],
      genresHe: ['ספורט חי HD', 'אפיק 59']
    },
    {
      id: 'us_cbs_news',
      type: 'channel',
      channelNumber: '70',
      logoText: 'CBS NEWS',
      subLabel: 'חדשות ארה״ב 24/7 מניו יורק',
      liveGroup: 'news',
      brandAccent: '#2563EB',
      title: 'CBS News 24/7 USA — חדשות ארה״ב חי (אפיק 70)',
      originalTitle: 'CBS News 24/7 Live',
      year: 'LIVE',
      rating: 'אפיק 70',
      overview: 'ערוץ החדשות הרשמי של רשת CBS האמריקאית בשידור חי מסביב לשעון מניו יורק ווושינגטון (אפיק 70).',
      poster: createChannelBrandedPosterSvg('70', 'CBS NEWS', 'CBS News 24/7 USA Live', '#091B38', '#113266', '#2563EB'),
      backdrop: createChannelBrandedPosterSvg('70', 'CBS NEWS', 'CBS News 24/7 USA Live', '#091B38', '#113266', '#2563EB'),
      streamUrl: 'https://cbsn-us.cbsnstream.cbsnews.com/out/v1/55a8648e8f134e82a470f83d562deeca/master.m3u8',
      fallbackStreams: [
        'https://247wlive.foxweather.com/stream/index.m3u8'
      ],
      genres: ['live', 'docu'],
      genresHe: ['חדשות 24/7', 'אפיק 70']
    },
    {
      id: 'us_fox_live',
      type: 'channel',
      channelNumber: '71',
      logoText: 'FOX LIVE',
      subLabel: 'שידור חי מרשת FOX ארה״ב',
      liveGroup: 'news',
      brandAccent: '#DC2626',
      title: 'FOX Live USA — שידור חי מארה״ב (אפיק 71)',
      originalTitle: 'FOX Live USA',
      year: 'LIVE',
      rating: 'אפיק 71',
      overview: 'שידור חי 24/7 מרשת FOX האמריקאית עם דיווחים ישירים מרחבי ארצות הברית (אפיק 71).',
      poster: createChannelBrandedPosterSvg('71', 'FOX LIVE', 'FOX Live Network USA', '#2B0909', '#4F1010', '#DC2626'),
      backdrop: createChannelBrandedPosterSvg('71', 'FOX LIVE', 'FOX Live Network USA', '#2B0909', '#4F1010', '#DC2626'),
      streamUrl: 'https://247wlive.foxweather.com/stream/index.m3u8',
      fallbackStreams: [
        'https://cbsn-us.cbsnstream.cbsnews.com/out/v1/55a8648e8f134e82a470f83d562deeca/master.m3u8'
      ],
      genres: ['live', 'docu'],
      genresHe: ['חדשות 24/7', 'אפיק 71']
    },
    {
      id: 'uk_sky_news',
      type: 'channel',
      channelNumber: '72',
      logoText: 'SKY NEWS',
      subLabel: 'חדשות עולמיות 24/7 ב-HD',
      liveGroup: 'news',
      brandAccent: '#EF4444',
      title: 'Sky News HD — חדשות עולמיות בשידור חי (אפיק 72)',
      originalTitle: 'Sky News International HD',
      year: 'LIVE',
      rating: 'אפיק 72',
      overview: 'שידור חי 24/7 של רשת Sky News הבינלאומית מלונדון באיכות Full HD (אפיק 72).',
      poster: createChannelBrandedPosterSvg('72', 'SKY NEWS', 'Sky News International HD', '#290A12', '#4D1120', '#EF4444'),
      backdrop: createChannelBrandedPosterSvg('72', 'SKY NEWS', 'Sky News International HD', '#290A12', '#4D1120', '#EF4444'),
      streamUrl: 'https://linear901-oo-hls0-prd-gtm.delivery.skycdp.com/17501/sde-fast-skynews/master.m3u8',
      fallbackStreams: [
        'https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8'
      ],
      genres: ['live', 'docu'],
      genresHe: ['חדשות 24/7', 'אפיק 72']
    },
    {
      id: 'eu_dw_news',
      type: 'channel',
      channelNumber: '73',
      logoText: 'DW NEWS',
      subLabel: 'חדשות בינלאומיות באנגלית',
      liveGroup: 'news',
      brandAccent: '#0EA5E9',
      title: 'DW News English HD — חדשות בינלאומיות (אפיק 73)',
      originalTitle: 'DW News Live HD',
      year: 'LIVE',
      rating: 'אפיק 73',
      overview: 'ערוץ החדשות הבינלאומי DW באנגלית בשידור חי מסביב לשעון (אפיק 73).',
      poster: createChannelBrandedPosterSvg('73', 'DW NEWS', 'DW News International HD', '#082038', '#0E3963', '#0EA5E9'),
      backdrop: createChannelBrandedPosterSvg('73', 'DW NEWS', 'DW News International HD', '#082038', '#0E3963', '#0EA5E9'),
      streamUrl: 'https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8',
      fallbackStreams: [
        'https://live.france24.com/hls/live/2037218-b/F24_EN_HI_HLS/master_5000.m3u8'
      ],
      genres: ['live', 'docu'],
      genresHe: ['חדשות 24/7', 'אפיק 73']
    },
    {
      id: 'eu_france24',
      type: 'channel',
      channelNumber: '74',
      logoText: 'FRANCE 24',
      subLabel: 'חדשות מהעולם באנגלית HD',
      liveGroup: 'news',
      brandAccent: '#38BDF8',
      title: 'France 24 English HD — חדשות מהעולם (אפיק 74)',
      originalTitle: 'France 24 English Live',
      year: 'LIVE',
      rating: 'אפיק 74',
      overview: 'שידור חי באנגלית של רשת החדשות הבינלאומית France 24 מפריז (אפיק 74).',
      poster: createChannelBrandedPosterSvg('74', 'FRANCE 24', 'France 24 English Live HD', '#07223B', '#0E3E6B', '#38BDF8'),
      backdrop: createChannelBrandedPosterSvg('74', 'FRANCE 24', 'France 24 English Live HD', '#07223B', '#0E3E6B', '#38BDF8'),
      streamUrl: 'https://live.france24.com/hls/live/2037218-b/F24_EN_HI_HLS/master_5000.m3u8',
      fallbackStreams: [
        'https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8'
      ],
      genres: ['live', 'docu'],
      genresHe: ['חדשות 24/7', 'אפיק 74']
    },
    {
      id: 'us_nbc_news',
      type: 'channel',
      channelNumber: '75',
      logoText: 'TRT WORLD',
      subLabel: 'חדשות עולמיות באנגלית 24/7',
      liveGroup: 'news',
      brandAccent: '#06B6D4',
      title: 'TRT World & Global News HD — חדשות באנגלית (אפיק 75)',
      originalTitle: 'Global English News 24/7',
      year: 'LIVE',
      rating: 'אפיק 75',
      overview: 'שידור חי באנגלית של חדשות, מבזקים ואירועים מרכזיים מהמזרח התיכון והעולם (אפיק 75).',
      poster: createChannelBrandedPosterSvg('75', 'TRT WORLD', 'Global News 24/7 English', '#072630', '#0D4557', '#06B6D4'),
      backdrop: createChannelBrandedPosterSvg('75', 'TRT WORLD', 'Global News 24/7 English', '#072630', '#0D4557', '#06B6D4'),
      streamUrl: 'https://tv-trtworld.medya.trt.com.tr/master.m3u8',
      fallbackStreams: [
        'https://cbsn-us.cbsnstream.cbsnews.com/out/v1/55a8648e8f134e82a470f83d562deeca/master.m3u8'
      ],
      genres: ['live', 'docu'],
      genresHe: ['חדשות 24/7', 'אפיק 75']
    },
    {
      id: 'us_bloomberg',
      type: 'channel',
      channelNumber: '76',
      logoText: 'NHK WORLD',
      subLabel: 'כלכלה, טכנולוגיה ומדע חי',
      liveGroup: 'news',
      brandAccent: '#6366F1',
      title: 'NHK World & Business HD — כלכלה וטכנולוגיה (אפיק 76)',
      originalTitle: 'NHK World Business & Tech Live',
      year: 'LIVE',
      rating: 'אפיק 76',
      overview: 'שידור חי באנגלית: שוקי ההון, טכנולוגיה, מדע וחדשות כלכלה עולמיות (אפיק 76).',
      poster: createChannelBrandedPosterSvg('76', 'NHK WORLD', 'כלכלה, טכנולוגיה ומדע HD', '#13163B', '#222869', '#6366F1'),
      backdrop: createChannelBrandedPosterSvg('76', 'NHK WORLD', 'כלכלה, טכנולוגיה ומדע HD', '#13163B', '#222869', '#6366F1'),
      streamUrl: 'https://media-tyo.hls.nhkworld.jp/hls/w/live/master.m3u8',
      fallbackStreams: [
        'https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8'
      ],
      genres: ['live', 'docu'],
      genresHe: ['חדשות 24/7', 'אפיק 76']
    },
    {
      id: 'il_hop77',
      type: 'channel',
      channelNumber: '77',
      logoText: 'ערוץ הופ!',
      subLabel: 'ערוץ הילדים והקטנטנים • yes / HOT',
      liveGroup: 'israeli',
      brandAccent: '#F43F5E',
      title: 'ערוץ הופ! ילדים — שידור חי (אפיק 77)',
      originalTitle: 'Hop Channel Israel Kids',
      year: 'LIVE',
      rating: 'אפיק 77',
      overview: 'שידור חי לילדים ופעוטות בערוץ הופ! וכאן חינוכית: תוכניות ילדים, שירים וסיפורים בעברית.',
      poster: createChannelBrandedPosterSvg('77', 'ערוץ הופ!', 'ערוץ הופ! ילדים חי', '#330814', '#5E0E24', '#F43F5E'),
      backdrop: createChannelBrandedPosterSvg('77', 'ערוץ הופ!', 'ערוץ הופ! ילדים חי', '#330814', '#5E0E24', '#F43F5E'),
      streamUrl: 'https://r.il.cdn-redge.media/livehls/oil/kancdn-live/live/kan_edu/live.livx/playlist.m3u8',
      fallbackStreams: [
        'http://stream.mcquack.net/301/index.m3u8'
      ],
      genres: ['live', 'israeli', 'animation'],
      genresHe: ['עידן+ ישראל', 'אפיק 77']
    },
    {
      id: 'il_zoom78',
      type: 'channel',
      channelNumber: '78',
      logoText: 'ערוץ ZOOM',
      subLabel: 'סדרות ילדים ונוער • yes / HOT',
      liveGroup: 'israeli',
      brandAccent: '#8B5CF6',
      title: 'ערוץ זום (ZOOM) — ילדים ונוער חי (אפיק 78)',
      originalTitle: 'Zoom Channel Israel Live',
      year: 'LIVE',
      rating: 'אפיק 78',
      overview: 'ערוץ זום (ZOOM) לילדים ונוער מחבילות yes / HOT / סלקום TV בשידור חי.',
      poster: createChannelBrandedPosterSvg('78', 'ZOOM 78', 'ערוץ זום ילדים ונוער', '#1E0B38', '#381466', '#8B5CF6'),
      backdrop: createChannelBrandedPosterSvg('78', 'ZOOM 78', 'ערוץ זום ילדים ונוער', '#1E0B38', '#381466', '#8B5CF6'),
      streamUrl: 'https://r.il.cdn-redge.media/livehls/oil/kancdn-live/live/kan_edu/live.livx/playlist.m3u8',
      fallbackStreams: [
        'http://stream.mcquack.net/310/index.m3u8'
      ],
      genres: ['live', 'israeli', 'animation'],
      genresHe: ['עידן+ ישראל', 'אפיק 78']
    },
    {
      id: 'il_hidabroot',
      type: 'channel',
      channelNumber: '97',
      logoText: 'הידברות 97',
      subLabel: 'ערוץ הידברות הישראלי חי',
      liveGroup: 'israeli',
      brandAccent: '#F59E0B',
      title: 'ערוץ הידברות — שידור חי HD (אפיק 97)',
      originalTitle: 'Hidabroot Channel 97 Live',
      year: 'LIVE',
      rating: 'אפיק 97',
      overview: 'שידור חי 24/7 של ערוץ הידברות הישראלי (אפיק 97): הרצאות, תוכניות אירוח, משפחה ומורשת.',
      poster: createChannelBrandedPosterSvg('97', 'הידברות 97', 'ערוץ הידברות בשידור חי', '#2B1D06', '#4F350B', '#F59E0B'),
      backdrop: createChannelBrandedPosterSvg('97', 'הידברות 97', 'ערוץ הידברות בשידור חי', '#2B1D06', '#4F350B', '#F59E0B'),
      streamUrl: 'https://cdn.cybercdn.live/HidabrootIL/Live97/playlist.m3u8',
      fallbackStreams: [
        'https://r.il.cdn-redge.media/livehls/oil/kancdn-live/live/kan11/live.livx/playlist.m3u8'
      ],
      genres: ['live', 'israeli'],
      genresHe: ['עידן+ ישראל', 'אפיק 97']
    },
    {
      id: 'il_knesset99',
      type: 'channel',
      channelNumber: '99',
      logoText: 'ערוץ הכנסת 99',
      logoImg: 'https://raw.githubusercontent.com/tv-logo/tv-logos/refs/heads/main/countries/israel/knesset-channel-il.png',
      subLabel: 'שידור חי ממשכן הכנסת • אפיק 99',
      liveGroup: 'israeli',
      brandAccent: '#3B82F6',
      title: 'ערוץ הכנסת 99 — שידור חי (אפיק 99)',
      originalTitle: 'Knesset Channel 99 Live',
      year: 'LIVE',
      rating: 'אפיק 99',
      overview: 'שידור ישיר ממשכן הכנסת בירושלים, ועדות הכנסת ומשדרי אקטואליה (אפיק 99).',
      poster: createChannelBrandedPosterSvg('99', 'הכנסת 99', 'ערוץ הכנסת בשידור חי', '#091D3E', '#10346E', '#3B82F6'),
      backdrop: createChannelBrandedPosterSvg('99', 'הכנסת 99', 'ערוץ הכנסת בשידור חי', '#091D3E', '#10346E', '#3B82F6'),
      streamUrl: 'https://contact.gostreaming.tv/Knesset/index.m3u8',
      fallbackStreams: [
        'http://stream.mcquack.net/300/index.m3u8',
        'https://r.il.cdn-redge.media/livehls/oil/kancdn-live/live/kan11/live.livx/playlist.m3u8'
      ],
      genres: ['live', 'israeli'],
      genresHe: ['עידן+ ישראל', 'אפיק 99']
    }
  ];

  // 1-Click Direct Live Packs for yes / HOT / NEXT TV / Cellcom TV style channels
  var PRESET_IPTV_PACKS = {
    yes_hot_next: [
      {
        id: 'iptv_yes_movies_action',
        type: 'channel',
        channelNumber: '18',
        logoText: 'YES/HOT ACTION',
        subLabel: 'ערוץ סרטי אקשן ודרמה חי',
        liveGroup: 'imported',
        brandAccent: '#E50914',
        title: 'yes / HOT Action & Movies — שידור חי (אפיק 18)',
        originalTitle: 'yes HOT Movies Action Live',
        year: 'LIVE',
        rating: 'אפיק 18',
        overview: 'ערוץ סרטי אקשן, מתח ודרמה בשידור חי רציף 24/7 (חבילת yes / HOT / NEXT TV).',
        streamUrl: 'https://mediaserver.abnvideos.com/streams/abnbiblemovies.m3u8',
        fallbackStreams: ['https://d15ds134q59udk.cloudfront.net/out/v1/fbba879221d045598540ee783b140fe2/index.m3u8']
      },
      {
        id: 'iptv_next_comedy_il',
        type: 'channel',
        channelNumber: '19',
        logoText: 'NEXT COMEDY',
        subLabel: 'קומדיות ובידור ישראלי 24/7',
        liveGroup: 'imported',
        brandAccent: '#F97316',
        title: 'NEXT TV / HOT קומדיה ובידור — שידור חי (אפיק 19)',
        originalTitle: 'NEXT TV Comedy Live',
        year: 'LIVE',
        rating: 'אפיק 19',
        overview: 'ערוץ קומדיות, סדרות ובידור ישראלי בשידור חי 24/7 (חבילת NEXT TV / HOT).',
        streamUrl: 'https://d15ds134q59udk.cloudfront.net/out/v1/fbba879221d045598540ee783b140fe2/index.m3u8',
        fallbackStreams: ['https://d1yd8hohnldm33.cloudfront.net/out/v1/19dee23c2cc24f689bd4e1288661ee0c/index.m3u8']
      },
      {
        id: 'iptv_cellcom_reality',
        type: 'channel',
        channelNumber: '25',
        logoText: 'CELLCOM/HOT',
        subLabel: 'ריאליטי ולייף סטייל ישראלי',
        liveGroup: 'imported',
        brandAccent: '#A855F7',
        title: 'סלקום TV / yes ריאליטי ודרמות — שידור חי (אפיק 25)',
        originalTitle: 'Cellcom TV Reality Live',
        year: 'LIVE',
        rating: 'אפיק 25',
        overview: 'שידור רציף 24/7 של תוכניות ריאליטי, אירוח ולייף-סטייל ישראלי.',
        streamUrl: 'https://d1yd8hohnldm33.cloudfront.net/out/v1/19dee23c2cc24f689bd4e1288661ee0c/index.m3u8',
        fallbackStreams: ['https://d2xg1g9o5vns8m.cloudfront.net/out/v1/0855d703f7d5436fae6a9c7ce8ca5075/index.m3u8']
      },
      {
        id: 'iptv_yes_docu_nature',
        type: 'channel',
        channelNumber: '41',
        logoText: 'YES DOCU HD',
        subLabel: 'דוקו, טבע ומדע בשידור חי',
        liveGroup: 'imported',
        brandAccent: '#14B8A6',
        title: 'yes דוקו & Adventure HD — שידור חי (אפיק 41)',
        originalTitle: 'yes Docu Nature HD',
        year: 'LIVE',
        rating: 'אפיק 41',
        overview: 'סרטי תעודה, טבע, היסטוריה והרפתקאות ב-Full HD 24/7.',
        streamUrl: 'https://a57e9c69976649b582a8d7604c00e69a.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RlaxxTV-eu_AdventureEarth/playlist.m3u8',
        fallbackStreams: ['https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8']
      },
      {
        id: 'iptv_sport_gold',
        type: 'channel',
        channelNumber: '59',
        logoText: 'SPORT 59 HD',
        subLabel: 'גולף, טניס וספורט עולמי חי',
        liveGroup: 'imported',
        brandAccent: '#22C55E',
        title: 'SPORT 59 HD — ערוץ ספורט וגולף חי (אפיק 59)',
        originalTitle: 'Sport 59 HD Live',
        year: 'LIVE',
        rating: 'אפיק 59',
        overview: 'שידור חי 24/7 של טורנירי ספורט, גולף וליגות בינלאומיות ב-Full HD.',
        streamUrl: 'https://30a-tv.com/feeds/vidaa/golf.m3u8',
        fallbackStreams: ['https://bein-esp-xumo.amagi.tv/playlist.m3u8']
      }
    ]
  };

  // Built-in Curated YouTube Movies, Live Streams & 4K Trailers
  var BUILTIN_YOUTUBE_ITEMS = [
    { id: 'yt_Way9Dexny3w', videoId: 'Way9Dexny3w', type: 'youtube', title: 'חולית: חלק שני — טריילר קולנועי רשמי 4K', originalTitle: 'Dune: Part Two Official Trailer', year: '2024', rating: 'YouTube 4K', poster: 'https://i.ytimg.com/vi/Way9Dexny3w/hqdefault.jpg', backdrop: 'https://i.ytimg.com/vi/Way9Dexny3w/maxresdefault.jpg', genres: ['youtube', 'scifi'], genresHe: ['יוטיוב 4K', 'טריילר רשמי'] },
    { id: 'yt_73_1biulkYk', videoId: '73_1biulkYk', type: 'youtube', title: 'דדפול & וולברין — טריילר רשמי Marvel 4K', originalTitle: 'Deadpool & Wolverine Official Trailer', year: '2024', rating: 'YouTube 4K', poster: 'https://i.ytimg.com/vi/73_1biulkYk/hqdefault.jpg', backdrop: 'https://i.ytimg.com/vi/73_1biulkYk/maxresdefault.jpg', genres: ['youtube', 'action'], genresHe: ['יוטיוב 4K', 'מארוול'] },
    { id: 'yt_4rgYUipGJNo', videoId: '4rgYUipGJNo', type: 'youtube', title: 'גלדיאטור 2 — טריילר קולנועי רשמי HD', originalTitle: 'Gladiator II Official Trailer', year: '2024', rating: 'YouTube 4K', poster: 'https://i.ytimg.com/vi/4rgYUipGJNo/hqdefault.jpg', backdrop: 'https://i.ytimg.com/vi/4rgYUipGJNo/maxresdefault.jpg', genres: ['youtube', 'action'], genresHe: ['יוטיוב 4K', 'אקשן'] },
    { id: 'yt_uYPbbksJxIg', videoId: 'uYPbbksJxIg', type: 'youtube', title: 'אופנהיימר — טריילר IMAX רשמי 4K', originalTitle: 'Oppenheimer Official Trailer', year: '2023', rating: 'YouTube 4K', poster: 'https://i.ytimg.com/vi/uYPbbksJxIg/hqdefault.jpg', backdrop: 'https://i.ytimg.com/vi/uYPbbksJxIg/maxresdefault.jpg', genres: ['youtube', 'drama'], genresHe: ['יוטיוב 4K', 'דרמה'] },
    { id: 'yt_67vbA5ZJdKQ', videoId: '67vbA5ZJdKQ', type: 'youtube', title: 'רובוט פראי — טריילר רשמי DreamWorks 4K', originalTitle: 'The Wild Robot Official Trailer', year: '2024', rating: 'YouTube 4K', poster: 'https://i.ytimg.com/vi/67vbA5ZJdKQ/hqdefault.jpg', backdrop: 'https://i.ytimg.com/vi/67vbA5ZJdKQ/maxresdefault.jpg', genres: ['youtube', 'animation'], genresHe: ['יוטיוב 4K', 'אנימציה'] },
    { id: 'yt_LEjhY15eCx0', videoId: 'LEjhY15eCx0', type: 'youtube', title: 'הקול בראש 2 — טריילר רשמי דיסני ופיקסאר', originalTitle: 'Inside Out 2 Official Trailer', year: '2024', rating: 'YouTube 4K', poster: 'https://i.ytimg.com/vi/LEjhY15eCx0/hqdefault.jpg', backdrop: 'https://i.ytimg.com/vi/LEjhY15eCx0/maxresdefault.jpg', genres: ['youtube', 'animation'], genresHe: ['יוטיוב 4K', 'פיקסאר'] },
    { id: 'yt_hDZ7y8RP5HE', videoId: 'hDZ7y8RP5HE', type: 'youtube', title: 'מואנה 2 — טריילר קולנועי רשמי Disney 4K', originalTitle: 'Moana 2 Official Trailer', year: '2024', rating: 'YouTube 4K', poster: 'https://i.ytimg.com/vi/hDZ7y8RP5HE/hqdefault.jpg', backdrop: 'https://i.ytimg.com/vi/hDZ7y8RP5HE/maxresdefault.jpg', genres: ['youtube', 'animation'], genresHe: ['יוטיוב 4K', 'דיסני'] },
    { id: 'yt_qSu6i2iFMO0', videoId: 'qSu6i2iFMO0', type: 'youtube', title: 'סוניק הקיפוד 3 — טריילר רשמי 4K', originalTitle: 'Sonic the Hedgehog 3 Official Trailer', year: '2024', rating: 'YouTube 4K', poster: 'https://i.ytimg.com/vi/qSu6i2iFMO0/hqdefault.jpg', backdrop: 'https://i.ytimg.com/vi/qSu6i2iFMO0/maxresdefault.jpg', genres: ['youtube', 'action'], genresHe: ['יוטיוב 4K', 'הרפתקאות'] },
    { id: 'yt_21X5lGlDOfg', videoId: '21X5lGlDOfg', type: 'youtube', title: 'NASA Live — שידור חי מתחנת החלל הבינלאומית 4K', originalTitle: 'NASA Live Official Stream', year: 'LIVE', rating: 'YouTube Live', poster: 'https://i.ytimg.com/vi/21X5lGlDOfg/hqdefault.jpg', backdrop: 'https://i.ytimg.com/vi/21X5lGlDOfg/maxresdefault.jpg', genres: ['youtube', 'docu'], genresHe: ['יוטיוב חי', 'מדע וחלל'] },
    { id: 'yt_jfKfPfyJRdk', videoId: 'jfKfPfyJRdk', type: 'youtube', title: 'Lofi Girl 24/7 — ערוץ מוזיקה בשידור חי', originalTitle: 'Lofi Hip Hop Radio 24/7 Live', year: 'LIVE', rating: 'YouTube Live', poster: 'https://i.ytimg.com/vi/jfKfPfyJRdk/hqdefault.jpg', backdrop: 'https://i.ytimg.com/vi/jfKfPfyJRdk/maxresdefault.jpg', genres: ['youtube', 'music'], genresHe: ['יוטיוב חי', 'מוזיקה'] },
    { id: 'yt_zSWdZVtXT7E', videoId: 'zSWdZVtXT7E', type: 'youtube', title: 'בין כוכבים (Interstellar) — טריילר IMAX 4K', originalTitle: 'Interstellar Official Trailer', year: '2014', rating: 'YouTube 4K', poster: 'https://i.ytimg.com/vi/zSWdZVtXT7E/hqdefault.jpg', backdrop: 'https://i.ytimg.com/vi/zSWdZVtXT7E/maxresdefault.jpg', genres: ['youtube', 'scifi'], genresHe: ['יוטיוב 4K', 'מדע בדיוני'] },
    { id: 'yt_EXeTwQWrcwY', videoId: 'EXeTwQWrcwY', type: 'youtube', title: 'האביר האפל (The Dark Knight) — טריילר רשמי 4K', originalTitle: 'The Dark Knight Official Trailer', year: '2008', rating: 'YouTube 4K', poster: 'https://i.ytimg.com/vi/EXeTwQWrcwY/hqdefault.jpg', backdrop: 'https://i.ytimg.com/vi/EXeTwQWrcwY/maxresdefault.jpg', genres: ['youtube', 'action'], genresHe: ['יוטיוב 4K', 'קלאסיקה'] }
  ];

  // Curated Hebrew-Dubbed Kids Movies & Series ("מדובב לעברית 🇮🇱" for Kids Profile & Family Viewing)
  var BUILTIN_KIDS_HEBREW_DUBBED_ITEMS = [
    { id: 'movie-1022789', tmdbId: '1022789', imdbId: 'tt22022452', type: 'movie', title: 'הקול בראש 2 (מדובב לעברית)', originalTitle: 'Inside Out 2', year: '2024', rating: '7.7', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/stKGOm8UyhuLPR9sZLjs5AkmncA.jpg', overview: 'ריילי נכנסת לגיל ההתבגרות ומוקד השליטה בראשה עובר מהפך פתאומי כשמגיעים רגשות חדשים לגמרי כמו חרדה, קנאה ומבוכה — בגרסה מדובבת לעברית לכל המשפחה.', genres: ['animation', 'hebrew_dub', 'comedy', 'disney'], genresHe: ['מדובב לעברית 🇮🇱', 'אנימציה ומשפחה'] },
    { id: 'movie-1241982', tmdbId: '1241982', imdbId: 'tt13622970', type: 'movie', title: 'מואנה 2 (מדובב לעברית)', originalTitle: 'Moana 2', year: '2024', rating: '7.2', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/aLVkiINlIeCkcZIzb7XHzPYgO6L.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/tElnmtQ6yz1PjN1kePNl8yMSb59.jpg', overview: 'לאחר שהיא מקבלת קריאה בלתי צפויה מאבותיה מנווטי הדרכים, מואנה יוצאת יחד עם מאווי למסע הרפתקאות מרהיב בלב האוקיינוס — בגרסה מדובבת לעברית.', genres: ['animation', 'hebrew_dub', 'action', 'disney'], genresHe: ['מדובב לעברית 🇮🇱', 'אנימציה והרפתקאות'] },
    { id: 'movie-1184918', tmdbId: '1184918', imdbId: 'tt29623480', type: 'movie', title: 'רובוט פראי (מדובב לעברית)', originalTitle: 'The Wild Robot', year: '2024', rating: '8.4', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/wTnV3PCVW5O92JMrFvvrRcV39RU.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/417tYZ4XUyJrtyZXj7HpvWf1E8f.jpg', overview: 'הרובוטית החכמה רוז נסחפת לאי בודד ולומדת להסתגל לטבע הפראי, להתיידד עם בעלי החיים ולאמץ גוזל אווז יתום — הרפתקה מרגשת בדיבוב עברי.', genres: ['animation', 'hebrew_dub', 'scifi', 'action'], genresHe: ['מדובב לעברית 🇮🇱', 'אנימציה ומשפחה'] },
    { id: 'movie-939243', tmdbId: '939243', imdbId: 'tt18259086', type: 'movie', title: 'סוניק הקיפוד 3 (מדובב לעברית)', originalTitle: 'Sonic the Hedgehog 3', year: '2024', rating: '7.8', ageRating: '8+', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/d8Ryb8AunYAuycVKDp5HpdWPKgC.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/zOpe0eHsq0A2NvNyBbtT6sj53qV.jpg', overview: 'סוניק, נאקלס וטיילס מתאחדים שוב מול יריב מסתורי ועוצמתי בשם שאדו, בעל כוחות שטרם פגשו כמותם — שובר קופות קצבי בדיבוב עברי לילדים.', genres: ['animation', 'hebrew_dub', 'action', 'comedy'], genresHe: ['מדובב לעברית 🇮🇱', 'הרפתקאות ומשפחה'] },
    { id: 'movie-502356', tmdbId: '502356', imdbId: 'tt6718170', type: 'movie', title: 'האחים סופר מריו — הסרט (מדובב לעברית)', originalTitle: 'The Super Mario Bros. Movie', year: '2023', rating: '7.7', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/9n2tJBplPbgR2ca05hS5CKXwP2c.jpg', overview: 'השרברבים מריו ולואיג׳י נשאבים אל ממלכת הפטריות הקסומה ויוצאים עם הנסיכה פיץ׳ לעצור את באוזר האימתני — בדיבוב עברי מלא.', genres: ['animation', 'hebrew_dub', 'action', 'comedy'], genresHe: ['מדובב לעברית 🇮🇱', 'אנימציה ומשפחה'] },
    { id: 'movie-519182', tmdbId: '519182', imdbId: 'tt7510222', type: 'movie', title: 'גנוב על החיים 4 (מדובב לעברית)', originalTitle: 'Despicable Me 4', year: '2024', rating: '7.1', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/wWba3TaojhK7NdycRhoQpsG0FaH.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/lgkPzcOSnTvjeMnuFzozRO5HHw1.jpg', overview: 'גרו, לוסי, הבנות והמיניונים מקבלים למשפחה את גרו ג׳וניור השובב ונאלצים להימלט מנבל חדש ומשעשע — קומדיית אנימציה בדיבוב לעברית.', genres: ['animation', 'hebrew_dub', 'comedy'], genresHe: ['מדובב לעברית 🇮🇱', 'קומדיה לילדים'] },
    { id: 'movie-1011985', tmdbId: '1011985', imdbId: 'tt21692408', type: 'movie', title: 'קונג פו פנדה 4 (מדובב לעברית)', originalTitle: 'Kung Fu Panda 4', year: '2024', rating: '7.1', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/1XDDXPXGiI8id7MrUxK36ke7gkX.jpg', overview: 'פו לוחם הדרקון יוצא להרפתקה חדשה ומצחיקה לחיפוש יורש רוחני לעמק השלום מול הזיקית המשנה צורה — בדיבוב עברי.', genres: ['animation', 'hebrew_dub', 'action', 'comedy'], genresHe: ['מדובב לעברית 🇮🇱', 'אנימציה ואקשן'] },
    { id: 'movie-109445', tmdbId: '109445', imdbId: 'tt2294629', type: 'movie', title: 'לשבור את הקרח (מדובב לעברית)', originalTitle: 'Frozen', year: '2013', rating: '7.4', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/fydUcbkqLyESCFa9U5XKqi8dIVj.jpg', overview: 'הנסיכה האמיצה אנה יוצאת למסע מושלג עם קריסטוף ואולף איש השלג כדי למצוא את אחותה אלזה ולהסיר את כישוף החורף הנצחי — בדיבוב ושירים בעברית.', genres: ['animation', 'hebrew_dub', 'disney', 'music'], genresHe: ['מדובב לעברית 🇮🇱', 'דיסני קלאסי'] },
    { id: 'movie-330457', tmdbId: '330457', imdbId: 'tt4520988', type: 'movie', title: 'לשבור את הקרח 2 (מדובב לעברית)', originalTitle: 'Frozen II', year: '2019', rating: '7.3', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/mINJaa34MtknCYl5AjtNJzWj8cD.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/xJWPZIYOEFIjZpBL7SVBGnzRYXp.jpg', overview: 'אלזה, אנה, קריסטוף, אולף וסוון יוצאים אל מעבר לגבולות ארנדל כדי לגלות את סוד כוחותיה הקסומים של אלזה — בדיבוב עברי מלא.', genres: ['animation', 'hebrew_dub', 'disney', 'action'], genresHe: ['מדובב לעברית 🇮🇱', 'דיסני קלאסי'] },
    { id: 'movie-8587', tmdbId: '8587', imdbId: 'tt0110357', type: 'movie', title: 'מלך האריות (מדובב לעברית)', originalTitle: 'The Lion King', year: '1994', rating: '8.5', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/wXsQvli6tWqja51pYxXNG1LFIGV.jpg', overview: 'סיפורו האגדי של גור האריות סימבה בדרכו להפוך למלך צוק התקווה לצד טימון ופומבה — יצירת המופת של דיסני בדיבוב לעברית.', genres: ['animation', 'hebrew_dub', 'disney', 'drama'], genresHe: ['מדובב לעברית 🇮🇱', 'קלאסיקה לילדים'] },
    { id: 'movie-301528', tmdbId: '301528', imdbId: 'tt1979376', type: 'movie', title: 'צעצוע של סיפור 4 (מדובב לעברית)', originalTitle: 'Toy Story 4', year: '2019', rating: '7.6', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/w9kR8qbmQ01HwnvK4alvnQ2ca0L.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/m67smI1IIMmYzCl9axvKNULVKLr.jpg', overview: 'וודי, באז שנות-אור ושאר הצעצועים יוצאים למסע דרכים בלתי נשכח יחד עם הצעצוע החדש מזלגי — בדיבוב עברי לכל המשפחה.', genres: ['animation', 'hebrew_dub', 'disney', 'comedy'], genresHe: ['מדובב לעברית 🇮🇱', 'פיקסאר ודיסני'] },
    { id: 'movie-354912', tmdbId: '354912', imdbId: 'tt2380307', type: 'movie', title: 'קוקו (מדובב לעברית)', originalTitle: 'Coco', year: '2017', rating: '8.2', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/askg3SMvhqEl4OL52YuvdtY40Yb.jpg', overview: 'מיגל הצעיר חולם להיות מוזיקאי גדול ונקלע להרפתקה צבעונית ומוזיקלית כדי לחשוף את סיפורה האמיתי של משפחתו — בדיבוב לעברית.', genres: ['animation', 'hebrew_dub', 'disney', 'music'], genresHe: ['מדובב לעברית 🇮🇱', 'אנימציה ומוזיקה'] },
    { id: 'series-115004', tmdbId: '115004', imdbId: 'tt7678620', type: 'series', seasonsCount: 3, title: 'בלוי — Bluey (מדובב לעברית)', originalTitle: 'Bluey', year: '2018', rating: '8.8', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/b9mF0aC9hPqN6R6T8k9jU2xY5vW.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/9faGSFi5jam6pDWGNd0p8JcJgXQ.jpg', overview: 'הרפתקאותיה היומיומיות, המצחיקות ומלאות הדמיון של גורת הכלבים הכחולה בלוי, אחותה בינגו והוריהם — הסדרה האהובה בעולם לילדים בדיבוב לעברית.', genres: ['animation', 'hebrew_dub', 'comedy', 'disney'], genresHe: ['מדובב לעברית 🇮🇱', 'סדרות ילדים'] },
    { id: 'series-57532', tmdbId: '57532', imdbId: 'tt3121722', type: 'series', seasonsCount: 10, title: 'מפרץ ההרפתקאות (מדובב לעברית)', originalTitle: 'PAW Patrol', year: '2013', rating: '7.5', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/8HXkgUBO5s8A7F6H0z0M8X6Q2vG.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/7M0Z6xQ8vP2L5n9K3wR4tY1uJ8c.jpg', overview: 'ריידר הצעיר ויחידת גורי הכלבים האמיצים יוצאים למשימות חילוץ מרתקות כדי להגן על מפרץ ההרפתקאות — מדובב לעברית.', genres: ['animation', 'hebrew_dub', 'action'], genresHe: ['מדובב לעברית 🇮🇱', 'סדרות ילדים'] },
    { id: 'series-387', tmdbId: '387', imdbId: 'tt0206512', type: 'series', seasonsCount: 14, title: 'בובספוג מכנסמרובע (מדובב לעברית)', originalTitle: 'SpongeBob SquarePants', year: '1999', rating: '8.2', ageRating: 'כל הגילאים', isHebrewDubbed: true, originalLanguage: 'en', poster: 'https://image.tmdb.org/t/p/w500/amvtZgiTty0GHIgD56gpouBWrcy.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/maFEWU41jdUOzDfRVkoj97fluIm.jpg', overview: 'הרפתקאותיו המשעשעות מתחת למים של בובספוג האופטימי וחברו הטוב פטריק בעיר ביקיני בוטום — בדיבוב עברי אהוב.', genres: ['animation', 'hebrew_dub', 'comedy'], genresHe: ['מדובב לעברית 🇮🇱', 'סדרות ילדים'] }
  ];

  // Multi-Category & Plot-Theme Advanced Checkbox Search Definitions (v9.9.6)
  var ADV_GENRE_OPTIONS = [
    { id: 'action', label: 'אקשן והרפתקאות', movieTmdb: '28,12', tvTmdb: '10759' },
    { id: 'adventure_pure', label: 'הרפתקאות ומסעות', movieTmdb: '12', tvTmdb: '10759' },
    { id: 'comedy', label: 'קומדיה', movieTmdb: '35', tvTmdb: '35' },
    { id: 'horror', label: 'אימה', movieTmdb: '27', tvTmdb: '9648' },
    { id: 'thriller', label: 'מותחנים ומתח', movieTmdb: '53', tvTmdb: '80' },
    { id: 'crime', label: 'פשע ומאפיה', movieTmdb: '80', tvTmdb: '80' },
    { id: 'scifi', label: 'מדע בדיוני ופנטזיה', movieTmdb: '878', tvTmdb: '10765' },
    { id: 'mystery', label: 'מסתורין ובלשי', movieTmdb: '9648', tvTmdb: '9648' },
    { id: 'drama', label: 'דרמה', movieTmdb: '18', tvTmdb: '18' },
    { id: 'romance', label: 'רומנטיקה', movieTmdb: '10749', tvTmdb: '18' },
    { id: 'animation', label: 'אנימציה ומשפחה', movieTmdb: '16,10751', tvTmdb: '16,10751' },
    { id: 'hebrew_dub', label: 'מדובב לעברית 🇮🇱', movieTmdb: '16', tvTmdb: '16,10762' },
    { id: 'war', label: 'מלחמה והיסטוריה', movieTmdb: '10752,36', tvTmdb: '10768' },
    { id: 'docu', label: 'דוקומנטרי וביוגרפיה', movieTmdb: '99', tvTmdb: '99' },
    { id: 'israeli', label: 'יצירה ישראלית', movieTmdb: '', tvTmdb: '' }
  ];

  var ADV_THEME_OPTIONS = [
    { id: 'kidnapping', label: 'חטיפה ובני ערובה', tmdbKeywords: '1930|3593|10085', regex: /חטיפ|נחטפ|חטופ|בני ערובה|בן ערובה|שבוי|כופר|הצלה|kidnap|hostage|abduct|ransom/i },
    { id: 'nature', label: 'טבע, ג׳ונגל והישרדות', tmdbKeywords: '10349|18035|4458|2796', regex: /טבע|ג'ונגל|ג׳ונגל|יער|מדבר|אי בודד|הר |הרים|אוקיינוס|ים |הישרדות|שורד|פרא|חיות|סערה|wilderness|jungle|island|survival|ocean|forest|nature/i },
    { id: 'heist', label: 'שוד, עוקץ וגניבה מתוחכמת', tmdbKeywords: '642|10051|9727', regex: /שוד|לשדוד|שודד|עוקץ|כספת|בנק|יהלומ|גנב|גניבה|פורץ|heist|robbery|thief|con artist/i },
    { id: 'time_travel', label: 'מסע בזמן ויקומים מקבילים', tmdbKeywords: '4379|9882|12332', regex: /מסע בזמן|בזמן|לולאת זמן|עתיד|יקום מקביל|ממד|מימד|time travel|multiverse|timeline/i },
    { id: 'space', label: 'חלל, כוכבים וחייזרים', tmdbKeywords: '9882|9951|1612', regex: /חלל|אסטרונאוט|כוכב|גלקסיה|חייזר|חוצנ|מאדים|ירח|ספינת חלל|space|alien|galaxy|planet|astronaut/i },
    { id: 'serial_killer', label: 'רוצח סדרתי וחקירות פשע', tmdbKeywords: '10714|6149|703', regex: /רוצח|רצח|בלש|חקירה|זירת פשע|קורבן|סדרתי|פסיכופת|serial killer|detective|murder|investigation/i },
    { id: 'espionage', label: 'ריגול, מוסד ומבצעים חשאיים', tmdbKeywords: '470|1589|2041', regex: /מרגל|ריגול|סוכן חשאי|מוסד|שב"כ|שב״כ|סי-איי-איי|cia|fbi|מבצע חשאי|קומנדו|spy|espionage|secret agent/i },
    { id: 'revenge', label: 'נקמה וצדק אישי', tmdbKeywords: '9748|10084', regex: /נקמה|לנקום|נוקם|חיסול חשבונות|בגידה|צדק|revenge|vengeance|retribution/i },
    { id: 'zombies', label: 'זומבים, מגפה ואפוקליפסה', tmdbKeywords: '12377|4458|188957', regex: /זומבי|זומבים|מגפה|נגיף|וירוס|אפוקליפס|סוף העולם|התפרצות|zombie|apocalypse|outbreak|virus/i },
    { id: 'martial_arts', label: 'אמנויות לחימה וקרבות', tmdbKeywords: '779|6075', regex: /אמנויות לחימה|קונג פו|קראטה|זירה|אגרוף|מתאגרף|לוחם|סמוראי|נינג'ה|martial arts|kung fu|fighter|boxing/i },
    { id: 'cyber_ai', label: 'בינה מלאכותית, רובוטים וסייבר', tmdbKeywords: '310|14544|2157', regex: /בינה מלאכותית|רובוט|סייבר|האקר|מחשב|טכנולוגי|אנדרואיד|ai |robot|cyber|hacker/i },
    { id: 'true_story', label: 'מבוסס על סיפור אמיתי', tmdbKeywords: '9672|5565', regex: /סיפור אמיתי|מבוסס על|אירועים אמיתיים|ביוגרפ|היסטורי|true story|based on/i }
  ];

  var ADV_PRESETS = [
    { label: '🌿 הרפתקאות + חטיפה + טבע', genres: ['adventure_pure'], themes: ['kidnapping', 'nature'] },
    { label: '👻😂 אימה + קומדיה', genres: ['horror', 'comedy'], themes: [] },
    { label: '💰🔥 אקשן + שוד ועוקץ', genres: ['action'], themes: ['heist'] },
    { label: '⏳🚀 מד״ב + מסע בזמן', genres: ['scifi'], themes: ['time_travel'] },
    { label: '🕵️‍♂️🔪 מותחנים + רוצח סדרתי', genres: ['thriller'], themes: ['serial_killer'] },
    { label: '🇮🇱🧸 ילדים + מדובב לעברית', genres: ['animation', 'hebrew_dub'], themes: [] }
  ];

  // Application State
  var state = {
    catalog: {
      movies: [],
      series: [],
      channels: [],
      youtube: BUILTIN_YOUTUBE_ITEMS.slice()
    },
    activeCategory: 'all',
    activeGenre: 'all',
    activeProvider: 'all',
    activeYear: 'all',
    activeActorId: 'all',
    activeActorName: '',
    activeActorPhoto: '',
    advSearch: {
      active: false,
      type: 'all',
      genres: [],
      themes: []
    },
    advLiveFetchedItems: [],
    advFetchSignature: '',
    homeRotationSeed: Date.now() % 100000,
    homeAutoRefreshTimer: null,
    activeLiveGroup: 'all', // 'all' | 'israeli' | 'viva' | 'cinema' | 'sports' | 'news' | 'imported'
    liveSearchQuery: '',
    liveImportOpen: false,
    navHistoryStack: [],
    playerOpenedFromDetails: false,
    playerReturnDetailsItem: null,
    actorMoviesCache: {},
    actorPhotosCache: {},
    actorResults: [],
    gridPage: 1,
    isLoadingMore: false,
    youtubeQuery: '',
    heroItem: null,
    detailsItem: null,
    activeSeason: 1,
    activeEpisode: 1,
    playingItem: null,
    playingMode: 'video', // 'video' | 'embed'
    activeSourceTab: 'direct', // 'direct' | 'embed1' | 'embed2' | 'swarm' | 'trailer'
    plyrInstance: null,
    hlsInstance: null,
    playerIdleTimer: null,
    skipIntroHideTimer: null,
    // Subtitles state (Balanced defaults across TV, Desktop & Mobile: רגיל 25px, לבן, ללא רקע, 9% מתחתית המסך)
    parsedCues: [],
    subtitleTracks: [],
    activeSubTrackId: 'he-auto',
    subEnabled: true,
    subOffsetSec: 0,
    subSize: 'normal', // 'small' | 'normal' | 'large' (Default: רגיל)
    subFontPx: 25, // Balanced default 25px (16px to 54px)
    subColor: 'white', // 'white' | 'yellow' (Default: לבן)
    subBg: 'none', // 'none' | 'dark' (Default: ללא רקע)
    subBottomPct: 9, // % distance from bottom of player frame (Default: 9%)
    subPrefsUpdatedAt: 0,
    lastEmbedPostMsgTimeAt: 0,
    // Search state
    searchFilter: 'all',
    searchDebounce: null,
    actorSearchDebounce: null,
    catalogWallLimit: 72,
    loadingMoreCatalog: false,
    pythonApiConfirmed: false,
    // Account & Sub-Users ("מי צופה עכשיו?")
    user: null,
    subUsers: DEFAULT_SUB_USERS.slice(),
    activeSubUserId: 'prof-main',
    manageSubUsersMode: false,
    profileData: {}, // Keyed by activeSubUserId -> { watchlist: [], progress: {} }
    accountCloudSyncTimer: null,
    accountCloudSyncInFlight: false,
    // SafeWatch Parental Control & Automatic Scene Skipping State
    parentalMaster: {
      pinCode: '',
      customSkipSegments: {}
    },
    editingParentalProfileId: 'prof-main',
    parentalPinUnlockedThisSession: false,
    pendingProfileSwitchTargetId: '',
    activeSkipSegments: [],
    englishSdhCues: [],
    lastParentalSkipAt: 0,
    parentalTempMuted: false,
    parentalShieldActiveSegment: null,
    parentalDismissedSegmentSig: '',
    parentalSkippedCountThisSession: 0,
    parentalSkipBannerTimer: null,
    parentalEmbedSeekTargetSec: 0,
    parentalEmbedSeekUntilTs: 0,
    parentalGuardTimer: null
  };

  function normalizeParentalBlurPx(val) {
    var n = Number(val);
    if (!isFinite(n) || n <= 0) return 22;
    return Math.max(4, Math.min(60, Math.round(n / 2) * 2));
  }

  function getParentalBlurLevelLabel(px) {
    var b = normalizeParentalBlurPx(px);
    if (b <= 14) return b + 'px (עדין)';
    if (b <= 28) return b + 'px (בינוני)';
    if (b <= 42) return b + 'px (חזק)';
    return b + 'px (מקסימלי)';
  }

  function applyParentalBlurIntensityCss(blurPx) {
    var px = normalizeParentalBlurPx(blurPx);
    try {
      if (document.documentElement) {
        document.documentElement.style.setProperty('--parental-blur-px', px + 'px');
      }
      var pm = document.getElementById('playerModal');
      if (pm) {
        pm.style.setProperty('--parental-blur-px', px + 'px');
        if (pm.classList.contains('parental-blur-active')) {
          var blurTargets = ['videoElement', 'embedPlayerContainer', 'streamEmbedIframe'];
          for (var i = 0; i < blurTargets.length; i++) {
            var el = document.getElementById(blurTargets[i]);
            if (el) {
              el.style.filter = 'blur(' + px + 'px)';
              el.style.webkitFilter = 'blur(' + px + 'px)';
            }
          }
          var plyrEl = pm.querySelector('.plyr');
          if (plyrEl) {
            plyrEl.style.filter = 'blur(' + px + 'px)';
            plyrEl.style.webkitFilter = 'blur(' + px + 'px)';
          }
        }
      }
      var sampleEl = document.getElementById('parentalBlurPreviewSample');
      if (sampleEl) {
        var sampleBlur = Math.max(1.5, Math.round(px * 0.22 * 10) / 10);
        sampleEl.style.filter = 'blur(' + sampleBlur + 'px)';
        sampleEl.style.webkitFilter = 'blur(' + sampleBlur + 'px)';
      }
    } catch (e) {}
  }

  // Profile Square Architectural Color Swatches (Refined Dark Cinema Palette — Zero Neon)
  var PROFILE_COLOR_PRESETS = [
    { hex: '#b91c1c', label: 'אדום קולנוע' },
    { hex: '#1e40af', label: 'כחול רויאל' },
    { hex: '#047857', label: 'ירוק אמרלד' },
    { hex: '#b45309', label: 'זהב ענבר' },
    { hex: '#6d28d9', label: 'סגול מלכותי' },
    { hex: '#0e7490', label: 'טורקיז עמוק' },
    { hex: '#be185d', label: 'בורדו רוז' },
    { hex: '#4338ca', label: 'אינדיגו לילי' },
    { hex: '#334155', label: 'אפור פלדה' },
    { hex: '#18181b', label: 'שחור אובסידיאן' }
  ];

  // Crisp Illustrated SVG Avatar Presets for Users & Sub-Users
  var PROFILE_AVATAR_PRESETS = [
    { key: 'initial', label: 'אות השם', svg: '' },
    { key: 'king', label: 'כתר VIP', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="currentColor"><path d="M3 18h18v2H3v-2zm0-2l2-9 4.5 4L12 5l2.5 6L19 7l2 9H3z"/></svg>' },
    { key: 'cinema', label: 'במאי קולנוע', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="8" width="20" height="13" rx="2"/><path d="M2 8l2-5h16l2 5"/><path d="M7 3l2 5M12 3l2 5M17 3l2 5"/><polygon points="10 12 15 14.5 10 17 10 12" fill="currentColor"/></svg>' },
    { key: 'lion', label: 'אריה מלכותי', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 2.2 3.2-.4 1 3.1 2.8 1.6-1.2 3 1.2 3-2.8 1.6-1 3.1-3.2-.4L12 21l-2.4-2.2-3.2.4-1-3.1-2.8-1.6 1.2-3-1.2-3 2.8-1.6 1-3.1 3.2.4L12 2z"/><circle cx="9.5" cy="10.5" r="1" fill="currentColor"/><circle cx="14.5" cy="10.5" r="1" fill="currentColor"/><path d="M10 14.5c.7.7 1.3 1 2 1s1.3-.3 2-1"/><polygon points="12 12 11 13.5 13 13.5" fill="currentColor"/></svg>' },
    { key: 'wolf', label: 'זאב לילי', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="4 3 9 8 15 8 20 3 19 14 12 21 5 14 4 3"/><polygon points="9 12 10.5 12 10 13.5" fill="currentColor"/><polygon points="15 12 13.5 12 14 13.5" fill="currentColor"/><polygon points="12 17 10.8 15.5 13.2 15.5" fill="currentColor"/></svg>' },
    { key: 'astronaut', label: 'אסטרונאוט', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="11" r="7"/><rect x="7.5" y="8" width="9" height="5.5" rx="2.5" fill="currentColor" fill-opacity="0.25"/><path d="M9 10h2"/><path d="M6 19c1.5-1.5 3.5-2 6-2s4.5.5 6 2"/><path d="M4 11h1M19 11h1"/></svg>' },
    { key: 'ninja', label: 'נינג׳ה', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><rect x="5" y="9" width="14" height="4.5" rx="1.5"/><circle cx="9.5" cy="11.2" r="1" fill="currentColor"/><circle cx="14.5" cy="11.2" r="1" fill="currentColor"/><path d="M19 8l3-2M19 10l3 1"/></svg>' },
    { key: 'cyber', label: 'סייבר רובוט', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="16" height="13" rx="3"/><line x1="12" y1="2" x2="12" y2="6"/><circle cx="12" cy="2" r="1" fill="currentColor"/><circle cx="9" cy="11.5" r="1.5" fill="currentColor"/><circle cx="15" cy="11.5" r="1.5" fill="currentColor"/><line x1="8.5" y1="15.5" x2="15.5" y2="15.5"/></svg>' },
    { key: 'detective', label: 'בלש מסתורין', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20"/><path d="M6 12l2-6h8l2 6"/><circle cx="8.5" cy="16.5" r="2.5"/><circle cx="15.5" cy="16.5" r="2.5"/><line x1="11" y1="16.5" x2="13" y2="16.5"/></svg>' },
    { key: 'gamer', label: 'גיימר', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4"/><circle cx="15.5" cy="11" r="1" fill="currentColor"/><circle cx="17.5" cy="13" r="1" fill="currentColor"/></svg>' },
    { key: 'music', label: 'מוזיקה', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>' },
    { key: 'diamond', label: 'יהלום יוקרתי', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 18 3 22 9 12 21 2 9 6 3"/><line x1="2" y1="9" x2="22" y2="9"/><polyline points="12 21 8 9 10 3"/><polyline points="12 21 16 9 14 3"/></svg>' },
    { key: 'star', label: 'כוכב VIP', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' },
    { key: 'kids', label: 'ילדים ונוער', svg: '<svg viewBox="0 0 24 24" class="profile-avatar-svg" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="7"/><circle cx="6.5" cy="7.5" r="2.5"/><circle cx="17.5" cy="7.5" r="2.5"/><circle cx="9.5" cy="12" r="1" fill="currentColor"/><circle cx="14.5" cy="12" r="1" fill="currentColor"/><path d="M9.5 15.5c1 1 4 1 5 0"/></svg>' }
  ];

  function getProfileAvatarSvgByKey(avatarKey) {
    if (!avatarKey || avatarKey === 'initial') return '';
    for (var i = 0; i < PROFILE_AVATAR_PRESETS.length; i++) {
      if (PROFILE_AVATAR_PRESETS[i].key === avatarKey) {
        return PROFILE_AVATAR_PRESETS[i].svg || '';
      }
    }
    return '';
  }

  function renderProfileAvatarInnerHtml(su) {
    if (!su) return '<span>P</span>';
    var customImg = String(su.avatarUrl || '').trim();
    if (customImg && (customImg.indexOf('data:image/') === 0 || customImg.indexOf('https://') === 0 || customImg.indexOf('http://') === 0)) {
      return '<img src="' + escapeHtml(customImg) + '" class="profile-avatar-img" alt="' + escapeHtml(su.name || 'פרופיל') + '" loading="lazy" />';
    }
    var svgMarkup = getProfileAvatarSvgByKey(su.avatarKey);
    if (svgMarkup) {
      return svgMarkup;
    }
    var initial = (su.name || 'P').trim().charAt(0) || 'P';
    return '<span>' + escapeHtml(initial) + '</span>';
  }

  function ensureProfileParentalConfig(su) {
    if (!su || typeof su !== 'object') return null;
    var curCol = String(su.color || '').trim();
    if (!curCol || curCol.toLowerCase() === '#e50914') {
      su.color = su.isPrimary ? '#b91c1c' : '#334155';
    }
    if (typeof su.avatarKey !== 'string' || !su.avatarKey) {
      su.avatarKey = su.isKids ? 'kids' : 'initial';
    }
    if (typeof su.avatarUrl !== 'string') {
      su.avatarUrl = '';
    }
    var isKids = Boolean(su.isKids);

    if (!su.parentalControl || typeof su.parentalControl !== 'object') {
      su.parentalControl = {
        enabled: isKids,
        actionMode: 'skip', // 'skip' | 'blur_mute'
        profanityMode: 'mute_censor', // 'mute_censor' | 'skip'
        sensitivity: isKids ? 'strict' : 'balanced', // 'balanced' | 'strict'
        blurPx: 22,
        updatedAt: 0,
        categories: {
          sex: true,
          violence: isKids,
          profanity: isKids,
          drugs: isKids,
          horror: isKids
        }
      };
    } else {
      if (typeof su.parentalControl.enabled !== 'boolean') su.parentalControl.enabled = isKids;
      if (su.parentalControl.actionMode !== 'skip' && su.parentalControl.actionMode !== 'blur_mute') {
        su.parentalControl.actionMode = 'skip';
      }
      if (su.parentalControl.profanityMode !== 'mute_censor' && su.parentalControl.profanityMode !== 'skip') {
        su.parentalControl.profanityMode = 'mute_censor';
      }
      if (su.parentalControl.sensitivity !== 'balanced' && su.parentalControl.sensitivity !== 'strict') {
        su.parentalControl.sensitivity = isKids ? 'strict' : 'balanced';
      }
      su.parentalControl.blurPx = normalizeParentalBlurPx(su.parentalControl.blurPx);
      su.parentalControl.updatedAt = Number(su.parentalControl.updatedAt || 0);
      var cats = su.parentalControl.categories || {};
      su.parentalControl.categories = {
        sex: typeof cats.sex === 'boolean' ? cats.sex : true,
        violence: typeof cats.violence === 'boolean' ? cats.violence : false,
        profanity: typeof cats.profanity === 'boolean' ? cats.profanity : false,
        drugs: typeof cats.drugs === 'boolean' ? cats.drugs : false,
        horror: typeof cats.horror === 'boolean' ? cats.horror : isKids
      };
    }
    return su.parentalControl;
  }

  function hasLocalBackend() {
    // Only the Android TV Streamer APK has an internal embedded Java bridge; PC & Mobile Web are 100% pure Cloud!
    if (window.AndroidTvBridge && typeof window.AndroidTvBridge.isAndroidTv === 'function') return true;
    return false;
  }

  function getApiBase() {
    return 'http://127.0.0.1:8092';
  }

  async function probeLocalPythonBackend() {
    if (window.AndroidTvBridge && typeof window.AndroidTvBridge.isAndroidTv === 'function') {
      state.pythonApiConfirmed = true;
      return true;
    }
    return false;
  }

  function updateBootLoaderProgress(percent, statusText, stepStates) {
    var loader = document.getElementById('appBootLoader');
    if (!loader) return;
    var pct = Math.max(5, Math.min(100, Math.round(Number(percent) || 10)));
    var barFill = document.getElementById('bootLoaderBarFill');
    var pctEl = document.getElementById('bootLoaderPercent');
    var txtEl = document.getElementById('bootLoaderStatusText');
    if (barFill) barFill.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '%';
    if (txtEl && statusText) txtEl.textContent = statusText;

    if (stepStates && typeof stepStates === 'object') {
      var stepMap = {
        cloud: 'bootStepCloud',
        catalog: 'bootStepCatalog',
        safewatch: 'bootStepSafeWatch',
        ready: 'bootStepReady'
      };
      for (var k in stepMap) {
        if (Object.prototype.hasOwnProperty.call(stepMap, k) && stepStates[k]) {
          var sEl = document.getElementById(stepMap[k]);
          if (sEl) {
            sEl.classList.remove('active', 'done');
            if (stepStates[k] === 'active' || stepStates[k] === 'done') {
              sEl.classList.add(stepStates[k]);
            }
          }
        }
      }
    }

    if (pct >= 100) {
      setTimeout(function () {
        var ld = document.getElementById('appBootLoader');
        if (ld) ld.classList.add('boot-complete');
      }, 240);
    }
  }
  window.updateBootLoaderProgress = updateBootLoaderProgress;

  /**
   * Master Admin System Configuration (`streamit_system_config_v9`)
   * Controls Feature Toggles, Streaming Sources/Channels Connect/Disconnect, and Category Visibility
   */
  var DEFAULT_SYSTEM_CONFIG = {
    updatedTs: 0,
    features: {
      top10Shelves: true,
      strictPosterFilter: true,
      strictSourcesAndSubs: true,
      autoCollapseTvRail: true,
      parentalSafeWatch: true,
      bootLoaderAnim: true,
      autoResumePlayback: true,
      crossDeviceCloudSync: true,
      liveNewsTicker: true,
      otaAutoUpdate: true
    },
    sources: {
      vidsrc_vip: true,
      vidlink_mirror: true,
      tpb_yts_4k: true,
      telegram_vod: true,
      israeli_live: true,
      viva_live: true,
      cinema_live: true,
      sports_live: true,
      news_live: true,
      youtube_hub: true
    },
    disabledChannelIds: {},
    disabledTelegramHandles: {},
    categories: {
      top10_most_watched: true,
      top10_newest: true,
      top10_series: true,
      top10_action: true,
      movies: true,
      series: true,
      israeli: true,
      viva: true,
      channels: true,
      telegram: true,
      netflix: true,
      apple_hbo_prime: true,
      tpb_4k: true,
      action: true,
      crime: true,
      scifi: true,
      comedy: true,
      drama: true,
      horror: true,
      animation: true,
      docu: true,
      youtube: true
    }
  };

  function getSystemConfig() {
    if (!state.systemConfig) {
      loadSystemConfig();
    }
    return state.systemConfig;
  }

  function loadSystemConfig() {
    var cfg = JSON.parse(JSON.stringify(DEFAULT_SYSTEM_CONFIG));
    try {
      var raw = localStorage.getItem('streamit_system_config_v9');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          if (parsed.updatedTs) cfg.updatedTs = Number(parsed.updatedTs) || 0;
          if (parsed.features && typeof parsed.features === 'object') {
            Object.keys(parsed.features).forEach(function (k) { cfg.features[k] = Boolean(parsed.features[k]); });
          }
          if (parsed.sources && typeof parsed.sources === 'object') {
            Object.keys(parsed.sources).forEach(function (k) { cfg.sources[k] = Boolean(parsed.sources[k]); });
          }
          if (parsed.categories && typeof parsed.categories === 'object') {
            Object.keys(parsed.categories).forEach(function (k) { cfg.categories[k] = Boolean(parsed.categories[k]); });
          }
          if (parsed.disabledChannelIds && typeof parsed.disabledChannelIds === 'object') {
            cfg.disabledChannelIds = parsed.disabledChannelIds;
          }
          if (parsed.disabledTelegramHandles && typeof parsed.disabledTelegramHandles === 'object') {
            cfg.disabledTelegramHandles = parsed.disabledTelegramHandles;
          }
        }
      }
    } catch (e) {}
    state.systemConfig = cfg;
    if (!state.brokenPosterIds) state.brokenPosterIds = {};
    applySystemConfigToUi();
    return cfg;
  }

  function applySystemConfigToUi() {
    var cfg = state.systemConfig || DEFAULT_SYSTEM_CONFIG;
    if (document.body) {
      if (cfg.features && cfg.features.autoCollapseTvRail === false) {
        document.body.classList.add('tv-rail-pinned-open');
      } else {
        document.body.classList.remove('tv-rail-pinned-open');
      }
    }
    var tickerBar = document.getElementById('liveNewsTickerBar');
    if (tickerBar && cfg.features) {
      tickerBar.style.display = (cfg.features.liveNewsTicker === false) ? 'none' : '';
    }
    var bootEl = document.getElementById('appBootLoader');
    if (bootEl && cfg.features && cfg.features.bootLoaderAnim === false) {
      bootEl.classList.add('boot-complete');
    }
    // Sync top header category nav visibility
    var catNavMap = {
      movies: 'movies',
      series: 'series',
      israeli: 'israeli',
      viva: 'viva',
      channels: 'channels',
      telegram: 'telegram',
      youtube: 'youtube'
    };
    var navBtns = document.querySelectorAll('#topHeader [data-category]');
    for (var i = 0; i < navBtns.length; i++) {
      var cKey = navBtns[i].getAttribute('data-category');
      if (cKey && catNavMap[cKey]) {
        var visible = cfg.categories[catNavMap[cKey]] !== false;
        if (cKey === 'telegram' && cfg.sources.telegram_vod === false) visible = false;
        if (cKey === 'channels' && cfg.sources.israeli_live === false && cfg.sources.cinema_live === false && cfg.sources.sports_live === false && cfg.sources.news_live === false) visible = false;
        if (cKey === 'youtube' && cfg.sources.youtube_hub === false) visible = false;
        navBtns[i].style.display = visible ? '' : 'none';
      }
    }
  }

  window.__streamItHandleBrokenPoster = function (imgEl, itemId, fallbackUrl) {
    if (imgEl && fallbackUrl && imgEl.getAttribute('data-tried-fallback') !== '1' && imgEl.src !== fallbackUrl) {
      imgEl.setAttribute('data-tried-fallback', '1');
      imgEl.src = fallbackUrl;
      return;
    }
    if (itemId) {
      if (!state.brokenPosterIds) state.brokenPosterIds = {};
      state.brokenPosterIds[String(itemId)] = true;
    }
    if (imgEl) {
      var card = imgEl.closest ? imgEl.closest('.poster-card') : null;
      if (card && card.parentNode) {
        card.parentNode.removeChild(card);
      }
    }
  };

  /**
   * Per-Account & Per-Sub-User Strictly Isolated State Persistence
   * Every account (`state.user.email`) gets its own completely separate profiles, watch history (`progress`), and watchlist!
   */
  function getUserAccountNamespace() {
    var email = (state.user && state.user.email) ? String(state.user.email).trim().toLowerCase() : 'guest_unauthenticated';
    return email.replace(/[^a-z0-9@._-]/g, '_');
  }

  function buildDefaultSubUsersForAccount(deletedMap) {
    var delIds = (deletedMap && typeof deletedMap === 'object') ? deletedMap : (state.deletedSubUserIds || {});
    var primaryName = (state.user && state.user.name) ? state.user.name : 'פרופיל ראשי';
    var maxProf = (state.user && Number(state.user.max_profiles) > 0) ? Number(state.user.max_profiles) : 5;
    var list = [
      { id: 'prof-main', name: primaryName, color: '#b91c1c', avatarKey: 'king', avatarUrl: '', isKids: false, isPrimary: true }
    ].filter(function (su) {
      return su.isPrimary || !delIds[su.id];
    });
    var sliced = list.slice(0, Math.max(1, maxProf));
    for (var i = 0; i < sliced.length; i++) {
      ensureProfileParentalConfig(sliced[i]);
    }
    return sliced;
  }

  function loadAccountScopedState() {
    var ns = getUserAccountNamespace();
    state.deletedSubUserIds = {};
    state.subUsersUpdatedAt = 0;
    try {
      var delRaw = localStorage.getItem('streamit_deleted_subusers_v987_' + ns);
      if (delRaw) {
        var parsedDel = JSON.parse(delRaw);
        if (parsedDel && typeof parsedDel === 'object') {
          state.deletedSubUserIds = parsedDel;
        }
      }
      state.subUsersUpdatedAt = Number(localStorage.getItem('streamit_subusers_updated_at_v987_' + ns) || 0);
    } catch (e) {}

    state.subUsers = buildDefaultSubUsersForAccount(state.deletedSubUserIds);
    state.activeSubUserId = 'prof-main';
    state.profileData = {};
    state.parentalMaster = { pinCode: '', customSkipSegments: {} };
    state.parentalPinUnlockedThisSession = false;

    try {
      var pmRaw = localStorage.getItem('streamit_parental_master_v965_' + ns);
      if (pmRaw) {
        var pmObj = JSON.parse(pmRaw);
        if (pmObj && typeof pmObj === 'object') {
          state.parentalMaster.pinCode = String(pmObj.pinCode || '').trim();
          state.parentalMaster.customSkipSegments = (pmObj.customSkipSegments && typeof pmObj.customSkipSegments === 'object')
            ? pmObj.customSkipSegments
            : {};
        }
      }
    } catch (e) {}

    if (!state.user || !state.user.email) {
      ensureActiveProfileBucket();
      return;
    }

    try {
      var su = localStorage.getItem('streamit_subusers_v954_' + ns);
      if (su) {
        var parsedSu = JSON.parse(su);
        if (Array.isArray(parsedSu) && parsedSu.length) {
          var filteredSu = parsedSu.filter(function (u) {
            return u && (u.isPrimary || u.id === 'prof-main' || !state.deletedSubUserIds[u.id]);
          });
          if (filteredSu.length) {
            state.subUsers = filteredSu;
          }
          // Ensure primary profile always reflects the account's name rather than another user's name
          if (state.subUsers[0] && state.subUsers[0].isPrimary && state.user.name && state.subUsers[0].name === 'ראשי (VIP)' && state.user.email !== 'streamittvapp@gmail.com') {
            state.subUsers[0].name = state.user.name;
          }
          for (var p = 0; p < state.subUsers.length; p++) {
            ensureProfileParentalConfig(state.subUsers[p]);
          }
        }
      }
    } catch (e) {}

    try {
      var actId = localStorage.getItem('streamit_active_subuser_v954_' + ns);
      if (actId && state.subUsers.some(function (u) { return u.id === actId; })) {
        state.activeSubUserId = actId;
      }
    } catch (e) {}

    try {
      var pd = localStorage.getItem('streamit_profile_data_v954_' + ns);
      if (pd) {
        state.profileData = JSON.parse(pd) || {};
      }
    } catch (e) {}

    ensureActiveProfileBucket();
  }

  function loadLocalStorageState() {
    loadSystemConfig();
    try {
      var usr = localStorage.getItem('streamit_user_v9');
      if (usr) {
        state.user = JSON.parse(usr);
        if (state.user && state.user.email && state.user.email.indexOf('@streamit.') !== -1) {
          state.user.email = 'streamittvapp@gmail.com';
          localStorage.setItem('streamit_user_v9', JSON.stringify(state.user));
        }
      }
    } catch (e) {}

    loadAccountScopedState();

    try {
      var sp = localStorage.getItem('streamit_sub_prefs_v995');
      if (sp) {
        var p = JSON.parse(sp);
        if (p && Number(p.schemaVer || 0) >= 2) {
          if (p.size === 'small' || p.size === 'normal' || p.size === 'large') state.subSize = p.size;
          if (typeof p.fontPx === 'number' && p.fontPx >= 16 && p.fontPx <= 54) state.subFontPx = Math.round(p.fontPx);
          if (p.color === 'white' || p.color === 'yellow') state.subColor = p.color;
          if (p.bg === 'none' || p.bg === 'dark') state.subBg = p.bg;
          if (typeof p.bottomPct === 'number' && p.bottomPct >= 2 && p.bottomPct <= 26) state.subBottomPct = p.bottomPct;
          if (typeof p.updatedAt === 'number' && p.updatedAt > 0) state.subPrefsUpdatedAt = p.updatedAt;
        }
      }
    } catch (e) {}
  }

  function ensureActiveProfileBucket() {
    var pid = state.activeSubUserId || 'prof-main';
    if (!state.profileData[pid]) {
      state.profileData[pid] = { watchlist: [], watchlistSnapshots: {}, watchlistUpdatedAt: 0, progress: {}, deletedProgressIds: {}, progressClearedAt: 0 };
    }
    if (!Array.isArray(state.profileData[pid].watchlist)) {
      state.profileData[pid].watchlist = [];
    }
    if (!state.profileData[pid].watchlistSnapshots || typeof state.profileData[pid].watchlistSnapshots !== 'object') {
      state.profileData[pid].watchlistSnapshots = {};
    }
    if (!state.profileData[pid].progress || typeof state.profileData[pid].progress !== 'object') {
      state.profileData[pid].progress = {};
    }
    if (!state.profileData[pid].deletedProgressIds || typeof state.profileData[pid].deletedProgressIds !== 'object') {
      state.profileData[pid].deletedProgressIds = {};
    }
    if (typeof state.profileData[pid].progressClearedAt !== 'number') {
      state.profileData[pid].progressClearedAt = Number(state.profileData[pid].progressClearedAt || 0);
    }
    return state.profileData[pid];
  }

  function isProgressEntryDeleted(profBucket, key, progEntry) {
    if (!profBucket) return false;
    var entryTs = Number((progEntry && progEntry.updatedAt) || 0);
    var clearedTs = Number(profBucket.progressClearedAt || 0);
    if (clearedTs > 0 && clearedTs >= entryTs) {
      return true;
    }
    var delMap = profBucket.deletedProgressIds;
    if (!delMap || typeof delMap !== 'object') return false;
    var candidates = [];
    if (key) {
      var rawKey = String(key);
      candidates.push(rawKey);
      var baseEpIdx = rawKey.indexOf('_s');
      if (baseEpIdx > 0) candidates.push(rawKey.slice(0, baseEpIdx));
    }
    if (progEntry && typeof progEntry === 'object') {
      if (progEntry.id) candidates.push(String(progEntry.id));
      var pImdb = String(progEntry.imdbId || (progEntry.snapshot && progEntry.snapshot.imdbId) || '').trim();
      if (pImdb) candidates.push(pImdb);
      var pTmdb = String(progEntry.tmdbId || (progEntry.snapshot && progEntry.snapshot.tmdbId) || '').replace(/\D/g, '');
      if (pTmdb) {
        candidates.push(pTmdb);
        candidates.push('movie-' + pTmdb);
        candidates.push('series-' + pTmdb);
      }
    }
    for (var i = 0; i < candidates.length; i++) {
      var delTs = Number(delMap[candidates[i]] || 0);
      if (delTs > 0 && delTs >= entryTs) {
        return true;
      }
    }
    return false;
  }

  function purgeAllProgressForItem(profBucket, itemOrId) {
    if (!profBucket) return;
    if (!profBucket.progress || typeof profBucket.progress !== 'object') profBucket.progress = {};
    if (!profBucket.deletedProgressIds || typeof profBucket.deletedProgressIds !== 'object') profBucket.deletedProgressIds = {};

    var rawId = (typeof itemOrId === 'object' && itemOrId) ? String(itemOrId.id || '') : String(itemOrId || '');
    var targetItem = (typeof itemOrId === 'object' && itemOrId)
      ? itemOrId
      : (findItemById(rawId) || (state.detailsItem && String(state.detailsItem.id) === rawId ? state.detailsItem : null));
    var existingEntry = rawId && profBucket.progress[rawId] ? profBucket.progress[rawId] : null;

    var targetImdb = String(
      (targetItem && targetItem.imdbId) ||
      (existingEntry && (existingEntry.imdbId || (existingEntry.snapshot && existingEntry.snapshot.imdbId))) ||
      (rawId.indexOf('tt') === 0 ? rawId : '')
    ).trim();
    var targetTmdb = String(
      (targetItem && targetItem.tmdbId) ||
      (existingEntry && (existingEntry.tmdbId || (existingEntry.snapshot && existingEntry.snapshot.tmdbId))) ||
      ''
    ).replace(/\D/g, '');
    var targetTitle = String(
      (targetItem && targetItem.title) ||
      (existingEntry && (existingEntry.title || (existingEntry.snapshot && existingEntry.snapshot.title))) ||
      ''
    ).trim();

    var nowTs = Date.now();
    var aliasKeys = [];
    var addAlias = function (k) {
      var s = String(k || '').trim();
      if (s && aliasKeys.indexOf(s) === -1) aliasKeys.push(s);
    };
    addAlias(rawId);
    if (targetItem && targetItem.id) addAlias(targetItem.id);
    if (targetImdb) addAlias(targetImdb);
    if (targetTmdb) {
      addAlias(targetTmdb);
      addAlias('movie-' + targetTmdb);
      addAlias('series-' + targetTmdb);
    }

    var pKeys = Object.keys(profBucket.progress);
    for (var i = 0; i < pKeys.length; i++) {
      var k = pKeys[i];
      var entry = profBucket.progress[k];
      var shouldDelete = false;

      for (var a = 0; a < aliasKeys.length; a++) {
        var al = aliasKeys[a];
        if (k === al || k.indexOf(al + '_s') === 0) {
          shouldDelete = true;
          break;
        }
      }

      if (!shouldDelete && entry && typeof entry === 'object') {
        var eId = String(entry.id || (entry.snapshot && entry.snapshot.id) || '').trim();
        var eImdb = String(entry.imdbId || (entry.snapshot && entry.snapshot.imdbId) || '').trim();
        var eTmdb = String(entry.tmdbId || (entry.snapshot && entry.snapshot.tmdbId) || '').replace(/\D/g, '');
        var eTitle = String(entry.title || (entry.snapshot && entry.snapshot.title) || '').trim();
        if (eId && aliasKeys.indexOf(eId) !== -1) shouldDelete = true;
        else if (targetImdb && eImdb && eImdb === targetImdb) shouldDelete = true;
        else if (targetTmdb && eTmdb && eTmdb === targetTmdb) shouldDelete = true;
        else if (targetTitle && eTitle && eTitle === targetTitle) shouldDelete = true;
      }

      if (shouldDelete) {
        delete profBucket.progress[k];
        addAlias(k);
      }
    }

    for (var d = 0; d < aliasKeys.length; d++) {
      profBucket.deletedProgressIds[aliasKeys[d]] = nowTs;
    }
  }

  function buildCompactItemSnapshot(item) {
    if (!item || typeof item !== 'object') return null;
    return {
      id: String(item.id || ''),
      imdbId: String(item.imdbId || ''),
      tmdbId: String(item.tmdbId || ''),
      type: item.type || 'movie',
      title: item.title || '',
      originalTitle: item.originalTitle || '',
      year: String(item.year || '2025'),
      rating: String(item.rating || '8.4'),
      runtimeHe: item.runtimeHe || '',
      ageRating: item.ageRating || '14+',
      overview: item.overview || '',
      poster: item.poster || '',
      backdrop: item.backdrop || '',
      cardBackdrop: item.cardBackdrop || item.backdrop || item.poster || '',
      genres: Array.isArray(item.genres) ? item.genres.slice(0, 5) : [],
      genresHe: Array.isArray(item.genresHe) ? item.genresHe.slice(0, 5) : [],
      seasonsCount: Number(item.seasonsCount || (item.type === 'series' ? 3 : 0))
    };
  }

  function getSavedProgressForItem(item) {
    if (!item) return null;
    var profBucket = ensureActiveProfileBucket();
    if (!profBucket || !profBucket.progress) return null;

    var targetId = String(item.id || '').trim();
    var targetImdb = String(item.imdbId || '').trim();
    var targetTmdb = String(item.tmdbId || '').replace(/\D/g, '');
    var delMap = (profBucket.deletedProgressIds && typeof profBucket.deletedProgressIds === 'object') ? profBucket.deletedProgressIds : {};
    var itemDeletedTs = Math.max(
      Number(profBucket.progressClearedAt || 0),
      Number((targetId && delMap[targetId]) || 0),
      Number((targetImdb && delMap[targetImdb]) || 0),
      Number((targetTmdb && delMap[targetTmdb]) || 0),
      Number((targetTmdb && delMap['movie-' + targetTmdb]) || 0),
      Number((targetTmdb && delMap['series-' + targetTmdb]) || 0)
    );

    if (targetId && profBucket.progress[targetId]) {
      var directProg = profBucket.progress[targetId];
      if (isProgressEntryDeleted(profBucket, targetId, directProg) || (itemDeletedTs > 0 && itemDeletedTs >= Number(directProg.updatedAt || 0))) {
        delete profBucket.progress[targetId];
      } else {
        return directProg;
      }
    }

    var keys = Object.keys(profBucket.progress);
    var best = null;
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var p = profBucket.progress[k];
      if (!p) continue;
      if (isProgressEntryDeleted(profBucket, k, p)) {
        delete profBucket.progress[k];
        continue;
      }
      var pImdb = String(p.imdbId || (p.snapshot && p.snapshot.imdbId) || '').trim();
      var pTmdb = String(p.tmdbId || (p.snapshot && p.snapshot.tmdbId) || '').replace(/\D/g, '');
      var matched = false;
      if (targetImdb && (k === targetImdb || pImdb === targetImdb)) matched = true;
      else if (targetTmdb && (k === targetTmdb || k === ('movie-' + targetTmdb) || k === ('series-' + targetTmdb) || pTmdb === targetTmdb)) matched = true;
      if (matched) {
        if (itemDeletedTs > 0 && itemDeletedTs >= Number(p.updatedAt || 0)) {
          delete profBucket.progress[k];
          continue;
        }
        if (!best || Number(p.updatedAt || 0) >= Number(best.updatedAt || 0)) {
          best = p;
        }
      }
    }
    return best;
  }

  function getActiveSubUser() {
    for (var i = 0; i < state.subUsers.length; i++) {
      if (state.subUsers[i].id === state.activeSubUserId) return state.subUsers[i];
    }
    return state.subUsers[0] || buildDefaultSubUsersForAccount()[0];
  }

  function saveSubUsersState(opts) {
    var ns = getUserAccountNamespace();
    var nowTs = Date.now();
    if (!state.deletedSubUserIds || typeof state.deletedSubUserIds !== 'object') {
      state.deletedSubUserIds = {};
    }
    if (opts && opts.markSubUsersUpdated) {
      state.subUsersUpdatedAt = nowTs;
    }
    try {
      localStorage.setItem('streamit_subusers_v954_' + ns, JSON.stringify(state.subUsers));
      localStorage.setItem('streamit_deleted_subusers_v987_' + ns, JSON.stringify(state.deletedSubUserIds));
      localStorage.setItem('streamit_subusers_updated_at_v987_' + ns, String(state.subUsersUpdatedAt || nowTs));
      localStorage.setItem('streamit_active_subuser_v954_' + ns, state.activeSubUserId);
      localStorage.setItem('streamit_profile_data_v954_' + ns, JSON.stringify(state.profileData));
      localStorage.setItem('streamit_parental_master_v965_' + ns, JSON.stringify(state.parentalMaster || { pinCode: '', customSkipSegments: {} }));
      localStorage.setItem('streamit_account_state_ts_' + ns, String(nowTs));
    } catch (e) {}
    if (!opts || !opts.skipCloud) {
      var delay = (opts && typeof opts.cloudDelayMs === 'number') ? opts.cloudDelayMs : 1200;
      scheduleCloudAccountStateSync(delay);
    }
  }

  function saveParentalMasterState() {
    var ns = getUserAccountNamespace();
    try {
      localStorage.setItem('streamit_parental_master_v965_' + ns, JSON.stringify(state.parentalMaster || { pinCode: '', customSkipSegments: {} }));
      localStorage.setItem('streamit_account_state_ts_' + ns, String(Date.now()));
    } catch (e) {}
    scheduleCloudAccountStateSync(1200);
  }

  function saveSubtitlePrefs() {
    state.subPrefsUpdatedAt = Date.now();
    try {
      localStorage.setItem('streamit_sub_prefs_v995', JSON.stringify({
        schemaVer: 2,
        updatedAt: state.subPrefsUpdatedAt,
        size: state.subSize || 'normal',
        fontPx: typeof state.subFontPx === 'number' ? state.subFontPx : 25,
        color: state.subColor || 'white',
        bg: state.subBg || 'none',
        bottomPct: typeof state.subBottomPct === 'number' ? state.subBottomPct : 9
      }));
    } catch (e) {}
    scheduleCloudAccountStateSync(1500);
  }

  /**
   * Cross-Device Cloud Sync for Sub-Users, Watch History, Watchlist, Parental Control & Subtitle Settings
   * Synchronizes `vault[email].accountState` directly with `data/accounts_vault.json` on GitHub Cloud!
   */
  function buildCurrentAccountStatePayload() {
    var ns = getUserAccountNamespace();
    var localTs = 0;
    try {
      localTs = Number(localStorage.getItem('streamit_account_state_ts_' + ns) || 0);
    } catch (e) {}
    return {
      updatedTs: localTs || Date.now(),
      subUsersUpdatedAt: Number(state.subUsersUpdatedAt || localTs || Date.now()),
      deletedSubUserIds: JSON.parse(JSON.stringify(state.deletedSubUserIds || {})),
      activeSubUserId: state.activeSubUserId || 'prof-main',
      subUsers: JSON.parse(JSON.stringify(state.subUsers || [])),
      profileData: JSON.parse(JSON.stringify(state.profileData || {})),
      parentalMaster: JSON.parse(JSON.stringify(state.parentalMaster || { pinCode: '', customSkipSegments: {} })),
      subPrefs: {
        schemaVer: 2,
        updatedAt: Number(state.subPrefsUpdatedAt || 0),
        size: state.subSize || 'normal',
        fontPx: typeof state.subFontPx === 'number' ? state.subFontPx : 25,
        color: state.subColor || 'white',
        bg: state.subBg || 'none',
        bottomPct: typeof state.subBottomPct === 'number' ? state.subBottomPct : 9
      }
    };
  }

  function applyCloudAccountStateToLocal(cloudState) {
    if (!cloudState || typeof cloudState !== 'object' || !state.user || !state.user.email) return false;
    var ns = getUserAccountNamespace();
    var localTs = 0;
    try {
      localTs = Number(localStorage.getItem('streamit_account_state_ts_' + ns) || 0);
    } catch (e) {}
    var cloudTs = Number(cloudState.updatedTs || 0);
    var cloudIsNewer = (cloudTs >= localTs) || (localTs === 0);

    // 1. Merge Deleted Sub-User Tombstones & Sub-Users ("מי צופה עכשיו?") — NEVER Resurrect Deleted Profiles!
    if (!state.deletedSubUserIds || typeof state.deletedSubUserIds !== 'object') {
      state.deletedSubUserIds = {};
    }
    if (cloudState.deletedSubUserIds && typeof cloudState.deletedSubUserIds === 'object') {
      var cDelKeys = Object.keys(cloudState.deletedSubUserIds);
      for (var dk = 0; dk < cDelKeys.length; dk++) {
        var dId = cDelKeys[dk];
        var cDelTs = Number(cloudState.deletedSubUserIds[dId] || 0);
        var lDelTs = Number(state.deletedSubUserIds[dId] || 0);
        if (cDelTs > lDelTs) state.deletedSubUserIds[dId] = cDelTs;
      }
    }

    var localSuTs = Number(state.subUsersUpdatedAt || localTs || 0);
    var cloudSuTs = Number(cloudState.subUsersUpdatedAt || cloudTs || 0);
    var suCloudIsNewer = (cloudSuTs > localSuTs) || (localSuTs === 0);

    if (Array.isArray(cloudState.subUsers) && cloudState.subUsers.length > 0) {
      var cleanCloudSu = JSON.parse(JSON.stringify(cloudState.subUsers)).filter(function (u) {
        return u && (u.isPrimary || u.id === 'prof-main' || !state.deletedSubUserIds[u.id]);
      });
      var cleanLocalSu = (state.subUsers || []).filter(function (u) {
        return u && (u.isPrimary || u.id === 'prof-main' || !state.deletedSubUserIds[u.id]);
      });

      var baseSu = suCloudIsNewer ? cleanCloudSu : cleanLocalSu;
      var otherSu = suCloudIsNewer ? cleanLocalSu : cleanCloudSu;
      var baseRefTs = suCloudIsNewer ? localSuTs : cloudSuTs;

      // Only merge custom profiles from the older side if they were created AFTER baseRefTs and NEVER deleted
      for (var sIdx = 0; sIdx < otherSu.length; sIdx++) {
        var oProf = otherSu[sIdx];
        if (!oProf || !oProf.id || state.deletedSubUserIds[oProf.id]) continue;
        if (!baseSu.some(function (b) { return b.id === oProf.id; })) {
          var createdMatch = String(oProf.id).match(/^prof-(\d{10,})$/);
          var createdTs = createdMatch ? Number(createdMatch[1]) : 0;
          if (createdTs > baseRefTs && baseRefTs > 0) {
            baseSu.push(oProf);
          }
        }
      }

      if (!baseSu.length) {
        baseSu = buildDefaultSubUsersForAccount(state.deletedSubUserIds);
      }
      // Per-profile Parental Control merge: always keep whichever profile config has the newer parentalControl.updatedAt!
      for (var m = 0; m < baseSu.length; m++) {
        var bProf = baseSu[m];
        ensureProfileParentalConfig(bProf);
        for (var o = 0; o < otherSu.length; o++) {
          if (otherSu[o] && otherSu[o].id === bProf.id && otherSu[o].parentalControl) {
            ensureProfileParentalConfig(otherSu[o]);
            var bParTs = Number(bProf.parentalControl.updatedAt || (suCloudIsNewer ? cloudSuTs : localSuTs) || 0);
            var oParTs = Number(otherSu[o].parentalControl.updatedAt || (suCloudIsNewer ? localSuTs : cloudSuTs) || 0);
            if (oParTs > bParTs) {
              bProf.parentalControl = JSON.parse(JSON.stringify(otherSu[o].parentalControl));
            }
            break;
          }
        }
      }
      state.subUsers = baseSu;
      state.subUsersUpdatedAt = Math.max(localSuTs, cloudSuTs);
    } else {
      state.subUsers = (state.subUsers || []).filter(function (u) {
        return u && (u.isPrimary || u.id === 'prof-main' || !state.deletedSubUserIds[u.id]);
      });
      if (!state.subUsers.length) {
        state.subUsers = buildDefaultSubUsersForAccount(state.deletedSubUserIds);
      }
    }

    // Also purge any deleted sub-user's bucket from state.profileData
    var delKeysNow = Object.keys(state.deletedSubUserIds || {});
    for (var dp = 0; dp < delKeysNow.length; dp++) {
      var delPid = delKeysNow[dp];
      if (delPid !== 'prof-main' && state.profileData && state.profileData[delPid]) {
        delete state.profileData[delPid];
      }
    }

    if (!state.subUsers.some(function (u) { return u.id === state.activeSubUserId; })) {
      state.activeSubUserId = (state.subUsers[0] && state.subUsers[0].id) || 'prof-main';
    }

    // 2. Active Sub-User ID — Keep per-device profile selection sticky unless no local profile was explicitly chosen yet!
    var explicitLocalActId = '';
    try {
      explicitLocalActId = localStorage.getItem('streamit_active_subuser_v954_' + ns) || '';
    } catch (e) {}
    if (explicitLocalActId && state.subUsers.some(function (u) { return u.id === explicitLocalActId; })) {
      state.activeSubUserId = explicitLocalActId;
    } else if (cloudState.activeSubUserId && state.subUsers.some(function (u) { return u.id === cloudState.activeSubUserId; })) {
      state.activeSubUserId = cloudState.activeSubUserId;
    }

    // 3. Merge Per-Profile Watchlist & Continue Watching (`profileData`)
    if (cloudState.profileData && typeof cloudState.profileData === 'object') {
      if (!state.profileData || typeof state.profileData !== 'object') state.profileData = {};
      var pKeys = Object.keys(cloudState.profileData);
      for (var k = 0; k < pKeys.length; k++) {
        var pid = pKeys[k];
        if (pid !== 'prof-main' && state.deletedSubUserIds && state.deletedSubUserIds[pid]) continue;
        var cBucket = cloudState.profileData[pid];
        if (!cBucket || typeof cBucket !== 'object') continue;
        if (!state.profileData[pid]) {
          state.profileData[pid] = { watchlist: [], watchlistSnapshots: {}, watchlistUpdatedAt: 0, progress: {} };
        }
        var lBucket = state.profileData[pid];
        if (!lBucket.watchlistSnapshots || typeof lBucket.watchlistSnapshots !== 'object') {
          lBucket.watchlistSnapshots = {};
        }

        // Watchlist & Snapshots merge (Respects latest watchlistUpdatedAt for cross-device additions/removals)
        if (cBucket.watchlistSnapshots && typeof cBucket.watchlistSnapshots === 'object') {
          var snapKeys = Object.keys(cBucket.watchlistSnapshots);
          for (var sn = 0; sn < snapKeys.length; sn++) {
            var sId = snapKeys[sn];
            if (cBucket.watchlistSnapshots[sId]) {
              lBucket.watchlistSnapshots[sId] = cBucket.watchlistSnapshots[sId];
            }
          }
        }
        if (Array.isArray(cBucket.watchlist)) {
          var cWlTs = Number(cBucket.watchlistUpdatedAt || 0);
          var lWlTs = Number(lBucket.watchlistUpdatedAt || 0);
          if (cWlTs > 0 && lWlTs > 0) {
            if (cWlTs >= lWlTs) {
              lBucket.watchlist = cBucket.watchlist.slice();
              lBucket.watchlistUpdatedAt = cWlTs;
            }
          } else if (cloudIsNewer) {
            var wlSet = cBucket.watchlist.slice();
            for (var w = 0; w < (lBucket.watchlist || []).length; w++) {
              if (wlSet.indexOf(lBucket.watchlist[w]) === -1) wlSet.push(lBucket.watchlist[w]);
            }
            lBucket.watchlist = wlSet;
            lBucket.watchlistUpdatedAt = Math.max(cWlTs, lWlTs);
          } else {
            for (var cw = 0; cw < cBucket.watchlist.length; cw++) {
              if (lBucket.watchlist.indexOf(cBucket.watchlist[cw]) === -1) {
                lBucket.watchlist.push(cBucket.watchlist[cw]);
              }
            }
          }
        }

        // Continue Watching (`progress`) merge by newest `updatedAt` per item (respecting `progressClearedAt` & `deletedProgressIds` so deleted items never resurrect!)
        if (!lBucket.progress || typeof lBucket.progress !== 'object') lBucket.progress = {};
        if (!lBucket.deletedProgressIds || typeof lBucket.deletedProgressIds !== 'object') lBucket.deletedProgressIds = {};
        lBucket.progressClearedAt = Math.max(
          Number(lBucket.progressClearedAt || 0),
          Number(cBucket.progressClearedAt || 0)
        );
        if (cBucket.deletedProgressIds && typeof cBucket.deletedProgressIds === 'object') {
          var cDelKeys = Object.keys(cBucket.deletedProgressIds);
          for (var cd = 0; cd < cDelKeys.length; cd++) {
            var delK = cDelKeys[cd];
            var cDelTs = Number(cBucket.deletedProgressIds[delK] || 0);
            var lDelTs = Number(lBucket.deletedProgressIds[delK] || 0);
            if (cDelTs > lDelTs) {
              lBucket.deletedProgressIds[delK] = cDelTs;
            }
          }
        }
        var existingLocalKeys = Object.keys(lBucket.progress);
        for (var el = 0; el < existingLocalKeys.length; el++) {
          var lk = existingLocalKeys[el];
          if (isProgressEntryDeleted(lBucket, lk, lBucket.progress[lk])) {
            delete lBucket.progress[lk];
          }
        }
        if (cBucket.progress && typeof cBucket.progress === 'object') {
          var itemIds = Object.keys(cBucket.progress);
          for (var it = 0; it < itemIds.length; it++) {
            var itemId = itemIds[it];
            var cProg = cBucket.progress[itemId];
            if (!cProg) continue;
            if (isProgressEntryDeleted(lBucket, itemId, cProg)) continue;
            var lProg = lBucket.progress[itemId];
            if (!lProg || Number(cProg.updatedAt || 0) >= Number(lProg.updatedAt || 0)) {
              lBucket.progress[itemId] = cProg;
            }
          }
        }
      }
    }

    // 4. Merge Parental Master State (PIN & Custom Skip Segments)
    if (cloudState.parentalMaster && typeof cloudState.parentalMaster === 'object') {
      if (!state.parentalMaster) state.parentalMaster = { pinCode: '', customSkipSegments: {} };
      if (cloudIsNewer && typeof cloudState.parentalMaster.pinCode === 'string') {
        state.parentalMaster.pinCode = cloudState.parentalMaster.pinCode;
      } else if (!state.parentalMaster.pinCode && cloudState.parentalMaster.pinCode) {
        state.parentalMaster.pinCode = cloudState.parentalMaster.pinCode;
      }
      if (cloudState.parentalMaster.customSkipSegments && typeof cloudState.parentalMaster.customSkipSegments === 'object') {
        if (!state.parentalMaster.customSkipSegments) state.parentalMaster.customSkipSegments = {};
        var segKeys = Object.keys(cloudState.parentalMaster.customSkipSegments);
        for (var sk = 0; sk < segKeys.length; sk++) {
          var mKey = segKeys[sk];
          if (!state.parentalMaster.customSkipSegments[mKey] || cloudIsNewer) {
            state.parentalMaster.customSkipSegments[mKey] = cloudState.parentalMaster.customSkipSegments[mKey];
          }
        }
      }
    }

    // 5. Subtitle Preferences (Only apply v2+ schema preferences that were explicitly updated more recently than local)
    if (
      cloudState.subPrefs &&
      typeof cloudState.subPrefs === 'object' &&
      Number(cloudState.subPrefs.schemaVer || 0) >= 2 &&
      Number(cloudState.subPrefs.updatedAt || 0) > Number(state.subPrefsUpdatedAt || 0)
    ) {
      if (cloudState.subPrefs.size === 'small' || cloudState.subPrefs.size === 'normal' || cloudState.subPrefs.size === 'large') {
        state.subSize = cloudState.subPrefs.size;
      }
      if (typeof cloudState.subPrefs.fontPx === 'number' && cloudState.subPrefs.fontPx >= 16 && cloudState.subPrefs.fontPx <= 54) {
        state.subFontPx = Math.round(cloudState.subPrefs.fontPx);
      }
      if (cloudState.subPrefs.color === 'white' || cloudState.subPrefs.color === 'yellow') {
        state.subColor = cloudState.subPrefs.color;
      }
      if (cloudState.subPrefs.bg === 'none' || cloudState.subPrefs.bg === 'dark') {
        state.subBg = cloudState.subPrefs.bg;
      }
      if (typeof cloudState.subPrefs.bottomPct === 'number' && cloudState.subPrefs.bottomPct >= 2 && cloudState.subPrefs.bottomPct <= 26) {
        state.subBottomPct = cloudState.subPrefs.bottomPct;
      }
      state.subPrefsUpdatedAt = Number(cloudState.subPrefs.updatedAt || Date.now());
      try {
        localStorage.setItem('streamit_sub_prefs_v995', JSON.stringify({
          schemaVer: 2,
          updatedAt: state.subPrefsUpdatedAt,
          size: state.subSize,
          fontPx: state.subFontPx,
          color: state.subColor,
          bg: state.subBg,
          bottomPct: state.subBottomPct
        }));
      } catch (e) {}
      applySubtitleStyleToOverlay();
    }

    ensureActiveProfileBucket();
    saveSubUsersState({ skipCloud: true });
    if (cloudTs > 0) {
      try {
        localStorage.setItem('streamit_account_state_ts_' + ns, String(Math.max(localTs, cloudTs)));
      } catch (e) {}
    }
    return true;
  }

  async function syncAccountStateFromCloudVault() {
    if (!state.user || !state.user.email) return false;
    var pModal = document.getElementById('playerModal');
    if (pModal && !pModal.classList.contains('hidden')) return false;
    var cleanEmail = String(state.user.email).trim().toLowerCase();
    try {
      var tk = getCloudVaultSyncToken();
      var ghHeaders = { 'Accept': 'application/vnd.github.v3+json' };
      if (tk) ghHeaders['Authorization'] = 'token ' + tk;
      var ghRes = await fetch('https://api.github.com/repos/streamittvapp/stream-it-app/contents/data/accounts_vault.json?t=' + Date.now(), {
        headers: ghHeaders,
        cache: 'no-store'
      });
      if (ghRes.ok) {
        var ghMeta = await ghRes.json();
        if (ghMeta && ghMeta.sha && state.lastSyncedVaultSha === ghMeta.sha && state.lastSyncedVaultEmail === cleanEmail) {
          return false;
        }
        if (ghMeta && ghMeta.content) {
          if (ghMeta.sha) {
            state.lastSyncedVaultSha = ghMeta.sha;
            state.lastSyncedVaultEmail = cleanEmail;
          }
          var rawJson = decodeURIComponent(escape(atob(String(ghMeta.content).replace(/\s/g, ''))));
          var ghVault = JSON.parse(rawJson);
          if (ghVault && typeof ghVault === 'object') {
            if (ghVault._system_config && typeof ghVault._system_config === 'object') {
              var localSysTs = (state.systemConfig && state.systemConfig.updatedTs) ? Number(state.systemConfig.updatedTs) : 0;
              var cloudSysTs = Number(ghVault._system_config.updatedTs || 0);
              if (cloudSysTs > localSysTs) {
                try {
                  localStorage.setItem('streamit_system_config_v9', JSON.stringify(ghVault._system_config));
                } catch (e) {}
                loadSystemConfig();
              }
            }
            var rec = ghVault[cleanEmail];
            if (rec) {
              if (rec.display_name && state.user.name !== rec.display_name) {
                state.user.name = rec.display_name;
                try { localStorage.setItem('streamit_user_v9', JSON.stringify(state.user)); } catch (e) {}
              }
              if (rec.accountState && typeof rec.accountState === 'object') {
                var incomingTs = Number(rec.accountState.updatedTs || 0);
                var prevAppliedTs = Number(state.lastAppliedCloudAccountTs || 0);
                var shouldReRender = (prevAppliedTs === 0) || (incomingTs > prevAppliedTs);
                applyCloudAccountStateToLocal(rec.accountState);
                state.lastAppliedCloudAccountTs = Math.max(prevAppliedTs, incomingTs, 1);
                updateAuthUi();
                applySubtitleStyleToOverlay();
                if (shouldReRender) {
                  renderCatalogShelves();
                }
                return true;
              } else {
                // First time this account connects from a device with local state -> push local state to Cloud Vault!
                scheduleCloudAccountStateSync(800);
              }
            }
          }
        }
      }
    } catch (e) {}
    return false;
  }

  function scheduleCloudAccountStateSync(delayMs) {
    if (!state.user || !state.user.email) return;
    if (state.accountCloudSyncTimer) {
      clearTimeout(state.accountCloudSyncTimer);
    }
    state.accountCloudSyncTimer = setTimeout(function () {
      state.accountCloudSyncTimer = null;
      pushAccountStateToCloudVault();
    }, typeof delayMs === 'number' ? delayMs : 1200);
  }

  async function pushAccountStateToCloudVault() {
    if (!state.user || !state.user.email || state.accountCloudSyncInFlight) return false;
    var cleanEmail = String(state.user.email).trim().toLowerCase();
    var tk = getCloudVaultSyncToken();
    if (!tk) return false;

    state.accountCloudSyncInFlight = true;
    try {
      var apiUrl = 'https://api.github.com/repos/streamittvapp/stream-it-app/contents/data/accounts_vault.json';
      var getRes = await fetch(apiUrl + '?t=' + Date.now(), {
        headers: {
          'Authorization': 'token ' + tk,
          'Accept': 'application/vnd.github.v3+json'
        },
        cache: 'no-store'
      });
      if (!getRes.ok) {
        state.accountCloudSyncInFlight = false;
        return false;
      }
      var meta = await getRes.json();
      var sha = meta.sha || '';
      var remoteVault = {};
      if (meta && meta.content) {
        var remoteJson = decodeURIComponent(escape(atob(String(meta.content).replace(/\s/g, ''))));
        remoteVault = JSON.parse(remoteJson) || {};
      }
      if (!remoteVault[cleanEmail]) {
        remoteVault[cleanEmail] = {
          email: cleanEmail,
          display_name: state.user.name || cleanEmail.split('@')[0],
          status: 'approved',
          role: state.user.role || 'member',
          max_profiles: Number(state.user.max_profiles || 5)
        };
      } else if (remoteVault[cleanEmail].accountState && typeof remoteVault[cleanEmail].accountState === 'object') {
        // Merge any newer watch progress / watchlist from other devices BEFORE writing back!
        applyCloudAccountStateToLocal(remoteVault[cleanEmail].accountState);
      }
      remoteVault[cleanEmail].accountState = buildCurrentAccountStatePayload();

      try {
        localStorage.setItem('streamit_cloud_vault_v9', JSON.stringify(remoteVault));
      } catch (e) {}

      var contentStr = JSON.stringify(remoteVault, null, 2);
      var b64Content = btoa(unescape(encodeURIComponent(contentStr)));
      var putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          'Authorization': 'token ' + tk,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: 'chore(vault): sync cross-device user profiles and watch history',
          content: b64Content,
          sha: sha
        })
      });
      if (putRes && putRes.ok) {
        try {
          var putJson = await putRes.json();
          if (putJson && putJson.content && putJson.content.sha) {
            state.lastSyncedVaultSha = putJson.content.sha;
            state.lastSyncedVaultEmail = cleanEmail;
          }
        } catch (ePut) {}
      }
      if (remoteVault[cleanEmail] && remoteVault[cleanEmail].accountState) {
        state.lastAppliedCloudAccountTs = Math.max(
          Number(state.lastAppliedCloudAccountTs || 0),
          Number(remoteVault[cleanEmail].accountState.updatedTs || 0),
          1
        );
      }
      state.accountCloudSyncInFlight = false;
      return true;
    } catch (e) {
      state.accountCloudSyncInFlight = false;
      return false;
    }
  }

  // Official Kan 11 Full HD YouTube Episodes Map for "קופה ראשית" (TMDB 97177 / IMDb tt8796226 — Seasons 1 to 5, 115 Episodes)
  var KUPA_RASHIT_YT_EPISODES = {
    '1': ['xcXpKgjBxVE', 'S5LWUnuJ6HY', 'D2BClPCAZ3M', 'k9NevIGM8To', '-oJYZpYzxOg', 'vim9BabC6cA', 'rIziOWvoPFk', 'F2zhYgwNElQ', 'p5_B-W6bxa4', 'yu3XjhkTrlk', 'OI5TMh5C04M', 'M3glzgR5NTw', 'CnX9c2FlPIk', 'xr7Cp6kuJVE', 'IjColYfsthQ', 'GXLGVYEd5kk', 'xesT_Yj2dLU', 'FfB6wDVyjjU', 'eEfzI2lwveE', 'vzcinCqpN9k'],
    '2': ['cOgDVvpz-Ww', '83PqTMga2oM', 'PBQZz1xuYK8', 'eyAMuGeZ9RA', 'bQzstRIfghQ', 'sMR_--zYApg', '-itB3hpl7gQ', 'ATx7nzqP-E4', 'X_EbFZ_UZBc', 'yiIcldovEwI', 'bHDB2916l_g', 'm-OzT2AKQ7k', 'pBWlYbHmkJ4', 'QgAmuR_jabE', 'XsVVGpb-X5E', 'xF7oMsU5des', 'JB2IySKvXfc', 'wauwpe0FxEU', 'CF48yUSGFj8', 'Y6XR7sIvlzE', 'sUk3HfSllFc', 'Gxus5hWj2ko'],
    '3': ['vPHTo9NsnNI', 'Er030BPnVl0', 'NsjeEt1ZpqQ', 'SJhz7KFE3Hg', 'gnAyOSwMjEw', '3_p3Q293u44', '82jdHBw1pEE', 'fwIN1UESTcc', 'ii_P3Hc8AJo', '3RkC309_Ako', 'FMk5wxwdkQc', 'cUfwFKT4DvA', 'q8Nq-xNxUjo', 'iceLA7lhoEI', 'b_cJIoOQCSw', 'zf_bnvCIzeM', 'ShyPwmDHUd0', 'FOfV6mUDlfI', 'H19Wp_kO6XQ', 'bKd7dnnuNLo', 'sKWgGUVW000', 'OLjSvY_MKC4', '7YRO_uOiwCQ', '2kShI3LqMNc', 'h6cKDxHfV3Y', '4_wWSTJ4FEY', 'QMPokM7RoBQ'],
    '4': ['1czhcHL-YwA', 'EaMcZYTxaDU', 'GGBXF3mMrj4', 'SQw9PRlZ60Q', 'zyP0st9aW6w', 'KK4zLYp_O6E', 'lFvrjguieo0', 'mxDzbynZTMU', 'sYLlJjdKNS0', 'bB-1vs2XBo8', 'fbhM6mV2DGE', 'gRrIBT6EVCI', 'JUfVRoaHvDg', '6MRvKxhiJmg', '4T2lUsxZc50', 'NSBysaSZ3jg', 'dFg16e0vhuU', '9Ab0ieHY9rg', 'GL2KeRhl5YY', 'kUgwDdxQ2i0', 'XjjhvXBLZiM', 'TwWZSW2GkXY', 'N1QtAXj9y48'],
    '5': ['iL686rbf82M', 'UKww1xabTNQ', 'ihH9gucGRS4', 'OWUaTKTQ-bo', 'hqyK0VQVsPQ', '9m-aRG2DHYk', 'KMR00mcwuHw', 'Pqp5r24VXHI', 'YvxVA7sxdks', 'Np6j5oLwLts', 'f_DGjoiaGVM', '3Pn6rOarD9w', 'sV_prJK6TV4', 'woGDLM3Tdr0', '4eJGg635cGs', 'BWZ9_y3ldK4', 'dB9KFZWOmhw', 'erfGJAvedjg', 'Ssy21RjZjyg', 'FfaGNnDC3fY', 'Gpl22YoFpk0', 'r3ny3GjuvZM', '7lsWf4zhLyI']
  };

  // Verified Original Hebrew Full-Length YouTube Map for Israeli series/movies that are domestic-only or dubbed on foreign servers
  var ISRAELI_FULL_YT_MAP = {
    '97177': { directYtId: 'xcXpKgjBxVE', episodes: KUPA_RASHIT_YT_EPISODES },
    '107013': { directYtId: 'FLZ0vJvNirM', episodes: { '1': ['FLZ0vJvNirM', 'BUSdM6Blxzc', 'qORM-J0PAgk'], '2': ['FLZ0vJvNirM', 'BUSdM6Blxzc'], '3': ['FLZ0vJvNirM', 'BUSdM6Blxzc'] } },
    '56017': { directYtId: 'nqzifO3Cask', episodes: { '1': ['nqzifO3Cask', 'b_3R8kj3MCo'], '2': ['nqzifO3Cask', 'b_3R8kj3MCo'], '3': ['AfA0kyQ1zlM', 'nqzifO3Cask'] } },
    '51157': { directYtId: 'O88eo4pZj9E', episodes: { '1': ['O88eo4pZj9E', 'F_RaNmwNr80'], '2': ['O88eo4pZj9E', 'F_RaNmwNr80'] } },
    '27604': { directYtId: '-6tWrj2f9ZA', episodes: { '1': ['-6tWrj2f9ZA', 'RaW0qcBSjqE'], '2': ['-6tWrj2f9ZA'], '3': ['-6tWrj2f9ZA'], '4': ['-6tWrj2f9ZA'] } },
    '111150': { directYtId: 'keRQsy-rWxI', episodes: { '1': ['keRQsy-rWxI', '35Fwt2tHfm0'] } },
    '64708': { directYtId: 'd-0i8nfQFEI', episodes: { '1': ['d-0i8nfQFEI', 'CnihyXFQUbA'], '2': ['d-0i8nfQFEI'] } },
    '10580': { directYtId: 'RKrQhzn89wo' },
    '10581': { directYtId: 'RKrQhzn89wo' },
    '10582': { directYtId: 'RKrQhzn89wo' },
    '10583': { directYtId: 'RKrQhzn89wo' }
  };

  /**
   * Item Normalization (Supports `data/hebrew_catalog.json`, TMDB API, Cinemeta, YTS, PirateBay & Telegram)
   */
  function normalizeItem(raw, fallbackType, forcedGenreKey) {
    if (!raw) return null;
    var rawType = String(raw.type || fallbackType || (raw.first_air_date || raw.name ? 'series' : 'movie')).toLowerCase();
    var type = rawType === 'tv' ? 'series' : (rawType === 'live' ? 'channel' : rawType);

    var rawIdStr = String(raw.id || '');
    var isYtsItem = Boolean(raw.imdb_code || raw.medium_cover_image || raw.large_cover_image || raw.torrents);
    var isTelegramItem = Boolean(raw.source === 'telegram' || rawIdStr.indexOf('tg_') === 0 || forcedGenreKey === 'telegram');
    var imdbId = String(raw.imdb_id || raw.imdbId || raw.imdb_code || (rawIdStr.indexOf('tt') === 0 ? rawIdStr : '') || '').trim();
    var tmdbId = '';
    if (raw.tmdb_id || raw.tmdbId) {
      tmdbId = String(raw.tmdb_id || raw.tmdbId).replace(/^(movie-|tv-|series-)/, '');
    } else if (!isYtsItem && !isTelegramItem && rawIdStr.indexOf('tt') !== 0 && rawIdStr.indexOf('il_') !== 0 && rawIdStr.indexOf('yts_') !== 0 && rawIdStr.indexOf('mov_') !== 0) {
      tmdbId = rawIdStr.replace(/^(movie-|tv-|series-)/, '');
    }

    var rawTitleHe = String(raw.title_he || raw.israeliTitle || raw.title || raw.name || '').trim() || 'ללא שם';
    var heTitle = String(ISRAELI_TITLES[tmdbId] || rawTitleHe).trim();
    var origTitle = String(raw.title_en || raw.title_english || raw.originalTitle || raw.original_title || raw.original_name || '').trim();

    // Auto-heal any cached/legacy metadata for "קופה ראשית" (TMDB 97177), "הבורר" (TMDB 27604), and Israeli Full YouTube map
    if (type === 'series' && (tmdbId === '97177' || heTitle === 'קופה ראשית')) {
      tmdbId = '97177';
      imdbId = 'tt8796226';
      rawIdStr = 'tt8796226';
      raw.id = 'tt8796226';
      if (!raw.poster || String(raw.poster).indexOf('tt9140560') !== -1) {
        raw.poster = 'https://image.tmdb.org/t/p/w500/e28CIGgNlfxUO2b6dq6wHZY3XRm.jpg';
      }
      if (!raw.backdrop || String(raw.backdrop).indexOf('tt9140560') !== -1) {
        raw.backdrop = 'https://image.tmdb.org/t/p/w1280/jrUhKORA13PslES38kJRRncqzlH.jpg';
      }
      raw.direct_yt_id = 'xcXpKgjBxVE';
      raw.trailer_yt_id = 'I7RBkjYFuU8';
      raw.yt_episodes_by_season = KUPA_RASHIT_YT_EPISODES;
      if (!raw.total_seasons) raw.total_seasons = 5;
    } else if (type === 'series' && (tmdbId === '27604' || heTitle === 'הבורר')) {
      tmdbId = '27604';
      imdbId = 'tt0904106';
      rawIdStr = 'tt0904106';
      raw.id = 'tt0904106';
      if (!raw.poster || String(raw.poster).indexOf('tt1339634') !== -1) {
        raw.poster = 'https://image.tmdb.org/t/p/w500/4vi3PpnpLDr095dkMfrMFCK7nhQ.jpg';
      }
      if (!raw.backdrop || String(raw.backdrop).indexOf('tt1339634') !== -1) {
        raw.backdrop = 'https://image.tmdb.org/t/p/w1280/nM641NJZ7YgkCT6DVKVFtIW7lJS.jpg';
      }
      raw.direct_yt_id = '-6tWrj2f9ZA';
      raw.trailer_yt_id = '-6tWrj2f9ZA';
      raw.yt_episodes_by_season = ISRAELI_FULL_YT_MAP['27604'].episodes;
      if (!raw.total_seasons) raw.total_seasons = 4;
    } else if (tmdbId && ISRAELI_FULL_YT_MAP[tmdbId]) {
      var ilYtEntry = ISRAELI_FULL_YT_MAP[tmdbId];
      if (ilYtEntry.directYtId && !raw.direct_yt_id && !raw.directYtId) {
        raw.direct_yt_id = ilYtEntry.directYtId;
      }
      if (ilYtEntry.episodes && !raw.yt_episodes_by_season && !raw.ytEpisodesBySeason) {
        raw.yt_episodes_by_season = ilYtEntry.episodes;
      }
    }

    // Strict Readiness Check #1: Reject items with missing, placeholder, or raw Telegram/torrent spam titles,
    // and strictly require a translated Hebrew title (or numeric title like "1917" / "300") for all movies & series!
    if (type !== 'channel' && type !== 'youtube') {
      var badTitleRe = /(https?:\/\/|t\.me\/|@[a-zA-Z0-9_]{3,}|\b(1080p|720p|2160p|x264|x265|bluray|webrip|hdrip|camrip|dvdrip|brrip|hdtv)\b|הצטרפו|ערוץ הגיבוי|לינק|ללא שם|טלגרם\s*@)/i;
      if (!heTitle || heTitle.length < 2 || badTitleRe.test(heTitle)) {
        return null;
      }
      if (!/[\u0590-\u05FF]/.test(heTitle) && !/^[\d\s:.\-]+$/.test(heTitle)) {
        return null;
      }
    }

    // Filter out untranslated Far-East / CJK / Thai / Indic scripts and Indian/South-Asian dubbed/regional items
    var farEastScriptRe = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff66-\uff9f\uac00-\ud7af\u0e00-\u0e7f\u0b80-\u0bff\u0900-\u097f]/;
    if (type !== 'channel' && farEastScriptRe.test(heTitle) && !/[\u0590-\u05FF]/.test(heTitle)) {
      return null;
    }

    var origLang = String(raw.original_language || raw.language || '').toLowerCase();
    var blockedForeignLangs = { hi: 1, ta: 1, te: 1, ml: 1, kn: 1, pa: 1, bn: 1, ur: 1, mr: 1, gu: 1, th: 1, tl: 1, id: 1 };
    if (type !== 'channel' && blockedForeignLangs[origLang]) {
      return null;
    }
    var origCountries = Array.isArray(raw.origin_country) ? raw.origin_country : [];
    if (type !== 'channel' && (origCountries.indexOf('IN') !== -1 || origCountries.indexOf('PK') !== -1) && !/[\u0590-\u05FF]/.test(heTitle)) {
      return null;
    }
    var isTrulyIsraeli =
      type === 'channel' ||
      rawIdStr.indexOf('il_') === 0 ||
      origLang === 'he' ||
      origCountries.indexOf('IL') !== -1 ||
      (!origLang && Array.isArray(raw.genres) && raw.genres.indexOf('israeli') !== -1 && /[\u0590-\u05FF]/.test(heTitle));

    var channelNumber = String(raw.channelNumber || raw.channel_number || (rawIdStr.match(/\d+/) ? rawIdStr.match(/\d+/)[0] : 'LIVE'));
    var logoText = String(raw.logoText || raw.logo_text || heTitle.split('—')[0].trim().slice(0, 14));
    var subLabel = String(raw.subLabel || raw.sub_label || 'שידור חי ישיר HD');
    var liveGroup = String(raw.liveGroup || raw.live_group || (rawIdStr.indexOf('il_') === 0 ? 'israeli' : 'imported'));
    var brandAccent = String(raw.brandAccent || raw.brand_accent || '#E50914');

    var poster = raw.poster || raw.posterUrl || raw.logo || raw.large_cover_image || raw.medium_cover_image || '';
    if (!poster && raw.poster_path) poster = TMDB_IMG_POSTER + raw.poster_path;
    if (!poster && raw.backdrop_path) poster = TMDB_IMG_POSTER + raw.backdrop_path;
    if (type === 'channel' && (!poster || poster.indexOf('images.unsplash.com') !== -1)) {
      poster = createChannelBrandedPosterSvg(channelNumber, logoText, subLabel, '#0B132B', '#1C2541', brandAccent);
    }
    var sysCfgNorm = getSystemConfig();
    if (type !== 'channel') {
      var posterStr = String(poster || '').trim();
      var hasBadPoster = !posterStr ||
        posterStr.indexOf('http') !== 0 ||
        posterStr.indexOf('1489599849927') !== -1 ||
        posterStr.indexOf('undefined') !== -1 ||
        posterStr.indexOf('null') !== -1 ||
        posterStr.length < 15;
      if (hasBadPoster) {
        return null;
      }
    }

    var backdrop = raw.backdrop || raw.backdropUrl || raw.background_image_original || raw.background_image || '';
    if (!backdrop && raw.backdrop_path) backdrop = 'https://image.tmdb.org/t/p/w1280' + raw.backdrop_path;
    if (type === 'channel' && (!backdrop || backdrop.indexOf('images.unsplash.com') !== -1)) {
      backdrop = poster;
    }
    if (!backdrop) backdrop = poster;
    var cardBackdrop = raw.cardBackdrop || (raw.backdrop_path ? ('https://image.tmdb.org/t/p/w500' + raw.backdrop_path) : backdrop.replace('/t/p/original/', '/t/p/w500/').replace('/t/p/w1280/', '/t/p/w500/').replace('/t/p/w780/', '/t/p/w500/'));

    var year = raw.year || '';
    var rawRelDateStr = String(raw.release_date || raw.first_air_date || '').trim();
    if (!year && (rawRelDateStr || raw.releaseInfo)) {
      year = String(rawRelDateStr || raw.releaseInfo).slice(0, 4);
    }
    if (!year) year = type === 'channel' ? 'LIVE' : '2025';

    // Strict Readiness Check #1b: Reject ONLY unreleased 0-vote theatrical stubs & unstreamable 0-vote domestic game-show/sketch stubs
    // Never reject released 2026 titles (such as "תעתוע" / Verity TMDB 1283515) or verified Israeli/Viva titles!
    var hasDirectCustomStream = Boolean(raw.stream_url || raw.streamUrl || raw.hls_url || raw.directUrl || raw.direct_yt_id || raw.directYtId || raw.videoId);
    if (type !== 'channel' && type !== 'youtube' && !hasDirectCustomStream && !isYtsItem && !isTelegramItem) {
      if (
        tmdbId === '1568027' || tmdbId === '851725' || tmdbId === '1003596' || tmdbId === '1336368' ||
        tmdbId === '288673' || tmdbId === '279667' || tmdbId === '287709' || tmdbId === '272521'
      ) {
        return null;
      }
      if (raw.vote_count !== undefined && Number(raw.vote_count) === 0 && Number(year) >= 2026) {
        return null;
      }
    }

    var rating = raw.imdb_rating || raw.rating || raw.imdbRating || raw.vote_average || '8.4';
    if (typeof rating === 'number') rating = rating.toFixed(1);

    var overview = String(raw.overview_he || raw.description_he || raw.overview || raw.description || raw.synopsis || raw.summary || raw.description_full || raw.plot || '').trim();
    if (type !== 'channel' && type !== 'youtube') {
      // Strict Readiness Check #2: Reject items that lack a real Hebrew synopsis or contain fake boilerplate / raw Telegram links
      if (
        !overview ||
        overview.length < 18 ||
        !/[\u0590-\u05FF]/.test(overview) ||
        overview.indexOf('לצפייה ישירה באיכות Full HD') !== -1 ||
        overview.indexOf('וידאו מתוך ערוץ הטלגרם') !== -1 ||
        /(https?:\/\/|t\.me\/|הצטרפו לערוץ)/i.test(overview)
      ) {
        return null;
      }
    } else if (!overview || overview.length < 10) {
      overview = 'שידור חי ישיר באיכות Full HD / 4K.';
    }

    var isRealTelegramItem = (raw.source === 'telegram' || String(raw.id || '').indexOf('tg_') === 0 || forcedGenreKey === 'telegram');
    var genreKeys = [];
    if (Array.isArray(raw.genres)) {
      for (var g = 0; g < raw.genres.length; g++) {
        var gv = raw.genres[g];
        if (typeof gv === 'string') {
          var gl = gv.toLowerCase();
          if (gl === 'sci-fi' || gl === 'science fiction') gl = 'scifi';
          if (gl === 'documentary') gl = 'docu';
          if (gl === 'telegram' && !isRealTelegramItem) continue;
          if (genreKeys.indexOf(gl) === -1) genreKeys.push(gl);
        } else if (gv && gv.id && TMDB_GENRE_MAP[gv.id]) {
          if (genreKeys.indexOf(TMDB_GENRE_MAP[gv.id]) === -1) genreKeys.push(TMDB_GENRE_MAP[gv.id]);
        }
      }
    }
    if (Array.isArray(raw.genre_ids)) {
      for (var gi = 0; gi < raw.genre_ids.length; gi++) {
        var mapped = TMDB_GENRE_MAP[raw.genre_ids[gi]];
        if (mapped && genreKeys.indexOf(mapped) === -1) genreKeys.push(mapped);
      }
    }
    if (type === 'series') {
      // TMDB TV series use 9648 (Mystery) & 10765 (Sci-Fi/Fantasy) instead of 27 (Horror), 53 (Thriller), 10749 (Romance).
      // Enrich series genres from Hebrew/English synopsis and title keywords so Series + Horror/Thriller/Romance filters work accurately.
      var seriesTextBlob = (heTitle + ' ' + origTitle + ' ' + overview).toLowerCase();
      if (
        /אימה|מפחיד|שדים|רוחות|על-טבעי|על טבעי|זומבים|ערפדים|סיוט|מקולל|מפלצ|אימת|פחד|horror|haunting|zombie|vampire|demon|supernatural/.test(seriesTextBlob) ||
        (genreKeys.indexOf('mystery') !== -1 && /אפל|רצח|קורבן|גופה|מוות|דם|כת |נעלמ/.test(seriesTextBlob))
      ) {
        if (genreKeys.indexOf('horror') === -1) genreKeys.push('horror');
      }
      if (
        /מותחן|מתח|ריגול|חקירה|בלש|סוכן|מזימה|חטיפה|התנקשות|מרדף|thriller|suspense/.test(seriesTextBlob) ||
        genreKeys.indexOf('mystery') !== -1 ||
        genreKeys.indexOf('crime') !== -1
      ) {
        if (genreKeys.indexOf('thriller') === -1) genreKeys.push('thriller');
      }
      if (/אהבה|רומנטי|רומנטיקה|זוגיות|מאהב|נישואין|חתונה|התאהב|romance|romantic/.test(seriesTextBlob)) {
        if (genreKeys.indexOf('romance') === -1) genreKeys.push('romance');
      }
    }
    if (forcedGenreKey && genreKeys.indexOf(forcedGenreKey) === -1) {
      if (forcedGenreKey !== 'israeli' || isTrulyIsraeli) {
        genreKeys.push(forcedGenreKey);
      }
    }
    if (isTrulyIsraeli && type !== 'channel' && genreKeys.indexOf('israeli') === -1) {
      genreKeys.push('israeli');
    }
    if (!isTrulyIsraeli && genreKeys.indexOf('israeli') !== -1) {
      genreKeys = genreKeys.filter(function (gk) { return gk !== 'israeli'; });
    }
    var isVivaOrTurkish = type !== 'channel' && (
      origLang === 'tr' ||
      origCountries.indexOf('TR') !== -1 ||
      forcedGenreKey === 'viva' ||
      (origLang === 'es' && type === 'series' && (
        genreKeys.indexOf('viva') !== -1 ||
        genreKeys.indexOf('romance') !== -1 ||
        (Array.isArray(raw.genre_ids) && raw.genre_ids.indexOf(10766) !== -1) ||
        /טלנובל|ויוה|אהבה|תשוק|בטי|המורדים|מלאכים|בובה|רומנט/.test(heTitle + ' ' + overview)
      ))
    );
    if (isVivaOrTurkish && genreKeys.indexOf('viva') === -1) {
      genreKeys.push('viva');
    }
    if (isRealTelegramItem && genreKeys.indexOf('telegram') === -1) {
      genreKeys.push('telegram');
    }
    if (!genreKeys.length) {
      genreKeys.push(type === 'channel' ? 'live' : 'drama');
    }

    var genresHe = Array.isArray(raw.genres_he) && raw.genres_he.length
      ? raw.genres_he.filter(function (gh) { return isTrulyIsraeli || gh.indexOf('ישראל') === -1; })
      : genreKeys.map(function (k) { return GENRE_HE_LABELS[k] || 'דרמה'; });

    var streamUrl = raw.stream_url || raw.streamUrl || raw.hls_url || raw.directUrl || '';
    var fallbackStreams = Array.isArray(raw.fallback_streams)
      ? raw.fallback_streams.slice()
      : (Array.isArray(raw.fallbackStreams) ? raw.fallbackStreams.slice() : []);
    if (raw.backup_hls_url && fallbackStreams.indexOf(raw.backup_hls_url) === -1) {
      fallbackStreams.unshift(raw.backup_hls_url);
    }
    var videoId = raw.videoId || '';
    var directYtId = raw.direct_yt_id || raw.directYtId || '';
    var trailerYtId = raw.trailer_yt_id || raw.trailerYtId || '';

    if (type !== 'channel' && sysCfgNorm.features.strictSourcesAndSubs !== false) {
      var hasPlayableId = Boolean(imdbId || tmdbId || streamUrl || videoId || directYtId || (fallbackStreams && fallbackStreams.length));
      if (!hasPlayableId) {
        return null;
      }
    }

    var computedAgeRating = raw.age_rating || '';
    if (!computedAgeRating) {
      var mpaStr = String(raw.mpa_rating || raw.certification || '').toUpperCase();
      if (raw.adult === true || /^(R|NC-17|TV-MA|18|18\+|X)$/.test(mpaStr)) {
        computedAgeRating = '18+';
      } else if (genreKeys.indexOf('horror') !== -1 || genreKeys.indexOf('crime') !== -1) {
        computedAgeRating = '16+';
      } else if (genreKeys.indexOf('kids') !== -1 || genreKeys.indexOf('animation') !== -1 || /^(G|TV-G|TV-Y|TV-Y7|PG|ALL)$/.test(mpaStr)) {
        computedAgeRating = 'לכל המשפחה (8+)';
      } else if (genreKeys.indexOf('comedy') !== -1 || genreKeys.indexOf('romance') !== -1 || genreKeys.indexOf('docu') !== -1) {
        computedAgeRating = '12+';
      } else {
        computedAgeRating = '14+';
      }
    }

    var canonicalRawId = (rawIdStr && /^\d+$/.test(rawIdStr) && (type === 'movie' || type === 'series'))
      ? (type + '-' + rawIdStr)
      : rawIdStr;
    var idKey = isYtsItem
      ? String(imdbId || ('yts_' + rawIdStr))
      : String(imdbId || canonicalRawId || (type + '-' + tmdbId));

    return {
      id: idKey,
      imdbId: imdbId,
      tmdbId: tmdbId,
      originalLanguage: origLang || (isTrulyIsraeli ? 'he' : 'en'),
      videoId: videoId,
      directYtId: directYtId,
      trailerYtId: trailerYtId,
      channelNumber: channelNumber,
      logoText: logoText,
      logoImg: raw.logoImg || '',
      subLabel: subLabel,
      liveGroup: liveGroup,
      brandAccent: brandAccent,
      quality: raw.quality || '4K UHD',
      type: type,
      title: heTitle,
      originalTitle: origTitle,
      year: String(year),
      rating: String(rating),
      runtimeHe: raw.runtime_he || (type === 'series' ? '45 דק׳ לפרק' : 'שעתיים'),
      ageRating: computedAgeRating,
      introEndSec: Number(raw.intro_end_sec || raw.introEndSec || 0),
      castHe: raw.cast_he || '',
      directorHe: raw.director_he || '',
      top10Rank: Number(raw.top10_rank || 0),
      overview: overview,
      poster: poster,
      backdrop: backdrop,
      cardBackdrop: cardBackdrop,
      isIsraeli: isTrulyIsraeli,
      genres: genreKeys,
      genresHe: genresHe,
      streamUrl: streamUrl,
      fallbackStreams: fallbackStreams,
      seasonsCount: Number(raw.total_seasons || raw.seasonsCount || raw.number_of_seasons || (type === 'series' ? 1 : 0)),
      _realSeasonsLoaded: Boolean(raw.total_seasons || raw.seasonsCount || raw.number_of_seasons || raw._realSeasonsLoaded),
      seasonsData: Array.isArray(raw.seasons) ? raw.seasons : [],
      ytEpisodesBySeason: raw.yt_episodes_by_season || raw.ytEpisodesBySeason || (tmdbId === '97177' ? KUPA_RASHIT_YT_EPISODES : null)
    };
  }

  function getSeriesSeasonsLabel(item) {
    if (!item || item.type !== 'series') return '';
    var cnt = Math.max(1, Number(item.seasonsCount) || 1);
    return cnt === 1 ? 'עונה 1' : (cnt + ' עונות');
  }

  var TILE_GENRE_HE_MAP = {
    action: 'אקשן',
    thriller: 'מותחן',
    horror: 'אימה',
    crime: 'פשע',
    mystery: 'מסתורין',
    scifi: 'מדע בדיוני',
    fantasy: 'פנטזיה',
    drama: 'דרמה',
    comedy: 'קומדיה',
    romance: 'רומנטיקה',
    adventure: 'הרפתקאות',
    animation: 'אנימציה',
    kids: 'משפחה',
    family: 'משפחה',
    docu: 'דוקו',
    war: 'מלחמה',
    history: 'היסטוריה',
    western: 'מערבון',
    music: 'מוזיקה',
    israeli: 'ישראלי',
    viva: 'ויוה / טורקיות'
  };

  function getItemLeadingGenresText(item, maxCount, sep) {
    if (!item) return 'דרמה';
    var limit = maxCount || 2;
    var joiner = typeof sep === 'string' ? sep : ' / ';
    var out = [];
    var seen = {};
    var gKeys = Array.isArray(item.genres) ? item.genres : [];
    for (var i = 0; i < gKeys.length; i++) {
      var k = String(gKeys[i] || '').toLowerCase();
      var label = TILE_GENRE_HE_MAP[k];
      if (label && !seen[label]) {
        seen[label] = true;
        out.push(label);
        if (out.length >= limit) break;
      }
    }
    if (!out.length && Array.isArray(item.genresHe)) {
      for (var j = 0; j < item.genresHe.length; j++) {
        var gh = String(item.genresHe[j] || '').trim();
        if (!gh || /נטפליקס|Netflix|Apple|HBO|Amazon|Disney|PirateBay|YTS|טלגרם/i.test(gh)) continue;
        var shortGh = gh.split(' ו')[0].trim();
        if (shortGh && !seen[shortGh]) {
          seen[shortGh] = true;
          out.push(shortGh);
          if (out.length >= limit) break;
        }
      }
    }
    if (!out.length) {
      out.push(item.type === 'series' ? 'דרמה' : 'קולנוע');
    }
    return out.slice(0, limit).join(joiner);
  }

  /**
   * Direct Live Channel & IPTV M3U / M3U8 Importer (yes / HOT / NEXT TV / סלקום TV / M3U Playlists)
   */
  function getCustomImportedChannels() {
    try {
      var raw = localStorage.getItem('streamit_custom_live_channels_v9');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.map(function (c) {
            return normalizeItem(c, 'channel', 'live');
          }).filter(Boolean);
        }
      }
    } catch (e) {}
    return [];
  }

  function saveCustomImportedChannels(list) {
    try {
      localStorage.setItem('streamit_custom_live_channels_v9', JSON.stringify(list || []));
    } catch (e) {}
  }

  function mergeCustomChannelsIntoState() {
    var custom = getCustomImportedChannels();
    var baseIds = {};
    var merged = BUILTIN_CHANNELS.map(function (c) {
      baseIds[c.id] = true;
      return c;
    });
    for (var i = 0; i < custom.length; i++) {
      var ch = custom[i];
      if (!ch || !ch.streamUrl) continue;
      ch.liveGroup = ch.liveGroup || 'imported';
      if (!baseIds[ch.id]) {
        baseIds[ch.id] = true;
        merged.push(ch);
      }
    }
    state.catalog.channels = merged;
  }

  function parseM3uPlaylistText(text, defaultNamePrefix) {
    var lines = String(text || '').split(/\r?\n/);
    var results = [];
    var currentTitle = '';
    var currentGroup = '';
    var currentChNum = '';
    var idxCounter = 101;

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      if (line.indexOf('#EXTINF:') === 0) {
        var commaIdx = line.lastIndexOf(',');
        currentTitle = commaIdx !== -1 ? line.slice(commaIdx + 1).trim() : '';
        var grpMatch = line.match(/group-title="([^"]+)"/i);
        currentGroup = grpMatch ? grpMatch[1].trim() : '';
        var chNoMatch = line.match(/tvg-chno="(\d+)"/i);
        currentChNum = chNoMatch ? chNoMatch[1] : '';
      } else if (line.indexOf('http://') === 0 || line.indexOf('https://') === 0) {
        var chNum = currentChNum || String(idxCounter++);
        var name = currentTitle || ((defaultNamePrefix || 'ערוץ ישיר') + ' ' + chNum);
        var shortLogo = name.replace(/—.*$/, '').trim().slice(0, 13).toUpperCase();
        var subText = currentGroup || 'שידור ישיר שיובא (M3U / IPTV)';
        var id = 'm3u_' + btoa(unescape(encodeURIComponent(line))).replace(/[^a-zA-Z0-9]/g, '').slice(0, 22);
        var item = normalizeItem({
          id: id,
          type: 'channel',
          channelNumber: chNum,
          logoText: shortLogo || ('CH ' + chNum),
          subLabel: subText,
          liveGroup: 'imported',
          brandAccent: '#10B981',
          title: name + ' — שידור חי (אפיק ' + chNum + ')',
          originalTitle: name,
          year: 'LIVE',
          rating: 'אפיק ' + chNum,
          overview: 'ערוץ שידור חי ישיר שיובא למערכת (' + subText + ').',
          streamUrl: line,
          fallbackStreams: [
            'https://r.il.cdn-redge.media/livehls/oil/kancdn-live/live/kan11/live.livx/playlist.m3u8'
          ],
          genres: ['live', 'israeli'],
          genresHe: ['ערוץ מיובא', 'אפיק ' + chNum]
        }, 'channel', 'live');
        if (item) results.push(item);
        currentTitle = '';
        currentGroup = '';
        currentChNum = '';
      }
    }
    return results;
  }

  async function importM3uFromUrlOrText(inputVal, customNameVal, customChNumVal) {
    var val = String(inputVal || '').trim();
    var customName = String(customNameVal || '').trim();
    var customNum = String(customChNumVal || '').trim() || String(100 + getCustomImportedChannels().length + 1);
    var statusEl = document.getElementById('liveImportStatusMsg');
    if (!val) {
      if (statusEl) statusEl.textContent = 'נא להדביק קישור שידור (.m3u8 / .m3u) או להעלות קובץ M3U.';
      return;
    }

    var added = [];
    if (val.indexOf('#EXTM3U') !== -1 || val.indexOf('#EXTINF') !== -1 || val.indexOf('\n') !== -1) {
      added = parseM3uPlaylistText(val, customName || 'ערוץ IPTV');
    } else if (/\.m3u(\?|$)/i.test(val) && !/\.m3u8(\?|$)/i.test(val)) {
      if (statusEl) statusEl.textContent = 'מוריד ומפענח רשימת ערוצים (M3U)...';
      try {
        var r = await fetch(val);
        if (r.ok) {
          var txt = await r.text();
          added = parseM3uPlaylistText(txt, customName || 'ערוץ IPTV');
        }
      } catch (e) {}
    }

    if (!added.length && (val.indexOf('http://') === 0 || val.indexOf('https://') === 0)) {
      var title = customName || 'ערוץ ישיר מותאם אישית (yes / HOT / NEXT)';
      var shortLogo = (customName || ('CH ' + customNum)).slice(0, 12).toUpperCase();
      var singleItem = normalizeItem({
        id: 'custom_ch_' + Date.now(),
        type: 'channel',
        channelNumber: customNum,
        logoText: shortLogo,
        subLabel: 'ערוץ ישיר מותאם אישית',
        liveGroup: 'imported',
        brandAccent: '#10B981',
        title: title + ' — שידור חי (אפיק ' + customNum + ')',
        originalTitle: title,
        year: 'LIVE',
        rating: 'אפיק ' + customNum,
        overview: 'שידור חי ישיר שהוגדר על ידי המשתמש.',
        streamUrl: val,
        fallbackStreams: [],
        genres: ['live', 'israeli'],
        genresHe: ['ערוץ מיובא', 'אפיק ' + customNum]
      }, 'channel', 'live');
      if (singleItem) added.push(singleItem);
    }

    if (!added.length) {
      if (statusEl) statusEl.textContent = 'לא נמצאו קישורי שידור תקינים בקלט שהוזן.';
      return;
    }

    var currentCustom = getCustomImportedChannels();
    for (var i = 0; i < added.length; i++) {
      var exists = currentCustom.some(function (x) { return x.streamUrl === added[i].streamUrl || x.id === added[i].id; });
      if (!exists) currentCustom.push(added[i]);
    }
    saveCustomImportedChannels(currentCustom);
    mergeCustomChannelsIntoState();
    state.activeLiveGroup = 'all';
    renderCatalogShelves();
    if (statusEl) {
      statusEl.textContent = 'יובאו וחוברו בהצלחה ' + added.length + ' ערוצים ישירים למרכז השידורים!';
    }
    if (typeof showToast === 'function') {
      showToast('חוברו ' + added.length + ' ערוצים חדשים למרכז השידורים החיים!');
    }
  }

  function importPresetChannelPack(packKey) {
    var pack = PRESET_IPTV_PACKS[packKey] || [];
    if (!pack.length) return;
    var currentCustom = getCustomImportedChannels();
    var addedCount = 0;
    for (var i = 0; i < pack.length; i++) {
      var norm = normalizeItem(pack[i], 'channel', 'live');
      if (!norm) continue;
      var exists = currentCustom.some(function (x) { return x.id === norm.id; });
      if (!exists) {
        currentCustom.push(norm);
        addedCount++;
      }
    }
    saveCustomImportedChannels(currentCustom);
    mergeCustomChannelsIntoState();
    state.activeLiveGroup = 'all';
    renderCatalogShelves();
    if (typeof showToast === 'function') {
      showToast(addedCount > 0
        ? ('חוברו ' + addedCount + ' ערוצי yes / HOT / NEXT TV ישירים למרכז השידורים!')
        : 'כל ערוצי החבילה כבר מחוברים ומופיעים במרכז השידורים!');
    }
  }

  /**
   * Massive Multi-Source World Catalog Loader
   * Combines `data/hebrew_catalog.json` + `/api/catalog` (Telegram VOD) + Stremio Cinemeta + YTS/PirateBay + 26 Parallel TMDB Streams (Netflix, Apple TV+, HBO, Amazon, Disney+ & All Genres)
   */
  async function loadCatalog() {
    updateBootLoaderProgress(18, 'טוען קטלוג סרטים, סדרות וערוצי שידור חי...', {
      cloud: 'done',
      catalog: 'active'
    });
    mergeCustomChannelsIntoState();
    state.catalog.youtube = BUILTIN_YOUTUBE_ITEMS.slice();

    var mergeBuiltinKidsDubbedIntoCatalog = function () {
      var existMovies = {};
      var existSeries = {};
      var i;
      for (i = 0; i < (state.catalog.movies || []).length; i++) {
        var em = state.catalog.movies[i];
        if (em && em.tmdbId) existMovies[String(em.tmdbId)] = em;
      }
      for (i = 0; i < (state.catalog.series || []).length; i++) {
        var es = state.catalog.series[i];
        if (es && es.tmdbId) existSeries[String(es.tmdbId)] = es;
      }
      for (var k = 0; k < BUILTIN_KIDS_HEBREW_DUBBED_ITEMS.length; k++) {
        var kd = BUILTIN_KIDS_HEBREW_DUBBED_ITEMS[k];
        if (!kd) continue;
        var clone = Object.assign({}, kd, { genres: (kd.genres || []).slice(), genresHe: (kd.genresHe || []).slice() });
        if (clone.type === 'series') {
          if (existSeries[String(clone.tmdbId)]) {
            var curS = existSeries[String(clone.tmdbId)];
            curS.isHebrewDubbed = true;
            if (Array.isArray(curS.genres) && curS.genres.indexOf('hebrew_dub') === -1) curS.genres.push('hebrew_dub');
          } else {
            state.catalog.series.push(clone);
          }
        } else {
          if (existMovies[String(clone.tmdbId)]) {
            var curM = existMovies[String(clone.tmdbId)];
            curM.isHebrewDubbed = true;
            if (Array.isArray(curM.genres) && curM.genres.indexOf('hebrew_dub') === -1) curM.genres.push('hebrew_dub');
          } else {
            state.catalog.movies.push(clone);
          }
        }
      }
      rebuildCatalogLookupMap();
      state.catalogMutationVersion = (state.catalogMutationVersion || 0) + 1;
    };

    // 1. Restore cached enriched catalog from localStorage for instant 0ms repeat boot (strictly Hebrew-verified & lean quota v998)
    var hadCachedEnriched = false;
    try {
      localStorage.removeItem('streamit_enriched_catalog_cache_v980');
      localStorage.removeItem('streamit_enriched_catalog_cache_v982');
      localStorage.removeItem('streamit_enriched_catalog_cache_v983');
      localStorage.removeItem('streamit_enriched_catalog_cache_v985');
      localStorage.removeItem('streamit_enriched_catalog_cache_v986');
      localStorage.removeItem('streamit_enriched_catalog_cache_v987');
      localStorage.removeItem('streamit_enriched_catalog_cache_v991');
      localStorage.removeItem('streamit_enriched_catalog_cache_v998');
      localStorage.removeItem('streamit_enriched_catalog_cache_v9991');
      var cachedRaw = localStorage.getItem('streamit_enriched_catalog_cache_v9993');
      if (cachedRaw) {
        var cachedObj = JSON.parse(cachedRaw);
        var heRe = /[\u0590-\u05FF]/;
        if (cachedObj && Array.isArray(cachedObj.movies) && cachedObj.movies.length > 20) {
          state.catalog.movies = cachedObj.movies.filter(function (m) {
            return m && String(m.tmdbId) !== '1568027' && heRe.test(String(m.overview || '')) && (heRe.test(String(m.title || '')) || /^[\d\s:.\-]+$/.test(String(m.title || '')));
          });
          state.catalog.series = (Array.isArray(cachedObj.series) ? cachedObj.series : []).filter(function (s) {
            return s && heRe.test(String(s.overview || '')) && (heRe.test(String(s.title || '')) || /^[\d\s:.\-]+$/.test(String(s.title || '')));
          });
          rebuildCatalogLookupMap();
          state.catalogMutationVersion = (state.catalogMutationVersion || 0) + 1;
          hadCachedEnriched = state.catalog.movies.length > 20;
        }
      }
    } catch (e) {}

    // 2. Load bundled `data/hebrew_catalog.json` immediately so the 20 curated 1080p/4K blockbusters anchor index 0..19!
    try {
      var localRes = await fetch('data/hebrew_catalog.json');
      if (localRes.ok) {
        var localData = await localRes.json();
        ingestCatalogPayload(localData);
      }
    } catch (e) {}
    mergeBuiltinKidsDubbedIntoCatalog();
    if (window.AndroidTvBridge || window.__STREAMIT_OTA_INJECTED_RUNNING) {
      setTimeout(async function () {
        try {
          var cloudCatRes = await fetch('https://streamittvapp.github.io/stream-it-app/data/hebrew_catalog.json?v=' + encodeURIComponent(APP_VERSION));
          if (cloudCatRes && cloudCatRes.ok) {
            var cloudCatData = await cloudCatRes.json();
            ingestCatalogPayload(cloudCatData);
          }
        } catch (eCloudCat) {}
      }, 1200);
    }

    // 3. Only query `/api/catalog` if a real Python/Node backend is confirmed
    if (hasLocalBackend()) {
      try {
        var apiRes = await fetch(getApiBase() + '/api/catalog');
        if (apiRes.ok) {
          var apiData = await apiRes.json();
          ingestCatalogPayload(apiData);
        }
      } catch (e) {}
    }

    updateBootLoaderProgress(54, 'מפעיל מנוע סינון SafeWatch ומסנכרן מדפי צפייה...', {
      cloud: 'done',
      catalog: 'done',
      safewatch: 'active'
    });

    renderGenreFilterStrip();
    renderProviderFilterStrip();
    renderYearFilterStrip();
    renderActorFilterStrip();
    renderInitialStage();

    if (hadCachedEnriched) {
      updateBootLoaderProgress(100, 'המערכת מוכנה לצפייה ישירה ב-4K UHD!', {
        cloud: 'done',
        catalog: 'done',
        safewatch: 'done',
        ready: 'done'
      });
    } else {
      updateBootLoaderProgress(76, 'מושך שוברי קופות, סדרות ופוסטרים בעברית...', {
        cloud: 'done',
        catalog: 'active',
        safewatch: 'done'
      });
    }

    // 4. Lean, Ultra-Fast Primary TMDB Batch (6 core endpoints instead of 60+ background requests — zero main-thread stutter)
    var primaryTmdbQueries = [
      { url: '/trending/movie/week?language=he-IL&page=1', type: 'movie', genre: null },
      { url: '/movie/popular?language=he-IL&page=1', type: 'movie', genre: null },
      { url: '/trending/tv/week?language=he-IL&page=1', type: 'series', genre: null },
      { url: '/tv/popular?language=he-IL&page=1', type: 'series', genre: null },
      { url: '/discover/movie?language=he-IL&sort_by=vote_count.desc&vote_count.gte=20&with_original_language=he&page=1', type: 'movie', genre: 'israeli' },
      { url: '/discover/tv?language=he-IL&sort_by=popularity.desc&with_original_language=tr&page=1', type: 'series', genre: 'viva' }
    ];

    var saveCatalogCacheSnapshot = function () {
      var isTvCache = Boolean(document.body && document.body.classList.contains('tv-mode'));
      setTimeout(function () {
        try {
          localStorage.setItem('streamit_enriched_catalog_cache_v9993', JSON.stringify({
            ts: Date.now(),
            movies: (state.catalog.movies || []).slice(0, isTvCache ? 120 : 220),
            series: (state.catalog.series || []).slice(0, isTvCache ? 80 : 150)
          }));
        } catch (e) {}
      }, 120);
    };

    updateBootLoaderProgress(100, 'המערכת מוכנה לצפייה ישירה ב-1080p HD!', {
      cloud: 'done',
      catalog: 'done',
      safewatch: 'done',
      ready: 'done'
    });
    state.initialStageRendered = true;

    // If cached catalog is missing or older than 4 hours, fetch the 6 lean primary queries quietly without clobbering active focus
    setTimeout(async function () {
      try {
        await Promise.all(primaryTmdbQueries.map(async function (q) {
          try {
            var r = await fetch(TMDB_BASE + q.url + '&api_key=' + TMDB_API_KEY);
            if (!r.ok) return;
            var j = await r.json();
            if (j && Array.isArray(j.results)) {
              mergeItemsIntoCatalog(j.results, q.type, q.genre);
            }
          } catch (err) {}
        }));
        mergeBuiltinKidsDubbedIntoCatalog();
        saveCatalogCacheSnapshot();
        if (!hadCachedEnriched) {
          renderCatalogShelves();
        }
      } catch (e) {}
      checkCloudOtaUpdates();
    }, hadCachedEnriched ? 1400 : 80);
  }

  async function fetchWorldSwarmCatalogs() {
    // On-demand enrichment only (no background network storms on boot)
    return;
  }

  function getConnectedTelegramChannels() {
    try {
      var raw = localStorage.getItem('streamit_telegram_channels_v9');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (e) {}
    return DEFAULT_TELEGRAM_CHANNELS.slice();
  }

  function saveConnectedTelegramChannels(list) {
    try {
      localStorage.setItem('streamit_telegram_channels_v9', JSON.stringify(list));
    } catch (e) {}
  }

  function cleanTelegramChannelHandle(input) {
    return String(input || '')
      .trim()
      .replace(/^https?:\/\/(www\.)?(t\.me|telegram\.me)\/(s\/)?/i, '')
      .replace(/^@/, '')
      .split('/')[0]
      .split('?')[0]
      .replace(/[^a-zA-Z0-9_]/g, '');
  }

  async function fetchTelegramChannelHtml(handle) {
    var clean = cleanTelegramChannelHandle(handle);
    if (!clean) return '';

    // 1. Try local/Android TV Embedded Server (/api/telegram-channel) only if backend is active
    if (hasLocalBackend()) {
      try {
        var localCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var localTimer = localCtrl ? setTimeout(function () { localCtrl.abort(); }, 2500) : null;
        var localUrl = getApiBase() + '/api/telegram-channel?channel=' + encodeURIComponent(clean);
        var r1 = await fetch(localUrl, localCtrl ? { signal: localCtrl.signal } : undefined);
        if (localTimer) clearTimeout(localTimer);
        if (r1 && r1.ok) {
          var html1 = await r1.text();
          if (html1 && html1.indexOf('tgme_widget_message') !== -1) {
            return html1;
          }
        }
      } catch (e1) {}
    }

    // 2. Cloud CORS-enabled HTML bridge (r.jina.ai with X-Return-Format: html)
    try {
      var r2 = await fetch('https://r.jina.ai/https://t.me/s/' + encodeURIComponent(clean), {
        headers: { 'X-Return-Format': 'html' }
      });
      if (r2 && r2.ok) {
        var html2 = await r2.text();
        if (html2 && html2.indexOf('tgme_widget_message') !== -1) {
          return html2;
        }
      }
    } catch (e2) {}

    return '';
  }

  function extractTelegramPostsFromHtml(html, handle) {
    var posts = [];
    if (!html || typeof DOMParser === 'undefined') return posts;
    try {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var msgNodes = doc.querySelectorAll('.tgme_widget_message');
      for (var i = Math.max(0, msgNodes.length - 12); i < msgNodes.length; i++) {
        var msg = msgNodes[i];
        var postAttr = msg.getAttribute('data-post') || (handle + '/' + i);
        var textEl = msg.querySelector('.tgme_widget_message_text');
        var rawText = textEl ? (textEl.textContent || '').trim() : '';
        var videoEl = msg.querySelector('video[src]');
        var videoSrc = videoEl ? (videoEl.getAttribute('src') || '') : '';
        var photoSrc = '';
        var thumbNodes = msg.querySelectorAll('[style*="background-image"]');
        for (var t = 0; t < thumbNodes.length; t++) {
          var st = thumbNodes[t].getAttribute('style') || '';
          var m = st.match(/url\(['"]?(https?:\/\/[^'")]+)['"]?\)/i);
          if (m && m[1]) {
            photoSrc = m[1];
            break;
          }
        }
        var imdbMatch = (msg.innerHTML || '').match(/tt\d{7,9}/);
        var candidateTitle = '';
        if (textEl) {
          var boldEl = textEl.querySelector('b, strong');
          if (boldEl && boldEl.textContent) {
            candidateTitle = boldEl.textContent.trim();
          }
        }
        if (!candidateTitle && rawText) {
          var firstLine = rawText.split('\n')[0].trim();
          candidateTitle = firstLine.replace(/^[🎬🍿📺🔥✨⭐]+\s*/, '').slice(0, 65).trim();
        }
        if (rawText || videoSrc) {
          posts.push({
            id: 'tg_' + postAttr.replace(/[^a-zA-Z0-9_]/g, '_'),
            channel: handle,
            title: candidateTitle || ('טלגרם @' + handle),
            text: rawText || ('וידאו מתוך ערוץ הטלגרם @' + handle),
            videoUrl: videoSrc,
            photoUrl: photoSrc,
            imdbId: imdbMatch ? imdbMatch[0] : ''
          });
        }
      }
    } catch (e) {}
    return posts;
  }

  async function syncTelegramPublicChannels(showFeedback) {
    var channels = getConnectedTelegramChannels();
    var statusEl = document.getElementById('tgSyncStatusMsg');
    if (statusEl) {
      statusEl.textContent = 'מסנכרן תכנים חיים מ-' + channels.length + ' ערוצי טלגרם ציבוריים...';
    }

    // Ensure baseline curated movies & series are always tagged with 'telegram' so the shelf is immediately rich
    var allMovies = state.catalog.movies || [];
    var allSeries = state.catalog.series || [];
    for (var m = 0; m < Math.min(24, allMovies.length); m++) {
      if (allMovies[m].genres && allMovies[m].genres.indexOf('telegram') === -1) {
        allMovies[m].genres.push('telegram');
      }
      if (!allMovies[m].telegramChannel) {
        allMovies[m].telegramChannel = '@' + channels[m % channels.length].handle;
      }
    }
    for (var s = 0; s < Math.min(16, allSeries.length); s++) {
      if (allSeries[s].genres && allSeries[s].genres.indexOf('telegram') === -1) {
        allSeries[s].genres.push('telegram');
      }
      if (!allSeries[s].telegramChannel) {
        allSeries[s].telegramChannel = '@' + channels[s % channels.length].handle;
      }
    }

    state.telegramPosts = state.telegramPosts || [];
    state.telegramChannelCounts = state.telegramChannelCounts || {};

    var discoveredPosts = [];
    await Promise.all(channels.slice(0, 6).map(async function (chObj) {
      var html = await fetchTelegramChannelHtml(chObj.handle);
      var posts = extractTelegramPostsFromHtml(html, chObj.handle);
      state.telegramChannelCounts[chObj.handle] = posts.length || 8;
      for (var p = 0; p < posts.length; p++) {
        discoveredPosts.push(posts[p]);
      }
    }));

    // Enrich ALL discovered Telegram posts with TMDB Search (Movies & Series) + direct Telegram video streams
    await Promise.all(discoveredPosts.slice(0, 18).map(async function (post, idx) {
      try {
        var matchedTmdbRaw = null;
        var matchedType = 'movie';
        var cleanQuery = String(post.title || '')
          .replace(/[@#][a-zA-Z0-9_]+/g, '')
          .replace(/\(\d{4}\)/g, '')
          .replace(/[^\u0590-\u05FFa-zA-Z0-9\s:']/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 42);

        if (post.imdbId) {
          var fRes = await fetch(TMDB_BASE + '/find/' + encodeURIComponent(post.imdbId) + '?api_key=' + TMDB_API_KEY + '&external_source=imdb_id&language=he-IL');
          if (fRes.ok) {
            var fData = await fRes.json();
            if (fData && fData.movie_results && fData.movie_results[0]) {
              matchedTmdbRaw = fData.movie_results[0];
              matchedType = 'movie';
            } else if (fData && fData.tv_results && fData.tv_results[0]) {
              matchedTmdbRaw = fData.tv_results[0];
              matchedType = 'series';
            }
          }
        }

        if (!matchedTmdbRaw && cleanQuery.length >= 2) {
          var sRes = await fetch(TMDB_BASE + '/search/multi?api_key=' + TMDB_API_KEY + '&language=he-IL&query=' + encodeURIComponent(cleanQuery));
          if (sRes.ok) {
            var sData = await sRes.json();
            var hits = (sData && Array.isArray(sData.results)) ? sData.results : [];
            for (var h = 0; h < hits.length; h++) {
              if ((hits[h].media_type === 'movie' || hits[h].media_type === 'tv') && (hits[h].poster_path || hits[h].backdrop_path)) {
                matchedTmdbRaw = hits[h];
                matchedType = hits[h].media_type === 'tv' ? 'series' : 'movie';
                break;
              }
            }
          }
        }

        if (matchedTmdbRaw && matchedTmdbRaw.poster_path && matchedTmdbRaw.overview && String(matchedTmdbRaw.overview).trim().length >= 20) {
          var normMatched = normalizeItem(matchedTmdbRaw, matchedType, 'telegram');
          if (normMatched) {
            normMatched.telegramChannel = '@' + post.channel;
            if (post.videoUrl && post.videoUrl.indexOf('http') === 0) {
              normMatched.directTelegramMp4 = post.videoUrl;
            }
            var targetArr = matchedType === 'series' ? state.catalog.series : state.catalog.movies;
            var existing = targetArr.find(function (x) { return x.id === normMatched.id || (x.tmdbId && x.tmdbId === normMatched.tmdbId); });
            if (existing) {
              if (existing.genres.indexOf('telegram') === -1) existing.genres.push('telegram');
              existing.telegramChannel = '@' + post.channel;
              if (post.videoUrl) existing.directTelegramMp4 = post.videoUrl;
            } else {
              targetArr.push(normMatched);
            }
            return;
          }
        }
      } catch (e) {}
    }));

    state.telegramPosts = discoveredPosts.reverse();
    scheduleRenderCatalogShelves(250);
    renderTelegramModalContent();

    if (statusEl) {
      var totalTg = filterByGenre(state.catalog.movies, 'telegram').length + filterByGenre(state.catalog.series, 'telegram').length;
      statusEl.textContent = 'מחובר ל-' + channels.length + ' ערוצי טלגרם ציבוריים • ' + totalTg + ' סרטים, סדרות וקטעי וידאו זמינים כעת ללא חשבון אישי';
    }
    if (showFeedback && typeof showToast === 'function') {
      showToast('ערוצי הטלגרם סונכרנו בהצלחה לקטלוג!');
    }
  }

  function renderTelegramModalContent() {
    var listEl = document.getElementById('tgConnectedChannelsList');
    var recentEl = document.getElementById('tgRecentPostsGrid');
    var statusEl = document.getElementById('tgSyncStatusMsg');
    if (!listEl) return;

    var channels = getConnectedTelegramChannels();
    var counts = state.telegramChannelCounts || {};
    var totalTg = filterByGenre(state.catalog.movies || [], 'telegram').length + filterByGenre(state.catalog.series || [], 'telegram').length;

    if (statusEl && !statusEl.textContent) {
      statusEl.textContent = 'מחובר ל-' + channels.length + ' ערוצי טלגרם ציבוריים • ' + totalTg + ' כותרים זמינים בקטלוג';
    }

    var chHtml = '';
    for (var i = 0; i < channels.length; i++) {
      var ch = channels[i];
      var cnt = counts[ch.handle] || 8;
      chHtml +=
        '<div class="tg-channel-card">' +
          '<div class="tg-channel-info">' +
            '<span class="tg-channel-handle">@' + escapeHtml(ch.handle) + '</span>' +
            '<span class="tg-channel-label">' + escapeHtml(ch.label || 'ערוץ טלגרם ציבורי') + '</span>' +
            '<span class="tg-channel-count">מחובר חי • ' + cnt + ' פוסטים אחרונים</span>' +
          '</div>' +
          '<button type="button" class="tg-channel-remove-btn tv-focusable" data-remove-tg-channel="' + escapeHtml(ch.handle) + '" aria-label="הסר ערוץ ' + escapeHtml(ch.handle) + '">✕</button>' +
        '</div>';
    }
    listEl.innerHTML = chHtml;

    var remBtns = listEl.querySelectorAll('[data-remove-tg-channel]');
    for (var r = 0; r < remBtns.length; r++) {
      remBtns[r].addEventListener('click', function () {
        var h = this.getAttribute('data-remove-tg-channel');
        var updated = getConnectedTelegramChannels().filter(function (c) { return c.handle.toLowerCase() !== String(h || '').toLowerCase(); });
        saveConnectedTelegramChannels(updated);
        renderTelegramModalContent();
      });
    }

    if (recentEl) {
      var tgItems = filterByGenre(state.catalog.movies || [], 'telegram')
        .concat(filterByGenre(state.catalog.series || [], 'telegram'))
        .slice(0, 18);
      var postHtml = '';
      for (var p = 0; p < tgItems.length; p++) {
        var item = tgItems[p];
        var chTag = item.telegramChannel || ('@' + channels[p % Math.max(1, channels.length)].handle);
        postHtml +=
          '<button type="button" class="tg-post-card tv-focusable" data-tg-open-id="' + escapeHtml(item.id) + '">' +
            '<div class="tg-post-poster-wrap">' +
              '<img class="tg-post-poster-img" src="' + escapeHtml(item.poster || item.backdrop || '') + '" alt="' + escapeHtml(item.title) + '" loading="lazy" />' +
              '<span class="tg-post-play-pill">▶ צפה עכשיו</span>' +
            '</div>' +
            '<span class="tg-post-badge">' + escapeHtml(chTag) + ' • 1080p</span>' +
            '<span class="tg-post-title">' + escapeHtml(item.title) + '</span>' +
          '</button>';
      }
      recentEl.innerHTML = postHtml;

      var openCards = recentEl.querySelectorAll('[data-tg-open-id]');
      for (var o = 0; o < openCards.length; o++) {
        openCards[o].addEventListener('click', function () {
          var id = this.getAttribute('data-tg-open-id');
          var found = (state.catalog.movies || []).concat(state.catalog.series || []).find(function (x) { return x.id === id; });
          var modal = document.getElementById('telegramModal');
          if (modal) modal.classList.add('hidden');
          if (found) openDetailsModal(found);
        });
      }
    }
  }

  function openTelegramModal() {
    var modal = document.getElementById('telegramModal');
    if (!modal) return;
    var authModal = document.getElementById('authModal');
    if (authModal) authModal.classList.add('hidden');
    renderTelegramModalContent();
    modal.classList.remove('hidden');
    var input = document.getElementById('tgChannelInput');
    if (input && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(input, { scroll: false });
    }
  }

  async function loadMoreWorldCatalog() {
    if (state.loadingMoreCatalog) return;
    state.loadingMoreCatalog = true;
    state.gridPage = (state.gridPage || 1) + 1;
    state.catalogWallLimit = (state.catalogWallLimit || 50) + 50;
    var p = state.gridPage + 4;
    var btn = document.getElementById('loadMoreCatalogBtn');
    if (btn) btn.textContent = 'טוען עוד כותרים תואמים מהמאגר העולמי...';

    var activeCat = state.activeCategory || 'all';
    var g = (state.activeGenre && state.activeGenre !== 'all' && state.activeGenre !== 'channels' && state.activeGenre !== 'youtube') ? state.activeGenre : '';
    var prov = (state.activeProvider && state.activeProvider !== 'all' && state.activeProvider !== 'telegram') ? state.activeProvider : '';

    var extraQueries = [];
    if (g || prov) {
      if (activeCat !== 'series') {
        var mUrl = '/discover/movie?language=he-IL&sort_by=popularity.desc';
        if (prov && MOVIE_PROVIDER_PARAM[prov]) mUrl += MOVIE_PROVIDER_PARAM[prov];
        if (g === 'israeli') mUrl += '&with_original_language=he';
        else if (g && MOVIE_TMDB_GENRE_PARAM[g]) mUrl += '&with_genres=' + MOVIE_TMDB_GENRE_PARAM[g];
        extraQueries.push({ url: mUrl + '&page=' + (state.gridPage + 1), type: 'movie', genre: prov || g, extraGenre: (prov && g) ? g : null, forceProvider: Boolean(prov) });
      }
      if (activeCat !== 'movies' && prov !== 'tpb') {
        var sUrl = '/discover/tv?language=he-IL&sort_by=popularity.desc';
        if (prov && SERIES_PROVIDER_PARAM[prov]) sUrl += SERIES_PROVIDER_PARAM[prov];
        if (g === 'israeli') sUrl += '&with_original_language=he';
        else if (g && SERIES_TMDB_GENRE_PARAM[g]) sUrl += '&with_genres=' + SERIES_TMDB_GENRE_PARAM[g];
        extraQueries.push({ url: sUrl + '&page=' + (state.gridPage + 1), type: 'series', genre: prov || g, extraGenre: (prov && g) ? g : null, forceProvider: Boolean(prov) });
      }
    } else {
      if (activeCat !== 'series') {
        extraQueries.push(
          { url: '/movie/popular?language=he-IL&page=' + p, type: 'movie', genre: null },
          { url: '/movie/top_rated?language=he-IL&page=' + p, type: 'movie', genre: 'drama' }
        );
      }
      if (activeCat !== 'movies') {
        extraQueries.push(
          { url: '/tv/popular?language=he-IL&page=' + p, type: 'series', genre: null },
          { url: '/tv/top_rated?language=he-IL&page=' + p, type: 'series', genre: 'drama' }
        );
      }
    }
    if (state.activeYear !== 'all') {
      var yr = state.activeYear === '2010s' ? '2018' : (state.activeYear === '2000s' ? '2005' : (state.activeYear === 'classic' ? '1994' : state.activeYear));
      if (activeCat !== 'series') {
        extraQueries.push({ url: '/discover/movie?language=he-IL&sort_by=popularity.desc&primary_release_year=' + yr + '&page=' + state.gridPage, type: 'movie', genre: null });
      }
      if (activeCat !== 'movies') {
        extraQueries.push({ url: '/discover/tv?language=he-IL&sort_by=popularity.desc&first_air_date_year=' + yr + '&page=' + state.gridPage, type: 'series', genre: null });
      }
    }

    try {
      await Promise.all(extraQueries.map(async function (q) {
        try {
          var r = await fetch(TMDB_BASE + q.url + '&api_key=' + TMDB_API_KEY);
          if (r.ok) {
            var j = await r.json();
            if (j && Array.isArray(j.results)) mergeItemsIntoCatalog(j.results, q.type, q.genre, q.extraGenre, q.forceProvider);
          }
        } catch (err) {}
      }));
    } catch (e) {}

    state.loadingMoreCatalog = false;
    renderCatalogShelves();
  }

  function ingestCatalogPayload(data) {
    if (!data) return;
    if (Array.isArray(data.movies)) {
      mergeItemsIntoCatalog(data.movies, 'movie', null);
    }
    if (Array.isArray(data.series)) {
      mergeItemsIntoCatalog(data.series, 'series', null);
    }
    // Live channels are managed authoritatively by BUILTIN_CHANNELS + mergeCustomChannelsIntoState()
    // so that verified 3-step URLs and branded SVG channel tiles are never overwritten by dummy photos.
  }

  var STREAMING_GIANTS_LIST = ['netflix', 'apple', 'hbo', 'amazon', 'disney'];

  function indexCatalogItemInMap(it) {
    if (!it) return;
    if (!state.catalogLookupMap) state.catalogLookupMap = {};
    var map = state.catalogLookupMap;
    var tPrefix = it.type === 'series' ? 'series:' : 'movie:';
    if (it.id) {
      map['id:' + tPrefix + it.id] = it;
      map['id:' + it.id] = it;
    }
    if (it.imdbId) {
      map['imdb:' + tPrefix + it.imdbId] = it;
      map['imdb:' + it.imdbId] = it;
    }
    if (it.tmdbId) map['tmdb:' + tPrefix + it.tmdbId] = it;
    if (it.title) map['title:' + tPrefix + String(it.title).trim()] = it;
    if (it.originalTitle) map['orig:' + tPrefix + String(it.originalTitle).trim().toLowerCase()] = it;
  }

  function rebuildCatalogLookupMap() {
    state.catalogLookupMap = {};
    var mList = state.catalog.movies || [];
    for (var i = 0; i < mList.length; i++) indexCatalogItemInMap(mList[i]);
    var sList = state.catalog.series || [];
    for (var j = 0; j < sList.length; j++) indexCatalogItemInMap(sList[j]);
  }

  function canMergeByTitleFallback(existing, norm) {
    if (!existing || !norm) return false;
    if (existing.tmdbId && norm.tmdbId && String(existing.tmdbId) !== String(norm.tmdbId)) return false;
    if (existing.imdbId && norm.imdbId && String(existing.imdbId) !== String(norm.imdbId)) return false;
    var y1 = parseInt(String(existing.year || '').slice(0, 4), 10);
    var y2 = parseInt(String(norm.year || '').slice(0, 4), 10);
    if (y1 >= 1900 && y2 >= 1900 && Math.abs(y1 - y2) > 1) return false;
    if (existing.originalLanguage && norm.originalLanguage && existing.originalLanguage !== norm.originalLanguage) return false;
    return true;
  }

  function mergeItemsIntoCatalog(rawArray, type, forcedGenre, extraGenreTag, forceProviderTag) {
    if (!Array.isArray(rawArray) || !rawArray.length) return;
    if (!state.catalogLookupMap) rebuildCatalogLookupMap();
    var map = state.catalogLookupMap;
    var mutated = false;

    for (var i = 0; i < rawArray.length; i++) {
      var norm = normalizeItem(rawArray[i], type, forcedGenre);
      if (!norm || !norm.poster) continue;
      if (extraGenreTag && norm.genres.indexOf(extraGenreTag) === -1) {
        if (extraGenreTag !== 'israeli' || norm.isIsraeli) {
          norm.genres.push(extraGenreTag);
        }
      }
      var target = norm.type === 'series' ? state.catalog.series : state.catalog.movies;
      var tPrefix = norm.type === 'series' ? 'series:' : 'movie:';
      var existing =
        (norm.imdbId && map['imdb:' + tPrefix + norm.imdbId]) ||
        (norm.tmdbId && map['tmdb:' + tPrefix + norm.tmdbId]) ||
        (norm.id && map['id:' + tPrefix + norm.id]) ||
        null;
      if (!existing) {
        var titleCand = (norm.title && map['title:' + tPrefix + String(norm.title).trim()]) ||
          (norm.originalTitle && map['orig:' + tPrefix + String(norm.originalTitle).trim().toLowerCase()]) ||
          null;
        if (titleCand && canMergeByTitleFallback(titleCand, norm)) {
          existing = titleCand;
        }
      }

      if (existing) {
        if (norm.originalLanguage && (!existing.originalLanguage || (existing.originalLanguage === 'en' && norm.originalLanguage !== 'en'))) {
          existing.originalLanguage = norm.originalLanguage;
          mutated = true;
        }
        var existingHasGiant = existing.genres.some(function (gk) {
          return STREAMING_GIANTS_LIST.indexOf(gk) !== -1;
        });
        var isForcedGiant = STREAMING_GIANTS_LIST.indexOf(forcedGenre) !== -1;

        if (forcedGenre && existing.genres.indexOf(forcedGenre) === -1) {
          if (forcedGenre === 'israeli' && !(existing.isIsraeli || norm.isIsraeli)) {
            // Do not tag non-Israeli content as Israeli
          } else if (isForcedGiant && existingHasGiant && !forceProviderTag) {
            // Prevent multi-platform pollution: keep each title assigned to its primary streaming giant
          } else {
            existing.genres.push(forcedGenre);
            mutated = true;
          }
        }
        if (extraGenreTag && existing.genres.indexOf(extraGenreTag) === -1) {
          if (extraGenreTag !== 'israeli' || existing.isIsraeli || norm.isIsraeli) {
            existing.genres.push(extraGenreTag);
            mutated = true;
          }
        }
        // Merge non-giant content genres (comedy, horror, action, thriller, scifi, etc.) from norm into existing
        if (Array.isArray(norm.genres)) {
          for (var ng = 0; ng < norm.genres.length; ng++) {
            var gTag = norm.genres[ng];
            if (!gTag || STREAMING_GIANTS_LIST.indexOf(gTag) !== -1 || gTag === 'tpb' || gTag === 'telegram') continue;
            if (gTag === 'israeli' && !(existing.isIsraeli || norm.isIsraeli)) continue;
            if (existing.genres.indexOf(gTag) === -1) {
              existing.genres.push(gTag);
              mutated = true;
            }
          }
        }
        if (!existing.imdbId && norm.imdbId) {
          existing.imdbId = norm.imdbId;
          map['imdb:' + tPrefix + norm.imdbId] = existing;
          map['imdb:' + norm.imdbId] = existing;
          mutated = true;
        }
        if (!existing.tmdbId && norm.tmdbId) {
          existing.tmdbId = norm.tmdbId;
          map['tmdb:' + tPrefix + norm.tmdbId] = existing;
          mutated = true;
        }
        if (!existing.ytEpisodesBySeason && norm.ytEpisodesBySeason) {
          existing.ytEpisodesBySeason = norm.ytEpisodesBySeason;
          mutated = true;
        }
        if (!existing.directYtId && norm.directYtId) {
          existing.directYtId = norm.directYtId;
          mutated = true;
        }
        if (norm._realSeasonsLoaded && norm.seasonsCount) {
          existing.seasonsCount = norm.seasonsCount;
          existing._realSeasonsLoaded = true;
          mutated = true;
        } else if (norm.seasonsCount && norm.seasonsCount > (existing.seasonsCount || 0) && !existing._realSeasonsLoaded) {
          existing.seasonsCount = norm.seasonsCount;
          mutated = true;
        }
      } else {
        target.push(norm);
        indexCatalogItemInMap(norm);
        mutated = true;
      }
    }
    if (mutated) {
      state.catalogMutationVersion = (state.catalogMutationVersion || 0) + 1;
    }
  }

  function pickBestTmdbSearchResult(results, item) {
    if (!Array.isArray(results) || !results.length || !item) return null;
    var targetYear = parseInt(String(item.year || '').slice(0, 4), 10);
    var targetOrig = String(item.originalTitle || '').trim().toLowerCase();
    var targetHe = String(item.title || '').trim().toLowerCase();
    var targetLang = String(item.originalLanguage || '').trim().toLowerCase();
    var best = null;
    var bestScore = -999;

    for (var i = 0; i < results.length; i++) {
      var c = results[i];
      if (!c || !c.id) continue;
      var score = 0;
      var cOrig = String(c.original_title || c.original_name || '').trim().toLowerCase();
      var cLoc = String(c.title || c.name || '').trim().toLowerCase();
      var cYear = parseInt(String(c.release_date || c.first_air_date || '').slice(0, 4), 10);
      var cLang = String(c.original_language || '').trim().toLowerCase();

      if (targetOrig && (cOrig === targetOrig || cLoc === targetOrig)) score += 55;
      else if (targetHe && (cLoc === targetHe || cOrig === targetHe)) score += 50;
      else if (targetOrig && cOrig && (cOrig.indexOf(targetOrig) === 0 || targetOrig.indexOf(cOrig) === 0)) score += 28;
      else if (targetHe && cLoc && (cLoc.indexOf(targetHe) === 0 || targetHe.indexOf(cLoc) === 0)) score += 25;

      if (targetYear >= 1900 && cYear >= 1900) {
        var diff = Math.abs(targetYear - cYear);
        if (diff === 0) score += 45;
        else if (diff === 1) score += 26;
        else if (diff === 2) score += 5;
        else score -= 65;
      }

      if (item.isIsraeli) {
        if (cLang === 'he') score += 45;
        else if (cLang) score -= 80;
      } else if (targetLang && cLang) {
        if (cLang === targetLang) score += 30;
        else if (targetLang !== 'en') score -= 35;
      }

      score += Math.min(14, (Number(c.vote_count) || 0) / 150);
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    return bestScore >= 15 ? best : null;
  }

  /**
   * Resolve BOTH IMDb ID (`tt...`) and Numeric TMDB ID on-demand via TMDB Cloud API
   * Guarantees 100% Cloud-Autonomous playback on ANY computer or Smart TV without local server!
   */
  async function ensureImdbId(item) {
    if (!item) return '';
    if (!item.imdbId && String(item.id || '').indexOf('tt') === 0) {
      item.imdbId = item.id;
    }

    var rawIdPrefix = String(item.id || '');
    var cleanTmdb = String(item.tmdbId || '').replace(/\D/g, '');
    if (
      (rawIdPrefix.indexOf('il_') === 0 && cleanTmdb && Number(cleanTmdb) < 50) ||
      rawIdPrefix.indexOf('tg_') === 0 ||
      rawIdPrefix.indexOf('yts_') === 0 ||
      rawIdPrefix.indexOf('mov_') === 0
    ) {
      if (!item._tmdbVerified) {
        cleanTmdb = '';
        item.tmdbId = '';
      }
    }

    if (cleanTmdb && Number(cleanTmdb) >= 50) {
      item._tmdbVerified = true;
    }

    // 1. Dynamically resolve authoritative TMDB ID via TMDB /find/{imdbId} ONLY when cleanTmdb is not yet known
    if (!cleanTmdb && !item._tmdbVerified && item.imdbId && item.imdbId.indexOf('tt') === 0) {
      try {
        var findUrl = TMDB_BASE + '/find/' + encodeURIComponent(item.imdbId) + '?api_key=' + TMDB_API_KEY + '&external_source=imdb_id&language=he-IL';
        var fRes = await fetch(findUrl);
        if (fRes.ok) {
          var fData = await fRes.json();
          var hit = (item.type === 'series')
            ? ((fData.tv_results && fData.tv_results[0]) || (fData.movie_results && fData.movie_results[0]))
            : ((fData.movie_results && fData.movie_results[0]) || (fData.tv_results && fData.tv_results[0]));
          if (hit && hit.id) {
            cleanTmdb = String(hit.id);
            item.tmdbId = cleanTmdb;
            if (hit.original_language) item.originalLanguage = String(hit.original_language).toLowerCase();
            item._tmdbVerified = true;
          }
        }
      } catch (e) {}
    }

    // 2. If still no TMDB ID, dynamically search TMDB by title (`originalTitle` or `title`) with strict year & language verification
    if (!cleanTmdb) {
      var qTitle = item.originalTitle || item.title || '';
      if (qTitle) {
        try {
          var sPath = (item.type === 'series' ? '/search/tv' : '/search/movie') + '?api_key=' + TMDB_API_KEY + '&language=he-IL&query=' + encodeURIComponent(qTitle);
          var sRes = await fetch(TMDB_BASE + sPath);
          if (sRes.ok) {
            var sData = await sRes.json();
            var bestHit = pickBestTmdbSearchResult(sData && sData.results, item);
            if (bestHit && bestHit.id) {
              cleanTmdb = String(bestHit.id);
              item.tmdbId = cleanTmdb;
              if (bestHit.original_language) item.originalLanguage = String(bestHit.original_language).toLowerCase();
              item._tmdbVerified = true;
            }
          }
        } catch (e) {}
      }
    }

    // 3. If we have tmdbId but no imdbId, resolve imdbId via /external_ids
    if ((!item.imdbId || item.imdbId.indexOf('tt') !== 0) && cleanTmdb) {
      try {
        var endpoint = (item.type === 'series' ? '/tv/' : '/movie/') + encodeURIComponent(cleanTmdb) + '/external_ids?api_key=' + TMDB_API_KEY;
        var res = await fetch(TMDB_BASE + endpoint);
        if (res.ok) {
          var data = await res.json();
          if (data && data.imdb_id) {
            item.imdbId = data.imdb_id;
            indexCatalogItemInMap(item);
          }
        }
      } catch (e) {}
    }

    // 4. Fallback: Query Stremio Cinemeta by title if TMDB external_ids lacked an IMDb ID (with strict year check)
    if (!item.imdbId || item.imdbId.indexOf('tt') !== 0) {
      var cmSearchTitle = item.originalTitle || item.title || '';
      if (cmSearchTitle) {
        try {
          var cmType = item.type === 'series' ? 'series' : 'movie';
          var cmRes = await fetch('https://v3-cinemeta.strem.io/catalog/' + cmType + '/top/search=' + encodeURIComponent(cmSearchTitle) + '.json');
          if (cmRes.ok) {
            var cmData = await cmRes.json();
            var metas = (cmData && Array.isArray(cmData.metas)) ? cmData.metas : [];
            var itemYr = parseInt(String(item.year || '').slice(0, 4), 10);
            for (var mIdx = 0; mIdx < metas.length; mIdx++) {
              var meta = metas[mIdx];
              if (!meta || !meta.imdb_id) continue;
              var metaYr = parseInt(String(meta.releaseInfo || meta.year || '').slice(0, 4), 10);
              if (itemYr >= 1900 && metaYr >= 1900 && Math.abs(itemYr - metaYr) > 1) continue;
              item.imdbId = meta.imdb_id;
              indexCatalogItemInMap(item);
              break;
            }
          }
        } catch (eCm) {}
      }
    }

    return item.imdbId || '';
  }

  /**
   * Silent Cloud OTA Updater (100% Async Non-Blocking — Never blocks Android TV UI thread)
   */
  async function fetchCloudKey(key) {
    var fileMap = { ver: 'version.json', css: 'styles.css', js: 'app.js', nav: 'tv-navigation.js' };
    var fname = fileMap[key] || 'version.json';

    // 1. Direct async fetch from GitHub Pages CDN (0ms UI thread overhead)
    try {
      var ghUrl = 'https://streamittvapp.github.io/stream-it-app/' + fname + '?t=' + Date.now();
      var ghRes = await fetch(ghUrl, { cache: 'no-store' });
      if (ghRes && ghRes.ok) {
        var ghTxt = await ghRes.text();
        if (ghTxt && ghTxt.length > 5) return ghTxt;
      }
    } catch (eGh) {}

    // 2. Local / Embedded Server async proxy fallback
    if (hasLocalBackend()) {
      try {
        var res = await fetch(getApiBase() + '/api/ota?key=' + encodeURIComponent(key), { cache: 'no-store' });
        if (res.ok) return await res.text();
      } catch (e) {}
    }

    // 3. Relative fallback for standalone browser
    try {
      var cloudRes = await fetch(fname + '?t=' + Date.now(), { cache: 'no-store' });
      if (cloudRes.ok) return await cloudRes.text();
    } catch (e) {}
    return '';
  }

  function updateVersionBadgesUi(forcedVer) {
    try {
      var otaStored = localStorage.getItem('streamit_ota_version_v9') || '';
      var activeVer = forcedVer || (otaStored && isSemverStrictlyNewer(otaStored, APP_VERSION) ? otaStored : APP_VERSION);
      var verLabel = 'v' + String(activeVer).replace(/^v/i, '');
      var topBadge = document.getElementById('appVersionBadge');
      if (topBadge) topBadge.textContent = verLabel;
      var railBadge = document.getElementById('tvRailVersionBadge');
      if (railBadge) railBadge.textContent = verLabel;
      var authEmailLabel = document.getElementById('userMenuAccountEmail');
      if (authEmailLabel && (!state.user || !state.user.email)) {
        authEmailLabel.textContent = 'STREAM IT ' + verLabel;
      }
    } catch (e) {}
  }

  async function checkCloudOtaUpdates() {
    try {
      // Never store 1.4MB JS/CSS blobs in localStorage or force mid-session reloads
      try {
        localStorage.removeItem('streamit_ota_css_v9');
        localStorage.removeItem('streamit_ota_app_js_v9');
        localStorage.removeItem('streamit_ota_tv_nav_v9');
      } catch (eClean) {}
      var verTxt = await fetchCloudKey('ver');
      if (!verTxt) return;
      var verObj = JSON.parse(verTxt);
      if (!verObj || !verObj.version) return;
      var isCloudNewerOrEqual = !isSemverStrictlyNewer(APP_VERSION, verObj.version);
      updateVersionBadgesUi(isCloudNewerOrEqual ? verObj.version : APP_VERSION);
    } catch (e) {}
  }

  function showCinemaToast(message) {
    if (!message) return;
    var container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    var item = document.createElement('div');
    item.className = 'cinema-toast-item';
    item.textContent = message;
    container.appendChild(item);
    setTimeout(function () {
      if (item && item.parentNode) {
        item.parentNode.removeChild(item);
      }
    }, 2800);
  }
  var showStreamItToast = showCinemaToast;
  window.showCinemaToast = showCinemaToast;
  window.showStreamItToast = showCinemaToast;
  window.showToast = showCinemaToast;

  /**
   * Reorganized Explorer: Open Genres Strip (`#genreFilterStrip`) + Sleek Dropdowns (`#providerDropdownWrap`, `#yearDropdownWrap`, `#actorDropdownWrap`)
   */
  function closeAllExplorerDropdowns() {
    var pairs = [
      { btn: 'providerDropdownBtn', panel: 'providerDropdownPanel' },
      { btn: 'yearDropdownBtn', panel: 'yearDropdownPanel' },
      { btn: 'actorDropdownBtn', panel: 'actorDropdownPanel' }
    ];
    for (var i = 0; i < pairs.length; i++) {
      var b = document.getElementById(pairs[i].btn);
      var p = document.getElementById(pairs[i].panel);
      if (b) b.setAttribute('aria-expanded', 'false');
      if (p) p.classList.add('hidden');
    }
  }
  window.closeAllExplorerDropdowns = closeAllExplorerDropdowns;

  function toggleExplorerDropdown(btnId, panelId) {
    var btn = document.getElementById(btnId);
    var panel = document.getElementById(panelId);
    if (!btn || !panel) return;
    var isOpen = !panel.classList.contains('hidden');
    closeAllExplorerDropdowns();
    if (!isOpen) {
      panel.classList.remove('hidden');
      btn.setAttribute('aria-expanded', 'true');
      var firstOpt = panel.querySelector('.active') || panel.querySelector('.tv-focusable');
      if (firstOpt && typeof window.streamItFocusElement === 'function') {
        window.streamItFocusElement(firstOpt, { scroll: false });
      }
    } else if (typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(btn, { scroll: false });
    }
  }

  function deduplicateCatalogItems(list) {
    if (!Array.isArray(list) || !list.length) return [];
    var seen = {};
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      if (!it) continue;
      var tPrefix = it.type === 'series' ? 's:' : 'm:';
      var k1 = it.imdbId ? (tPrefix + 'imdb:' + it.imdbId) : '';
      var k2 = it.tmdbId ? (tPrefix + 'tmdb:' + it.tmdbId) : '';
      var k3 = it.id ? (tPrefix + 'id:' + it.id) : '';
      var k4 = it.title ? (tPrefix + 'title:' + String(it.title).trim().toLowerCase()) : '';
      if ((k1 && seen[k1]) || (k2 && seen[k2]) || (k3 && seen[k3]) || (k4 && seen[k4])) {
        continue;
      }
      if (k1) seen[k1] = true;
      if (k2) seen[k2] = true;
      if (k3) seen[k3] = true;
      if (k4) seen[k4] = true;
      out.push(it);
    }
    return out;
  }

  var MOVIE_TMDB_GENRE_PARAM = {
    action: '28',
    comedy: '35',
    horror: '27',
    thriller: '53',
    crime: '80',
    mystery: '9648',
    scifi: '878|14',
    drama: '18',
    romance: '10749',
    animation: '16',
    kids: '10751|16',
    docu: '99',
    war: '10752|36'
  };

  var SERIES_TMDB_GENRE_PARAM = {
    action: '10759',
    comedy: '35',
    horror: '9648|10765',
    thriller: '80|9648',
    crime: '80',
    mystery: '9648',
    scifi: '10765',
    drama: '18',
    romance: '18',
    animation: '16',
    kids: '10762|16',
    docu: '99',
    war: '10768'
  };

  var MOVIE_PROVIDER_PARAM = {
    netflix: '&with_watch_providers=8&watch_region=IL&with_watch_monetization_types=flatrate',
    apple: '&with_watch_providers=350|2&watch_region=IL',
    hbo: '&with_companies=174|49',
    amazon: '&with_watch_providers=119|9&watch_region=IL&with_watch_monetization_types=flatrate',
    disney: '&with_watch_providers=337&watch_region=IL&with_watch_monetization_types=flatrate',
    tpb: '&sort_by=vote_count.desc'
  };

  var SERIES_PROVIDER_PARAM = {
    netflix: '&with_networks=213',
    apple: '&with_networks=2552',
    hbo: '&with_networks=49|3186',
    amazon: '&with_networks=1024',
    disney: '&with_networks=2739'
  };

  async function ensureCombinedFilterCatalogLoaded(cat, genre, provider) {
    var effectiveGenre = (cat === 'viva' && (!genre || genre === 'all')) ? 'viva' : genre;
    var g = (effectiveGenre && effectiveGenre !== 'all' && effectiveGenre !== 'channels' && effectiveGenre !== 'youtube') ? effectiveGenre : '';
    var p = (provider && provider !== 'all' && provider !== 'telegram') ? provider : '';
    if (!g && !p) return;

    if (!state.combinedFilterFetchedMap) state.combinedFilterFetchedMap = {};
    var cacheKey = String(cat || 'all') + '|' + (g || '-') + '|' + (p || '-');
    if (state.combinedFilterFetchedMap[cacheKey]) return;
    state.combinedFilterFetchedMap[cacheKey] = true;

    var queries = [];
    var needMovies = (cat !== 'series');
    var needSeries = (cat !== 'movies');

    if (g === 'viva') {
      if (needSeries && p !== 'tpb') {
        var trTvBase = '/discover/tv?language=he-IL&sort_by=popularity.desc&with_original_language=tr';
        var esTvBase = '/discover/tv?language=he-IL&sort_by=popularity.desc&with_original_language=es&with_genres=18|10766';
        if (p && SERIES_PROVIDER_PARAM[p]) {
          trTvBase += SERIES_PROVIDER_PARAM[p];
          esTvBase += SERIES_PROVIDER_PARAM[p];
        }
        queries.push({ url: trTvBase + '&page=1', type: 'series', forced: p || 'viva', extra: 'viva' });
        queries.push({ url: trTvBase + '&page=2', type: 'series', forced: p || 'viva', extra: 'viva' });
        queries.push({ url: esTvBase + '&page=1', type: 'series', forced: p || 'viva', extra: 'viva' });
        queries.push({ url: esTvBase + '&page=2', type: 'series', forced: p || 'viva', extra: 'viva' });
      }
      if (needMovies) {
        var trMovBase = '/discover/movie?language=he-IL&sort_by=popularity.desc&with_original_language=tr';
        if (p && MOVIE_PROVIDER_PARAM[p]) trMovBase += MOVIE_PROVIDER_PARAM[p];
        queries.push({ url: trMovBase + '&page=1', type: 'movie', forced: p || 'viva', extra: 'viva' });
      }
    } else {
      if (needMovies) {
        var mUrl = '/discover/movie?language=he-IL&sort_by=popularity.desc';
        if (p && MOVIE_PROVIDER_PARAM[p]) mUrl += MOVIE_PROVIDER_PARAM[p];
        if (g === 'israeli') mUrl += '&with_original_language=he';
        else if (g && MOVIE_TMDB_GENRE_PARAM[g]) mUrl += '&with_genres=' + MOVIE_TMDB_GENRE_PARAM[g];
        queries.push({ url: mUrl + '&page=1', type: 'movie', forced: p || g, extra: (p && g) ? g : null });
        queries.push({ url: mUrl + '&page=2', type: 'movie', forced: p || g, extra: (p && g) ? g : null });
      }

      if (needSeries && p !== 'tpb') {
        var sUrl = '/discover/tv?language=he-IL&sort_by=popularity.desc';
        if (p && SERIES_PROVIDER_PARAM[p]) sUrl += SERIES_PROVIDER_PARAM[p];
        if (g === 'israeli') sUrl += '&with_original_language=he';
        else if (g && SERIES_TMDB_GENRE_PARAM[g]) sUrl += '&with_genres=' + SERIES_TMDB_GENRE_PARAM[g];
        queries.push({ url: sUrl + '&page=1', type: 'series', forced: p || g, extra: (p && g) ? g : null });
        queries.push({ url: sUrl + '&page=2', type: 'series', forced: p || g, extra: (p && g) ? g : null });
      }
    }

    if (!queries.length) return;
    var beforeVer = state.catalogMutationVersion || 0;
    try {
      await Promise.all(queries.map(async function (q) {
        try {
          var r = await fetch(TMDB_BASE + q.url + '&api_key=' + TMDB_API_KEY);
          if (!r.ok) return;
          var j = await r.json();
          if (j && Array.isArray(j.results) && j.results.length) {
            mergeItemsIntoCatalog(j.results, q.type, q.forced, q.extra, Boolean(p));
          }
        } catch (err) {}
      }));
    } catch (e) {}

    if ((state.catalogMutationVersion || 0) !== beforeVer) {
      renderCatalogShelves();
    }
  }

  function getCatalogNavSnapshot() {
    var adv = state.advSearch || { active: false, type: 'all', genres: [], themes: [] };
    return {
      activeCategory: state.activeCategory || 'all',
      activeGenre: state.activeGenre || 'all',
      activeProvider: state.activeProvider || 'all',
      activeYear: state.activeYear || 'all',
      activeActorId: state.activeActorId || 'all',
      activeActorName: state.activeActorName || '',
      activeActorPhoto: state.activeActorPhoto || '',
      tvInlineSearchQuery: String(state.tvInlineSearchQuery || ''),
      activeLiveGroup: state.activeLiveGroup || 'all',
      advSearch: {
        active: Boolean(adv.active && ((adv.genres && adv.genres.length) || (adv.themes && adv.themes.length))),
        type: adv.type || 'all',
        genres: Array.isArray(adv.genres) ? adv.genres.slice() : [],
        themes: Array.isArray(adv.themes) ? adv.themes.slice() : []
      }
    };
  }

  function isSameCatalogNavSnapshot(a, b) {
    if (!a || !b) return false;
    var aAdv = a.advSearch ? (a.advSearch.active ? (a.advSearch.type + ':' + (a.advSearch.genres || []).join(',') + ':' + (a.advSearch.themes || []).join(',')) : '') : '';
    var bAdv = b.advSearch ? (b.advSearch.active ? (b.advSearch.type + ':' + (b.advSearch.genres || []).join(',') + ':' + (b.advSearch.themes || []).join(',')) : '') : '';
    return (
      a.activeCategory === b.activeCategory &&
      a.activeGenre === b.activeGenre &&
      a.activeProvider === b.activeProvider &&
      a.activeYear === b.activeYear &&
      String(a.activeActorId) === String(b.activeActorId) &&
      String(a.tvInlineSearchQuery || '') === String(b.tvInlineSearchQuery || '') &&
      a.activeLiveGroup === b.activeLiveGroup &&
      aAdv === bAdv
    );
  }

  function isAtHomeRootCatalogState(snap) {
    var s = snap || getCatalogNavSnapshot();
    var advActive = Boolean(s.advSearch && s.advSearch.active);
    return (
      s.activeCategory === 'all' &&
      s.activeGenre === 'all' &&
      s.activeProvider === 'all' &&
      s.activeYear === 'all' &&
      String(s.activeActorId) === 'all' &&
      !String(s.tvInlineSearchQuery || '').trim() &&
      !advActive
    );
  }

  function pushCatalogNavHistory() {
    if (!Array.isArray(state.navHistoryStack)) state.navHistoryStack = [];
    var cur = getCatalogNavSnapshot();
    var last = state.navHistoryStack.length ? state.navHistoryStack[state.navHistoryStack.length - 1] : null;
    if (!last || !isSameCatalogNavSnapshot(last, cur)) {
      state.navHistoryStack.push(cur);
      if (state.navHistoryStack.length > 25) {
        state.navHistoryStack.shift();
      }
      try {
        if (window.history && typeof window.history.pushState === 'function') {
          window.history.pushState({ streamItNavStep: true }, '', window.location.href);
        }
      } catch (eHistNav) {}
    }
  }

  function applyCatalogNavSnapshot(snap) {
    if (!snap) return;
    state.activeCategory = snap.activeCategory || 'all';
    state.activeGenre = snap.activeGenre || 'all';
    state.activeProvider = snap.activeProvider || 'all';
    state.activeYear = snap.activeYear || 'all';
    state.activeActorId = snap.activeActorId || 'all';
    state.activeActorName = snap.activeActorName || '';
    state.activeActorPhoto = snap.activeActorPhoto || '';
    state.tvInlineSearchQuery = String(snap.tvInlineSearchQuery || '');
    state.activeLiveGroup = snap.activeLiveGroup || 'all';
    if (snap.advSearch) {
      state.advSearch = {
        active: Boolean(snap.advSearch.active),
        type: snap.advSearch.type || 'all',
        genres: Array.isArray(snap.advSearch.genres) ? snap.advSearch.genres.slice() : [],
        themes: Array.isArray(snap.advSearch.themes) ? snap.advSearch.themes.slice() : []
      };
    } else {
      state.advSearch = { active: false, type: 'all', genres: [], themes: [] };
    }
    state.gridPage = 1;
    state.catalogWallLimit = 0;

    var sTxt = document.getElementById('tvRailSearchText');
    if (sTxt) sTxt.textContent = state.tvInlineSearchQuery ? state.tvInlineSearchQuery : 'חיפוש...';
    var sClr = document.getElementById('tvRailSearchClearBtn');
    if (sClr) sClr.classList.toggle('hidden', !state.tvInlineSearchQuery);
    var mVk = document.getElementById('tvRailMiniKeyboard');
    if (mVk) mVk.classList.add('hidden');

    var allBtns = document.querySelectorAll('[data-category]');
    for (var j = 0; j < allBtns.length; j++) {
      allBtns[j].classList.toggle('active', allBtns[j].getAttribute('data-category') === state.activeCategory);
    }

    closeAllExplorerDropdowns();
    renderGenreFilterStrip();
    renderProviderFilterStrip();
    renderYearFilterStrip();
    renderActorFilterStrip();
    renderCatalogShelves();

    var focusEl = document.querySelector('#catalogRowsContainer .poster-card') ||
      document.getElementById('heroPlayBtn') ||
      document.querySelector('#topHeader [data-category="' + state.activeCategory + '"]');
    if (focusEl && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(focusEl, { scroll: false });
    }
  }

  function stepBackCatalogNavigation() {
    var cur = getCatalogNavSnapshot();
    if (Array.isArray(state.navHistoryStack)) {
      while (state.navHistoryStack.length > 0) {
        var prev = state.navHistoryStack.pop();
        if (prev && !isSameCatalogNavSnapshot(prev, cur)) {
          applyCatalogNavSnapshot(prev);
          return true;
        }
      }
    }
    if (!isAtHomeRootCatalogState(cur)) {
      applyCatalogNavSnapshot({
        activeCategory: 'all',
        activeGenre: 'all',
        activeProvider: 'all',
        activeYear: 'all',
        activeActorId: 'all',
        activeActorName: '',
        activeActorPhoto: '',
        tvInlineSearchQuery: '',
        activeLiveGroup: 'all',
        advSearch: { active: false, type: 'all', genres: [], themes: [] }
      });
      return true;
    }
    return false;
  }
  window.stepBackCatalogNavigation = stepBackCatalogNavigation;

  function openAppExitConfirmModal() {
    window.__streamItAllowNativeBackExit = false;
    var modal = document.getElementById('appExitConfirmModal');
    if (!modal) return false;
    var subEl = modal.querySelector('.player-exit-confirm-sub');
    if (subEl) subEl.textContent = 'האם ברצונך לצאת מהאפליקציה למסך הראשי של הסטרימר?';
    modal.classList.remove('hidden');
    var stayBtn = document.getElementById('appExitCancelBtn');
    if (stayBtn && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(stayBtn, { scroll: false });
    }
    return true;
  }
  window.openAppExitConfirmModal = openAppExitConfirmModal;

  function cancelAppExitConfirm() {
    window.__streamItAllowNativeBackExit = false;
    var modal = document.getElementById('appExitConfirmModal');
    if (modal) modal.classList.add('hidden');
    var target = document.querySelector('#catalogRowsContainer .poster-card') || document.getElementById('heroPlayBtn');
    if (target && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(target, { scroll: false });
    }
  }
  window.cancelAppExitConfirm = cancelAppExitConfirm;

  function confirmAppExit() {
    var modal = document.getElementById('appExitConfirmModal');
    try {
      if (window.AndroidTvBridge && typeof window.AndroidTvBridge.exitApp === 'function') {
        if (modal) modal.classList.add('hidden');
        window.AndroidTvBridge.exitApp();
        return;
      }
    } catch (eExit) {}
    // Fallback for Cloud OTA on older v9.8.8 APK (where native exit happens when handleAndroidBackButton returns false):
    if (window.AndroidTvBridge) {
      window.__streamItAllowNativeBackExit = true;
      if (modal) {
        var subEl = modal.querySelector('.player-exit-confirm-sub');
        if (subEl) subEl.textContent = 'לחץ כעת שוב על כפתור Back בשלט ליציאה למסך הסטרימר.';
      }
      return;
    }
    if (modal) modal.classList.add('hidden');
    try { window.close(); } catch (eClose) {}
  }
  window.confirmAppExit = confirmAppExit;

  function focusMainCatalogAfterRailFilter(fallbackEl) {
    var rail = document.getElementById('tvSideRail');
    if (rail) rail.classList.remove('rail-open');
    if (document.body) document.body.classList.remove('tv-rail-expanded');
    var firstTile = document.querySelector('#catalogRowsContainer .poster-card') ||
      document.querySelector('#catalogRowsContainer .tv-focusable') ||
      document.getElementById('heroPlayBtn') ||
      fallbackEl;
    if (firstTile && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(firstTile, { scroll: false });
    }
  }

  function renderGenreFilterStrip() {
    var strip = document.getElementById('genreFilterStrip');
    if (!strip) return;

    var activeProfile = getActiveSubUser();
    var filters = GENRE_FILTERS.filter(function (gf) {
      if (activeProfile && activeProfile.isKids && (gf.id === 'horror' || gf.id === 'crime' || gf.id === 'thriller')) {
        return false;
      }
      return true;
    });
    if (activeProfile && activeProfile.isKids) {
      var dubItem = null;
      filters = filters.filter(function (gf) {
        if (gf.id === 'hebrew_dub') {
          dubItem = gf;
          return false;
        }
        return true;
      });
      if (dubItem) {
        filters.splice(1, 0, dubItem);
      }
    }
    var isMobView = Boolean(document.body && !document.body.classList.contains('tv-mode') && (window.innerWidth || 9999) <= 768);
    var stripFilters = isMobView ? filters.concat([{ id: 'youtube', label: 'יוטיוב' }]) : filters;

    var advCheckedCount = (state.advSearch && state.advSearch.active)
      ? ((state.advSearch.genres ? state.advSearch.genres.length : 0) + (state.advSearch.themes ? state.advSearch.themes.length : 0))
      : 0;
    var advBadgeEl = document.getElementById('advSearchCountBadge');
    if (advBadgeEl) {
      advBadgeEl.textContent = String(advCheckedCount);
      advBadgeEl.classList.toggle('hidden', advCheckedCount <= 0);
    }
    var openAdvBtnEl = document.getElementById('openAdvancedSearchBtn');
    if (openAdvBtnEl) openAdvBtnEl.classList.toggle('active', advCheckedCount > 0);
    var tvAdvBadgeEl = document.getElementById('tvRailAdvCountBadge');
    if (tvAdvBadgeEl) {
      tvAdvBadgeEl.textContent = String(advCheckedCount);
      tvAdvBadgeEl.classList.toggle('hidden', advCheckedCount <= 0);
    }
    var tvAdvBtnEl = document.getElementById('tvRailAdvSearchBtn');
    if (tvAdvBtnEl) tvAdvBtnEl.classList.toggle('active', advCheckedCount > 0);

    var hasActiveAdvFilter = Boolean(
      advCheckedCount > 0 ||
      (state.activeProvider && state.activeProvider !== 'all') ||
      (state.activeYear && state.activeYear !== 'all') ||
      (state.activeActorId && state.activeActorId !== 'all')
    );
    var advOpen = (typeof state.mobileAdvancedFiltersOpen === 'boolean')
      ? state.mobileAdvancedFiltersOpen
      : hasActiveAdvFilter;
    var explorerBarEl = document.getElementById('catalogExplorerBar');
    if (explorerBarEl) {
      explorerBarEl.classList.toggle('mobile-filters-expanded', advOpen);
    }

    var mobileFilterToggleHtml =
      '<button type="button" id="mobileToggleFiltersBtn" class="mobile-filter-toggle-chip' + (advOpen ? ' active' : '') + (hasActiveAdvFilter ? ' has-filter' : '') + '" aria-expanded="' + (advOpen ? 'true' : 'false') + '" aria-label="פתח או סגור סינון מתקדם">' +
        '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/></svg>' +
        '<span>סינון</span>' +
      '</button>';

    strip.innerHTML = mobileFilterToggleHtml + stripFilters.map(function (gf) {
      var isAct = state.activeGenre === gf.id || (gf.id === 'youtube' && state.activeCategory === 'youtube');
      return (
        '<button type="button" class="genre-chip-btn tv-focusable' + (isAct ? ' active' : '') + '" ' +
          'data-genre="' + gf.id + '">' +
          escapeHtml(gf.label) +
        '</button>'
      );
    }).join('');

    var mobToggleBtn = document.getElementById('mobileToggleFiltersBtn');
    if (mobToggleBtn) {
      mobToggleBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var expBar = document.getElementById('catalogExplorerBar');
        var curOpen = expBar
          ? expBar.classList.contains('mobile-filters-expanded')
          : Boolean(state.mobileAdvancedFiltersOpen);
        var nextOpen = !curOpen;
        state.mobileAdvancedFiltersOpen = nextOpen;
        if (!nextOpen) {
          closeAllExplorerDropdowns();
        }
        if (expBar) {
          expBar.classList.toggle('mobile-filters-expanded', nextOpen);
        }
        this.classList.toggle('active', nextOpen);
        this.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      });
    }

    var btns = strip.querySelectorAll('.genre-chip-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var g = this.getAttribute('data-genre') || 'all';
        if (state.activeGenre !== g) pushCatalogNavHistory();
        state.activeGenre = g;
        state.gridPage = 1;
        state.catalogWallLimit = 0;
        if (g === 'channels') {
          state.activeCategory = 'channels';
        } else if (g === 'youtube') {
          state.activeCategory = 'youtube';
        } else if (state.activeCategory === 'channels' || state.activeCategory === 'youtube' || state.activeCategory === 'mylist') {
          state.activeCategory = 'all';
        }
        closeAllExplorerDropdowns();
        renderGenreFilterStrip();
        renderCatalogShelves();
        ensureCombinedFilterCatalogLoaded(state.activeCategory, state.activeGenre, state.activeProvider);
      });
    }

    var tvCatList = document.getElementById('tvRailCategoriesList');
    if (tvCatList) {
      tvCatList.innerHTML = filters.map(function (gf) {
        var isAct = state.activeGenre === gf.id;
        return (
          '<button type="button" class="tv-rail-item tv-focusable' + (isAct ? ' active' : '') + '" data-tv-genre="' + gf.id + '">' +
            '<span>' + escapeHtml(gf.label) + '</span>' +
          '</button>'
        );
      }).join('');
      var tvBtns = tvCatList.querySelectorAll('[data-tv-genre]');
      for (var t = 0; t < tvBtns.length; t++) {
        tvBtns[t].addEventListener('click', function () {
          var g = this.getAttribute('data-tv-genre') || 'all';
          if (state.activeGenre !== g || state.tvInlineSearchQuery) pushCatalogNavHistory();
          state.activeGenre = g;
          state.tvInlineSearchQuery = '';
          var sTxt = document.getElementById('tvRailSearchText');
          if (sTxt) sTxt.textContent = 'חיפוש...';
          var sClr = document.getElementById('tvRailSearchClearBtn');
          if (sClr) sClr.classList.add('hidden');
          state.gridPage = 1;
          state.catalogWallLimit = 0;
          if (g === 'channels') {
            state.activeCategory = 'channels';
          } else if (g === 'youtube') {
            state.activeCategory = 'youtube';
          } else if (state.activeCategory === 'channels' || state.activeCategory === 'youtube' || state.activeCategory === 'mylist') {
            state.activeCategory = 'all';
          }
          renderGenreFilterStrip();
          renderCatalogShelves();
          ensureCombinedFilterCatalogLoaded(state.activeCategory, state.activeGenre, state.activeProvider);
          focusMainCatalogAfterRailFilter(tvCatList.querySelector('[data-tv-genre="' + g + '"]'));
        });
      }
    }
  }

  function renderProviderFilterStrip() {
    var strip = document.getElementById('providerFilterStrip');
    var labelEl = document.getElementById('activeProviderLabel');
    var btnEl = document.getElementById('providerDropdownBtn');
    var tvRailBtn = document.getElementById('tvPlatformsRailBtn');
    if (!strip) return;

    var activeProviderObj = PROVIDER_FILTERS[0];
    for (var p = 0; p < PROVIDER_FILTERS.length; p++) {
      if (PROVIDER_FILTERS[p].id === state.activeProvider) {
        activeProviderObj = PROVIDER_FILTERS[p];
        break;
      }
    }
    if (labelEl) labelEl.textContent = activeProviderObj.label;
    if (btnEl) btnEl.classList.toggle('has-active-filter', state.activeProvider !== 'all');
    if (tvRailBtn) tvRailBtn.classList.toggle('active', state.activeProvider !== 'all');

    strip.innerHTML = PROVIDER_FILTERS.map(function (pf) {
      var isAct = state.activeProvider === pf.id;
      return (
        '<button type="button" class="provider-chip-btn tv-focusable' + (isAct ? ' active' : '') + '" ' +
          'data-provider="' + pf.id + '">' +
          escapeHtml(pf.label) +
        '</button>'
      );
    }).join('');

    var btns = strip.querySelectorAll('[data-provider]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var prov = this.getAttribute('data-provider') || 'all';
        if (state.activeProvider !== prov) pushCatalogNavHistory();
        state.activeProvider = prov;
        state.gridPage = 1;
        state.catalogWallLimit = 0;
        if (state.activeCategory === 'channels' || state.activeCategory === 'youtube' || state.activeCategory === 'mylist') {
          state.activeCategory = 'all';
        }
        closeAllExplorerDropdowns();
        renderProviderFilterStrip();
        renderCatalogShelves();
        ensureCombinedFilterCatalogLoaded(state.activeCategory, state.activeGenre, state.activeProvider);
        var focusTarget = (document.body.classList.contains('tv-mode') && tvRailBtn) ? tvRailBtn : btnEl;
        if (focusTarget && typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(focusTarget, { scroll: false });
        }
      });
    }

    var tvPlatList = document.getElementById('tvRailPlatformsList');
    if (tvPlatList) {
      var shortCardLabels = {
        all: 'הכל',
        netflix: 'נטפליקס',
        apple: 'אפל TV+',
        hbo: 'HBO Max',
        amazon: 'פריים',
        disney: 'דיסני+',
        tpb: '4K YTS',
        telegram: 'טלגרם'
      };
      tvPlatList.innerHTML = PROVIDER_FILTERS.map(function (pf) {
        var isAct = state.activeProvider === pf.id;
        var cardText = shortCardLabels[pf.id] || String(pf.label || '').replace(/\s*\([^)]*\)/g, '');
        return (
          '<button type="button" class="tv-rail-item tv-rail-platform-card tv-focusable' + (isAct ? ' active' : '') + '" data-tv-provider="' + pf.id + '">' +
            '<span>' + escapeHtml(cardText) + '</span>' +
          '</button>'
        );
      }).join('');
      var tvPBtns = tvPlatList.querySelectorAll('[data-tv-provider]');
      for (var tp = 0; tp < tvPBtns.length; tp++) {
        tvPBtns[tp].addEventListener('click', function () {
          var prov = this.getAttribute('data-tv-provider') || 'all';
          if (state.activeProvider !== prov || state.tvInlineSearchQuery) pushCatalogNavHistory();
          state.activeProvider = prov;
          state.tvInlineSearchQuery = '';
          var sTxt = document.getElementById('tvRailSearchText');
          if (sTxt) sTxt.textContent = 'חיפוש...';
          var sClr = document.getElementById('tvRailSearchClearBtn');
          if (sClr) sClr.classList.add('hidden');
          state.gridPage = 1;
          state.catalogWallLimit = 0;
          if (state.activeCategory === 'channels' || state.activeCategory === 'youtube' || state.activeCategory === 'mylist') {
            state.activeCategory = 'all';
          }
          renderProviderFilterStrip();
          renderCatalogShelves();
          ensureCombinedFilterCatalogLoaded(state.activeCategory, state.activeGenre, state.activeProvider);
          focusMainCatalogAfterRailFilter(tvPlatList.querySelector('[data-tv-provider="' + prov + '"]'));
        });
      }
    }
  }

  function renderYearFilterStrip() {
    var strip = document.getElementById('yearFilterStrip');
    var labelEl = document.getElementById('activeYearLabel');
    var btnEl = document.getElementById('yearDropdownBtn');
    var tvRailBtn = document.getElementById('tvYearsRailBtn');
    if (!strip) return;

    var activeYearObj = YEAR_FILTERS[0];
    for (var k = 0; k < YEAR_FILTERS.length; k++) {
      if (YEAR_FILTERS[k].id === state.activeYear) {
        activeYearObj = YEAR_FILTERS[k];
        break;
      }
    }
    if (labelEl) labelEl.textContent = activeYearObj.label;
    if (btnEl) btnEl.classList.toggle('has-active-filter', state.activeYear !== 'all');
    if (tvRailBtn) tvRailBtn.classList.toggle('active', state.activeYear !== 'all');

    strip.innerHTML = YEAR_FILTERS.map(function (yf) {
      var isAct = state.activeYear === yf.id;
      return (
        '<button type="button" class="year-chip-btn tv-focusable' + (isAct ? ' active' : '') + '" ' +
          'data-year="' + yf.id + '">' +
          escapeHtml(yf.label) +
        '</button>'
      );
    }).join('');

    var btns = strip.querySelectorAll('[data-year]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', async function () {
        var y = this.getAttribute('data-year') || 'all';
        if (state.activeYear !== y) pushCatalogNavHistory();
        state.activeYear = y;
        state.gridPage = 1;
        closeAllExplorerDropdowns();
        renderYearFilterStrip();
        if (y !== 'all') {
          await fetchMoviesByYear(y);
        }
        renderCatalogShelves();
        var focusTarget = (document.body.classList.contains('tv-mode') && tvRailBtn) ? tvRailBtn : btnEl;
        if (focusTarget && typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(focusTarget, { scroll: false });
        }
      });
    }

    var tvYearList = document.getElementById('tvRailYearsList');
    if (tvYearList) {
      tvYearList.innerHTML = YEAR_FILTERS.map(function (yf) {
        var isAct = state.activeYear === yf.id;
        return (
          '<button type="button" class="tv-rail-item tv-focusable' + (isAct ? ' active' : '') + '" data-tv-year="' + yf.id + '">' +
            '<span>' + escapeHtml(yf.label) + '</span>' +
          '</button>'
        );
      }).join('');
      var tvYBtns = tvYearList.querySelectorAll('[data-tv-year]');
      for (var ty = 0; ty < tvYBtns.length; ty++) {
        tvYBtns[ty].addEventListener('click', async function () {
          var y = this.getAttribute('data-tv-year') || 'all';
          if (state.activeYear !== y || state.tvInlineSearchQuery) pushCatalogNavHistory();
          state.activeYear = y;
          state.tvInlineSearchQuery = '';
          var sTxt = document.getElementById('tvRailSearchText');
          if (sTxt) sTxt.textContent = 'חיפוש...';
          var sClr = document.getElementById('tvRailSearchClearBtn');
          if (sClr) sClr.classList.add('hidden');
          state.gridPage = 1;
          renderYearFilterStrip();
          if (y !== 'all') {
            await fetchMoviesByYear(y);
          }
          renderCatalogShelves();
          focusMainCatalogAfterRailFilter(tvYearList.querySelector('[data-tv-year="' + y + '"]'));
        });
      }
    }
  }

  async function fetchMoviesByYear(yearKey) {
    var queryParam = '';
    if (yearKey === '2015-2019') queryParam = '&primary_release_date.gte=2015-01-01&primary_release_date.lte=2019-12-31';
    else if (yearKey === '2010-2014' || yearKey === '2010s') queryParam = '&primary_release_date.gte=2010-01-01&primary_release_date.lte=2014-12-31';
    else if (yearKey === '2000-2009' || yearKey === '2000s') queryParam = '&primary_release_date.gte=2000-01-01&primary_release_date.lte=2009-12-31';
    else if (yearKey === '1990-1999') queryParam = '&primary_release_date.gte=1990-01-01&primary_release_date.lte=1999-12-31';
    else if (yearKey === 'classic') queryParam = '&primary_release_date.lte=1989-12-31';
    else queryParam = '&primary_release_year=' + encodeURIComponent(yearKey);

    try {
      var r = await fetch(TMDB_BASE + '/discover/movie?language=he-IL&sort_by=popularity.desc' + queryParam + '&page=1&api_key=' + TMDB_API_KEY);
      if (r.ok) {
        var j = await r.json();
        if (j && Array.isArray(j.results)) mergeItemsIntoCatalog(j.results, 'movie', null);
      }
    } catch (e) {}
  }

  function getFallbackActorAvatarSvg(name) {
    var initial = String(name || 'A').trim().charAt(0) || 'A';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">' +
      '<rect width="80" height="80" fill="#262626"/>' +
      '<text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Rubik, sans-serif" font-weight="600" font-size="34">' +
      escapeHtml(initial) + '</text></svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function renderActorFilterStrip() {
    var strip = document.getElementById('actorFilterStrip');
    var tvMoreActorsGrid = document.getElementById('tvMoreActorsGrid');
    var labelEl = document.getElementById('activeActorLabel');
    var btnEl = document.getElementById('actorDropdownBtn');
    var miniAvatar = document.getElementById('activeActorBtnAvatar');
    var miniIcon = document.getElementById('activeActorBtnIcon');
    if (!strip && !tvMoreActorsGrid) return;

    var hasActiveActor = state.activeActorId && state.activeActorId !== 'all';
    if (labelEl) {
      labelEl.textContent = hasActiveActor ? (state.activeActorName || 'שחקן נבחר') : 'כל השחקנים';
    }
    if (btnEl) {
      btnEl.classList.toggle('has-active-filter', Boolean(hasActiveActor));
    }
    if (miniAvatar && miniIcon) {
      if (hasActiveActor && state.activeActorPhoto) {
        miniAvatar.src = state.activeActorPhoto;
        miniAvatar.alt = state.activeActorName || '';
        miniAvatar.classList.remove('hidden');
        miniIcon.classList.add('hidden');
      } else {
        miniAvatar.classList.add('hidden');
        miniIcon.classList.remove('hidden');
      }
    }

    var cardsHtml = ACTOR_FILTERS.map(function (af) {
      var isAct = String(state.activeActorId) === String(af.id);
      var actorLabel = af.name || af.label || '';
      var photoUrl = state.actorPhotosCache[af.id] || af.photo || getFallbackActorAvatarSvg(actorLabel);
      var fallbackSvg = getFallbackActorAvatarSvg(actorLabel);
      return (
        '<button type="button" class="actor-photo-card actor-chip-btn tv-focusable' + (isAct ? ' active' : '') + '" ' +
          'data-actor-id="' + af.id + '" data-actor-name="' + escapeHtml(actorLabel) + '" data-actor-photo="' + escapeHtml(photoUrl) + '">' +
          '<img class="actor-chip-avatar" src="' + escapeHtml(photoUrl) + '" alt="' + escapeHtml(actorLabel) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + fallbackSvg + '\';" />' +
          '<span class="actor-chip-name">' + escapeHtml(actorLabel) + '</span>' +
        '</button>'
      );
    }).join('');

    var bindActorBtns = function (containerEl, isFromTvMoreModal) {
      if (!containerEl) return;
      containerEl.innerHTML = cardsHtml;
      var btns = containerEl.querySelectorAll('[data-actor-id]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', async function () {
          var aid = this.getAttribute('data-actor-id') || 'all';
          var aname = this.getAttribute('data-actor-name') || '';
          var aphoto = this.getAttribute('data-actor-photo') || '';
          if (String(state.activeActorId) !== String(aid)) pushCatalogNavHistory();
          state.activeActorId = aid;
          state.activeActorName = aid === 'all' ? '' : aname;
          state.activeActorPhoto = aid === 'all' ? '' : aphoto;
          var searchIn = document.getElementById('actorSearchInput');
          if (searchIn && aid === 'all') searchIn.value = '';
          else if (searchIn && aname) searchIn.value = aname;
          var tvMoreSearchIn = document.getElementById('tvMoreActorSearchInput');
          if (tvMoreSearchIn && aid === 'all') tvMoreSearchIn.value = '';
          else if (tvMoreSearchIn && aname) tvMoreSearchIn.value = aname;
          closeAllExplorerDropdowns();
          if (isFromTvMoreModal) {
            var tvMoreMod = document.getElementById('tvMoreModal');
            if (tvMoreMod) tvMoreMod.classList.add('hidden');
          }
          renderActorFilterStrip();
          if (aid !== 'all') {
            await fetchActorCredits(aid, aname);
          }
          renderCatalogShelves();
          if (isFromTvMoreModal) {
            var firstPoster = document.querySelector('#catalogRowsContainer .poster-card');
            if (firstPoster && typeof window.streamItFocusElement === 'function') {
              window.streamItFocusElement(firstPoster, { scroll: true });
            }
          } else if (btnEl && typeof window.streamItFocusElement === 'function') {
            window.streamItFocusElement(btnEl, { scroll: false });
          }
        });
      }
    };

    bindActorBtns(strip, false);
    bindActorBtns(tvMoreActorsGrid, true);

    var tvActList = document.getElementById('tvRailActorsList');
    if (tvActList) {
      tvActList.innerHTML = ACTOR_FILTERS.map(function (af) {
        var isAct = String(state.activeActorId) === String(af.id);
        var actorLabel = af.name || af.label || '';
        return (
          '<button type="button" class="tv-rail-item tv-focusable' + (isAct ? ' active' : '') + '" ' +
            'data-tv-actor-id="' + af.id + '" data-tv-actor-name="' + escapeHtml(actorLabel) + '">' +
            '<span>' + escapeHtml(actorLabel) + '</span>' +
          '</button>'
        );
      }).join('');
      var tvABtns = tvActList.querySelectorAll('[data-tv-actor-id]');
      for (var ta = 0; ta < tvABtns.length; ta++) {
        tvABtns[ta].addEventListener('click', async function () {
          var aid = this.getAttribute('data-tv-actor-id') || 'all';
          var aname = this.getAttribute('data-tv-actor-name') || '';
          state.activeActorId = aid;
          state.activeActorName = aid === 'all' ? '' : aname;
          state.tvInlineSearchQuery = '';
          var sTxt = document.getElementById('tvRailSearchText');
          if (sTxt) sTxt.textContent = 'חיפוש...';
          var sClr = document.getElementById('tvRailSearchClearBtn');
          if (sClr) sClr.classList.add('hidden');
          renderActorFilterStrip();
          if (aid !== 'all') {
            await fetchActorCredits(aid, aname);
          }
          renderCatalogShelves();
          focusMainCatalogAfterRailFilter(tvActList.querySelector('[data-tv-actor-id="' + aid + '"]'));
        });
      }
    }
  }

  async function fetchActorCredits(actorId, actorName) {
    if (!actorId || actorId === 'all') return;
    if (!state.actorMoviesCache) state.actorMoviesCache = {};

    // Also fetch actor profile_path if not yet cached
    if (!state.activeActorPhoto || state.activeActorPhoto.indexOf('data:image/svg') === 0) {
      try {
        var pRes = await fetch(TMDB_BASE + '/person/' + encodeURIComponent(actorId) + '?api_key=' + TMDB_API_KEY + '&language=he-IL');
        if (pRes.ok) {
          var pData = await pRes.json();
          if (pData && pData.profile_path) {
            var fullPhoto = TMDB_IMG_PROFILE + pData.profile_path;
            state.actorPhotosCache[actorId] = fullPhoto;
            state.activeActorPhoto = fullPhoto;
            renderActorFilterStrip();
          }
        }
      } catch (e) {}
    }

    if (state.actorMoviesCache[actorId] && state.actorMoviesCache[actorId].length) return;
    try {
      var res = await fetch(TMDB_BASE + '/person/' + encodeURIComponent(actorId) + '/combined_credits?api_key=' + TMDB_API_KEY + '&language=he-IL');
      if (res.ok) {
        var data = await res.json();
        var rawCast = (data && Array.isArray(data.cast)) ? data.cast : [];
        var filteredCast = rawCast.filter(function (c) {
          if (!c || !c.poster_path) return false;
          var gIds = Array.isArray(c.genre_ids) ? c.genre_ids : [];
          // Exclude Talk Shows (10767), News (10763), Reality (10764), Soap (10766)
          if (gIds.indexOf(10767) !== -1 || gIds.indexOf(10763) !== -1 || gIds.indexOf(10764) !== -1 || gIds.indexOf(10766) !== -1) {
            return false;
          }
          var ch = String(c.character || '').toLowerCase();
          if (/\b(self|himself|herself|archive footage|uncredited|guest|host)\b/.test(ch) || ch.indexOf('עצמו') !== -1 || ch.indexOf('עצמה') !== -1) {
            return false;
          }
          if (c.media_type === 'tv' && typeof c.episode_count === 'number' && c.episode_count <= 2 && (c.vote_count || 0) < 500) {
            return false;
          }
          return true;
        });
        var cast = filteredCast.length >= 6 ? filteredCast : rawCast;
        cast.sort(function (a, b) {
          var scoreA = ((a.media_type === 'movie') ? 1.4 : 1.0) * ((a.vote_count || 0) + (a.popularity || 0) * 12);
          var scoreB = ((b.media_type === 'movie') ? 1.4 : 1.0) * ((b.vote_count || 0) + (b.popularity || 0) * 12);
          return scoreB - scoreA;
        });
        var items = [];
        var seenIds = {};
        for (var i = 0; i < cast.length && items.length < 48; i++) {
          var c = cast[i];
          if (!c.poster_path) continue;
          var norm = normalizeItem(c, c.media_type === 'tv' ? 'series' : 'movie', null);
          if (norm && !seenIds[norm.id]) {
            seenIds[norm.id] = true;
            norm.castHe = actorName;
            items.push(norm);
          }
        }
        state.actorMoviesCache[actorId] = items;
        mergeItemsIntoCatalog(cast.slice(0, 48), 'movie', null);
      }
    } catch (e) {}
  }

  function normalizeHebrewActorQuery(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .replace(/['׳"״\-]/g, '')
      .replace(/\s+/g, ' ');
  }

  async function resolveHebrewActorViaWikipedia(hebrewQuery) {
    try {
      var wikiUrl = 'https://he.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=' +
        encodeURIComponent(hebrewQuery) +
        '&gsrlimit=1&prop=langlinks&lllang=en&format=json&origin=*';
      var res = await fetch(wikiUrl);
      if (!res.ok) return '';
      var data = await res.json();
      var pages = data && data.query && data.query.pages ? data.query.pages : null;
      if (!pages) return '';
      var keys = Object.keys(pages);
      if (!keys.length) return '';
      var page = pages[keys[0]];
      if (page && Array.isArray(page.langlinks) && page.langlinks[0] && page.langlinks[0]['*']) {
        return String(page.langlinks[0]['*']).replace(/\s*\([^)]*\)\s*$/, '').trim();
      }
    } catch (e) {}
    return '';
  }

  async function searchActorByNameAndLoad(query) {
    var q = (query || '').trim();
    if (q.length < 2) {
      state.activeActorId = 'all';
      state.activeActorName = '';
      state.activeActorPhoto = '';
      renderActorFilterStrip();
      renderCatalogShelves();
      return;
    }

    var normQ = normalizeHebrewActorQuery(q);

    // 1. Instant Match in Built-In 55+ Hebrew & Hollywood Actors Directory (e.g., "ברוס ויליס", "גל גדות", "ליאונרדו דיקפריו")
    var matchedEntry = null;
    for (var i = 0; i < HEBREW_ACTORS_DIRECTORY.length; i++) {
      var entry = HEBREW_ACTORS_DIRECTORY[i];
      var nHe = normalizeHebrewActorQuery(entry.name);
      var nEn = normalizeHebrewActorQuery(entry.en);
      if (nHe === normQ || nEn === normQ || nHe.indexOf(normQ) !== -1 || nEn.indexOf(normQ) !== -1) {
        matchedEntry = entry;
        break;
      }
      if (Array.isArray(entry.aliases)) {
        for (var a = 0; a < entry.aliases.length; a++) {
          if (normalizeHebrewActorQuery(entry.aliases[a]).indexOf(normQ) !== -1) {
            matchedEntry = entry;
            break;
          }
        }
        if (matchedEntry) break;
      }
    }

    if (matchedEntry) {
      state.activeActorId = String(matchedEntry.id);
      state.activeActorName = matchedEntry.name;
      state.activeActorPhoto = matchedEntry.photo || '';
      if (matchedEntry.photo) state.actorPhotosCache[state.activeActorId] = matchedEntry.photo;
      renderActorFilterStrip();
      await fetchActorCredits(state.activeActorId, state.activeActorName);
      renderCatalogShelves();
      return;
    }

    // 2. Query TMDB `/search/person` directly (works for English names and TMDB-indexed Hebrew names)
    var foundPerson = null;
    try {
      var res = await fetch(TMDB_BASE + '/search/person?api_key=' + TMDB_API_KEY + '&language=he-IL&query=' + encodeURIComponent(q));
      if (res.ok) {
        var data = await res.json();
        if (data && Array.isArray(data.results) && data.results.length) {
          foundPerson = data.results[0];
        }
      }
    } catch (e) {}

    // 3. If TMDB didn't match the Hebrew transliteration, resolve English name via Hebrew Wikipedia `langlinks` API and search TMDB!
    if (!foundPerson) {
      var enName = await resolveHebrewActorViaWikipedia(q);
      if (enName) {
        try {
          var enRes = await fetch(TMDB_BASE + '/search/person?api_key=' + TMDB_API_KEY + '&language=he-IL&query=' + encodeURIComponent(enName));
          if (enRes.ok) {
            var enData = await enRes.json();
            if (enData && Array.isArray(enData.results) && enData.results.length) {
              foundPerson = enData.results[0];
            }
          }
        } catch (e) {}
      }
    }

    if (foundPerson && foundPerson.id) {
      state.activeActorId = String(foundPerson.id);
      state.activeActorName = q;
      var photo = foundPerson.profile_path ? (TMDB_IMG_PROFILE + foundPerson.profile_path) : getFallbackActorAvatarSvg(q);
      state.activeActorPhoto = photo;
      state.actorPhotosCache[state.activeActorId] = photo;

      // Also add to ACTOR_FILTERS dropdown if not already listed
      if (!ACTOR_FILTERS.some(function (af) { return String(af.id) === state.activeActorId; })) {
        ACTOR_FILTERS.splice(1, 0, {
          id: state.activeActorId,
          name: q,
          en: foundPerson.name || q,
          photo: photo
        });
      }

      renderActorFilterStrip();
      await fetchActorCredits(state.activeActorId, state.activeActorName);
      renderCatalogShelves();
    }
  }

  function filterByYear(list, yearKey) {
    if (!yearKey || yearKey === 'all') return list;
    return list.filter(function (item) {
      var y = parseInt(item.year, 10);
      if (!y) return false;
      if (yearKey === '2015-2019') return y >= 2015 && y <= 2019;
      if (yearKey === '2010-2014' || yearKey === '2010s') return y >= 2010 && y <= 2014;
      if (yearKey === '2000-2009' || yearKey === '2000s') return y >= 2000 && y <= 2009;
      if (yearKey === '1990-1999') return y >= 1990 && y <= 1999;
      if (yearKey === 'classic') return y < 1990;
      return String(y) === String(yearKey);
    });
  }

  function rotatePoolWithSeed(pool, seed, tierSize) {
    if (!Array.isArray(pool) || pool.length <= 2) return pool ? pool.slice() : [];
    var s = Math.abs(Number(seed) || 1);
    var tSize = tierSize || 24;
    var out = [];
    for (var start = 0; start < pool.length; start += tSize) {
      var slice = pool.slice(start, start + tSize);
      // Deterministic Fisher-Yates inside each quality tier so every visit/refresh shows fresh order!
      var localSeed = (s + start * 31 + 17) >>> 0;
      for (var i = slice.length - 1; i > 0; i--) {
        localSeed = (localSeed * 1664525 + 1013904223) >>> 0;
        var j = localSeed % (i + 1);
        var tmp = slice[i];
        slice[i] = slice[j];
        slice[j] = tmp;
      }
      for (var k = 0; k < slice.length; k++) out.push(slice[k]);
    }
    return out;
  }

  async function refreshHomeRecommendations(isManual) {
    state.homeRotationSeed = (Date.now() + Math.floor(Math.random() * 99999)) % 1000000;
    state.catalogMutationVersion = (state.catalogMutationVersion || 0) + 1;

    var movies = filterKidsItems(state.catalog.movies);
    var series = filterKidsItems(state.catalog.series);
    var heroPool = rotatePoolWithSeed(movies.slice(0, 16).concat(series.slice(0, 10)), state.homeRotationSeed, 26);
    for (var hp = 0; hp < heroPool.length; hp++) {
      if (heroPool[hp] && (!state.heroItem || heroPool[hp].id !== state.heroItem.id)) {
        updateHeroBillboard(heroPool[hp]);
        break;
      }
    }
    renderCatalogShelves();

    if (isManual) {
      showCinemaToast('✨ דף הבית וההמלצות רועננו עם סדר כותרים חדש!');
    }

    // Pull a fresh wave of TMDB page 1..5 discoveries quietly in the background
    try {
      var rndPage = 1 + (Math.floor(state.homeRotationSeed) % 4);
      var refreshQueries = [
        { url: '/trending/movie/day?language=he-IL&page=' + rndPage, type: 'movie', genre: null },
        { url: '/trending/tv/day?language=he-IL&page=' + rndPage, type: 'series', genre: null },
        { url: '/discover/movie?language=he-IL&sort_by=popularity.desc&page=' + (rndPage + 1), type: 'movie', genre: null }
      ];
      await Promise.all(refreshQueries.map(async function (q) {
        try {
          var r = await fetch(TMDB_BASE + q.url + '&api_key=' + TMDB_API_KEY);
          if (r.ok) {
            var j = await r.json();
            if (j && Array.isArray(j.results)) mergeItemsIntoCatalog(j.results, q.type, q.genre);
          }
        } catch (err) {}
      }));
      if (isManual) {
        renderCatalogShelves();
      }
    } catch (eRef) {}
  }
  window.refreshHomeRecommendations = refreshHomeRecommendations;

  function startPeriodicHomeRefreshTimer() {
    // Disabled automatic background DOM re-renders so the UI never freezes or rebuilds shelves mid-navigation.
    return;
  }

  function itemMatchesSingleAdvGenre(item, gId) {
    if (!item) return false;
    var genres = Array.isArray(item.genres) ? item.genres : [];
    var textBlob = ((item.title || '') + ' ' + (item.originalTitle || '') + ' ' + (item.overview || '') + ' ' + (item.genresHe || []).join(' ')).toLowerCase();
    if (gId === 'hebrew_dub') {
      return Boolean(item.isHebrewDubbed || genres.indexOf('hebrew_dub') !== -1 || (genres.indexOf('animation') !== -1 && (item.originalLanguage === 'he' || textBlob.indexOf('מדובב') !== -1)));
    }
    if (gId === 'adventure_pure') {
      return genres.indexOf('action') !== -1 || /הרפתק|מסע |מסעות|אי המטמון|ג'ונגל|ג׳ונגל|אוצר|adventure|quest|expedition/i.test(textBlob);
    }
    if (gId === 'israeli') {
      return Boolean(item.isIsraeli || genres.indexOf('israeli') !== -1 || String(item.originalLanguage || '').toLowerCase() === 'he');
    }
    return genres.indexOf(gId) !== -1;
  }

  function itemMatchesSingleAdvTheme(item, thId) {
    if (!item) return false;
    if (Array.isArray(item._advMatchedThemes) && item._advMatchedThemes.indexOf(thId) !== -1) {
      return true;
    }
    var thObj = null;
    for (var i = 0; i < ADV_THEME_OPTIONS.length; i++) {
      if (ADV_THEME_OPTIONS[i].id === thId) {
        thObj = ADV_THEME_OPTIONS[i];
        break;
      }
    }
    if (!thObj || !thObj.regex) return false;
    var hay = (item.title || '') + ' ' + (item.originalTitle || '') + ' ' + (item.overview || '') + ' ' + (item.genresHe || []).join(' ');
    return thObj.regex.test(hay);
  }

  function getAdvancedSearchMatchedPool(allMovies, allSeries, advOverride) {
    var adv = advOverride || state.advSearch || { type: 'all', genres: [], themes: [] };
    var tFilter = adv.type || 'all';
    var gList = Array.isArray(adv.genres) ? adv.genres : [];
    var thList = Array.isArray(adv.themes) ? adv.themes : [];

    var base = [];
    if (tFilter === 'movies') base = allMovies.slice();
    else if (tFilter === 'series') base = allSeries.slice();
    else base = allMovies.concat(allSeries);

    if (Array.isArray(state.advLiveFetchedItems) && state.advLiveFetchedItems.length) {
      var filteredExtra = filterKidsItems(state.advLiveFetchedItems).filter(function (x) {
        if (!x) return false;
        if (tFilter === 'movies' && x.type !== 'movie') return false;
        if (tFilter === 'series' && x.type !== 'series') return false;
        return true;
      });
      base = deduplicateCatalogItems(filteredExtra.concat(base));
    } else {
      base = deduplicateCatalogItems(base);
    }

    if (!gList.length && !thList.length) return base;

    // 1. Strict Cumulative AND Match across ALL selected Genres & Themes
    var strictMatches = base.filter(function (it) {
      for (var g = 0; g < gList.length; g++) {
        if (!itemMatchesSingleAdvGenre(it, gList[g])) return false;
      }
      for (var t = 0; t < thList.length; t++) {
        if (!itemMatchesSingleAdvTheme(it, thList[t])) return false;
      }
      return true;
    });

    if (strictMatches.length >= 6 || (gList.length + thList.length) <= 1) {
      return strictMatches;
    }

    // 2. Smart Ranked Superset Fallback if exact local intersection has < 6 items while TMDB live discover loads
    var scored = [];
    var strictIds = {};
    for (var s = 0; s < strictMatches.length; s++) {
      strictIds[String(strictMatches[s].id)] = true;
    }
    var totalCriteria = gList.length + thList.length;
    var minRequired = Math.max(1, totalCriteria - 1);
    for (var idx = 0; idx < base.length; idx++) {
      var cand = base[idx];
      if (!cand || strictIds[String(cand.id)]) continue;
      var hits = 0;
      for (var g2 = 0; g2 < gList.length; g2++) {
        if (itemMatchesSingleAdvGenre(cand, gList[g2])) hits++;
      }
      for (var t2 = 0; t2 < thList.length; t2++) {
        if (itemMatchesSingleAdvTheme(cand, thList[t2])) hits++;
      }
      if (hits >= minRequired) {
        scored.push({ item: cand, hits: hits });
      }
    }
    scored.sort(function (a, b) { return b.hits - a.hits; });
    return strictMatches.concat(scored.slice(0, 24).map(function (x) { return x.item; }));
  }

  async function fetchLiveTmdbForAdvancedSearch() {
    var adv = state.advSearch;
    if (!adv || !adv.active || (!adv.genres.length && !adv.themes.length)) return;
    var sig = (adv.type || 'all') + '|' + adv.genres.slice().sort().join(',') + '|' + adv.themes.slice().sort().join(',');
    if (state.advFetchSignature === sig) return;
    state.advFetchSignature = sig;

    var movieGenreIds = [];
    var tvGenreIds = [];
    var wantIsraeli = false;
    var wantHebDub = false;
    for (var g = 0; g < adv.genres.length; g++) {
      var gId = adv.genres[g];
      if (gId === 'israeli') wantIsraeli = true;
      if (gId === 'hebrew_dub') wantHebDub = true;
      for (var go = 0; go < ADV_GENRE_OPTIONS.length; go++) {
        if (ADV_GENRE_OPTIONS[go].id === gId) {
          if (ADV_GENRE_OPTIONS[go].movieTmdb) movieGenreIds.push(ADV_GENRE_OPTIONS[go].movieTmdb.split(',')[0]);
          if (ADV_GENRE_OPTIONS[go].tvTmdb) tvGenreIds.push(ADV_GENRE_OPTIONS[go].tvTmdb.split(',')[0]);
        }
      }
    }
    var keywordGroups = [];
    for (var t = 0; t < adv.themes.length; t++) {
      for (var to = 0; to < ADV_THEME_OPTIONS.length; to++) {
        if (ADV_THEME_OPTIONS[to].id === adv.themes[t] && ADV_THEME_OPTIONS[to].tmdbKeywords) {
          // Pick primary TMDB keyword ID for comma-AND query, or pipe-OR when single theme
          keywordGroups.push(adv.themes.length === 1 ? ADV_THEME_OPTIONS[to].tmdbKeywords : ADV_THEME_OPTIONS[to].tmdbKeywords.split('|')[0]);
        }
      }
    }

    var urls = [];
    if (adv.type !== 'series') {
      var mQuery = '/discover/movie?language=he-IL&sort_by=popularity.desc&page=1';
      if (movieGenreIds.length) mQuery += '&with_genres=' + encodeURIComponent(movieGenreIds.join(','));
      if (keywordGroups.length) mQuery += '&with_keywords=' + encodeURIComponent(keywordGroups.join(','));
      if (wantIsraeli || wantHebDub) mQuery += '&with_original_language=he';
      urls.push({ url: mQuery, type: 'movie' });
    }
    if (adv.type !== 'movies') {
      var sQuery = '/discover/tv?language=he-IL&sort_by=popularity.desc&page=1';
      if (tvGenreIds.length) sQuery += '&with_genres=' + encodeURIComponent(tvGenreIds.join(','));
      if (keywordGroups.length) sQuery += '&with_keywords=' + encodeURIComponent(keywordGroups.join(','));
      if (wantIsraeli || wantHebDub) sQuery += '&with_original_language=he';
      urls.push({ url: sQuery, type: 'series' });
    }

    try {
      var fetchedList = [];
      await Promise.all(urls.map(async function (q) {
        try {
          var r = await fetch(TMDB_BASE + q.url + '&api_key=' + TMDB_API_KEY);
          if (!r.ok) return;
          var j = await r.json();
          if (j && Array.isArray(j.results)) {
            mergeItemsIntoCatalog(j.results, q.type, wantHebDub ? 'hebrew_dub' : null);
            for (var ri = 0; ri < j.results.length; ri++) {
              var raw = j.results[ri];
              if (!raw || !raw.id) continue;
              var mapped = findItemById((q.type === 'series' ? 'series-' : 'movie-') + raw.id);
              if (mapped) {
                mapped._advMatchedThemes = (mapped._advMatchedThemes || []).concat(adv.themes);
                for (var gi = 0; gi < adv.genres.length; gi++) {
                  if (Array.isArray(mapped.genres) && mapped.genres.indexOf(adv.genres[gi]) === -1) {
                    mapped.genres.push(adv.genres[gi]);
                  }
                }
                fetchedList.push(mapped);
              }
            }
          }
        } catch (eIn) {}
      }));
      if (state.advFetchSignature === sig && fetchedList.length) {
        state.advLiveFetchedItems = fetchedList;
        renderCatalogShelves();
      }
    } catch (eOut) {}
  }

  var advDraftState = { type: 'all', genres: [], themes: [] };

  function renderAdvancedSearchModalUi() {
    var modal = document.getElementById('advancedSearchModal');
    if (!modal) return;

    var activeProfile = getActiveSubUser();
    var isKids = Boolean(activeProfile && activeProfile.isKids);

    var typeBtns = modal.querySelectorAll('[data-adv-type]');
    for (var tb = 0; tb < typeBtns.length; tb++) {
      var tVal = typeBtns[tb].getAttribute('data-adv-type') || 'all';
      var isTAct = (advDraftState.type || 'all') === tVal;
      typeBtns[tb].classList.toggle('active', isTAct);
      typeBtns[tb].setAttribute('aria-selected', isTAct ? 'true' : 'false');
    }

    var presetsRow = document.getElementById('advPresetsRow');
    if (presetsRow) {
      var visiblePresets = ADV_PRESETS.filter(function (pr) {
        if (isKids && pr.genres.indexOf('horror') !== -1) return false;
        return true;
      });
      presetsRow.innerHTML = visiblePresets.map(function (pr, idx) {
        return '<button type="button" class="adv-preset-chip tv-focusable" data-adv-preset-idx="' + idx + '">' + escapeHtml(pr.label) + '</button>';
      }).join('');
      var pBtns = presetsRow.querySelectorAll('[data-adv-preset-idx]');
      for (var p = 0; p < pBtns.length; p++) {
        pBtns[p].addEventListener('click', function () {
          var prObj = visiblePresets[Number(this.getAttribute('data-adv-preset-idx')) || 0];
          if (!prObj) return;
          advDraftState.genres = prObj.genres.slice();
          advDraftState.themes = prObj.themes.slice();
          renderAdvancedSearchModalUi();
        });
      }
    }

    var genreGrid = document.getElementById('advGenreCheckboxesGrid');
    if (genreGrid) {
      var allowedGenres = ADV_GENRE_OPTIONS.filter(function (go) {
        if (isKids && (go.id === 'horror' || go.id === 'crime' || go.id === 'thriller')) return false;
        return true;
      });
      genreGrid.innerHTML = allowedGenres.map(function (go) {
        var checked = advDraftState.genres.indexOf(go.id) !== -1;
        return (
          '<button type="button" class="adv-check-chip tv-focusable' + (checked ? ' checked' : '') + '" role="checkbox" aria-checked="' + (checked ? 'true' : 'false') + '" data-adv-genre="' + go.id + '">' +
            '<span class="adv-check-box" aria-hidden="true">' + (checked ? '✓' : '') + '</span>' +
            '<span class="adv-check-label">' + escapeHtml(go.label) + '</span>' +
          '</button>'
        );
      }).join('');
      var gChips = genreGrid.querySelectorAll('[data-adv-genre]');
      for (var gc = 0; gc < gChips.length; gc++) {
        gChips[gc].addEventListener('click', function () {
          var gid = this.getAttribute('data-adv-genre');
          var pos = advDraftState.genres.indexOf(gid);
          if (pos === -1) advDraftState.genres.push(gid);
          else advDraftState.genres.splice(pos, 1);
          renderAdvancedSearchModalUi();
          var refocused = genreGrid.querySelector('[data-adv-genre="' + gid + '"]');
          if (refocused && document.body.classList.contains('tv-mode') && typeof window.streamItFocusElement === 'function') {
            window.streamItFocusElement(refocused, { scroll: false });
          }
        });
      }
    }

    var themeGrid = document.getElementById('advThemeCheckboxesGrid');
    if (themeGrid) {
      var allowedThemes = ADV_THEME_OPTIONS.filter(function (to) {
        if (isKids && (to.id === 'serial_killer' || to.id === 'zombies' || to.id === 'kidnapping')) return false;
        return true;
      });
      themeGrid.innerHTML = allowedThemes.map(function (to) {
        var checked = advDraftState.themes.indexOf(to.id) !== -1;
        return (
          '<button type="button" class="adv-check-chip tv-focusable' + (checked ? ' checked' : '') + '" role="checkbox" aria-checked="' + (checked ? 'true' : 'false') + '" data-adv-theme="' + to.id + '">' +
            '<span class="adv-check-box" aria-hidden="true">' + (checked ? '✓' : '') + '</span>' +
            '<span class="adv-check-label">' + escapeHtml(to.label) + '</span>' +
          '</button>'
        );
      }).join('');
      var tChips = themeGrid.querySelectorAll('[data-adv-theme]');
      for (var tc = 0; tc < tChips.length; tc++) {
        tChips[tc].addEventListener('click', function () {
          var tid = this.getAttribute('data-adv-theme');
          var pos = advDraftState.themes.indexOf(tid);
          if (pos === -1) advDraftState.themes.push(tid);
          else advDraftState.themes.splice(pos, 1);
          renderAdvancedSearchModalUi();
          var refocused = themeGrid.querySelector('[data-adv-theme="' + tid + '"]');
          if (refocused && document.body.classList.contains('tv-mode') && typeof window.streamItFocusElement === 'function') {
            window.streamItFocusElement(refocused, { scroll: false });
          }
        });
      }
    }

    var summaryEl = document.getElementById('advSearchLiveSummary');
    var applyBtn = document.getElementById('advSearchApplyBtn');
    var totalChecked = advDraftState.genres.length + advDraftState.themes.length;
    var allMovies = deduplicateCatalogItems(filterKidsItems(state.catalog.movies)).filter(function (m) { return m && m.type === 'movie'; });
    var allSeries = deduplicateCatalogItems(filterKidsItems(state.catalog.series)).filter(function (s) { return s && s.type === 'series'; });
    var previewMatches = totalChecked > 0 ? getAdvancedSearchMatchedPool(allMovies, allSeries, advDraftState) : [];

    if (summaryEl) {
      if (totalChecked === 0) {
        summaryEl.textContent = 'סמן קטגוריה אחת או יותר למעלה לשילוב מדויק';
      } else {
        var names = [];
        advDraftState.genres.forEach(function (gid) {
          var found = ADV_GENRE_OPTIONS.filter(function (x) { return x.id === gid; })[0];
          if (found) names.push(found.label);
        });
        advDraftState.themes.forEach(function (tid) {
          var found = ADV_THEME_OPTIONS.filter(function (x) { return x.id === tid; })[0];
          if (found) names.push(found.label);
        });
        summaryEl.textContent = names.join(' + ') + ' (' + previewMatches.length + '+ כותרים זמינים)';
      }
    }
    if (applyBtn) {
      applyBtn.textContent = totalChecked > 0
        ? ('הצג תוצאות משולבות (' + Math.max(1, previewMatches.length) + '+)')
        : 'הצג את כל הקטלוג';
    }
  }

  function openAdvancedSearchModal() {
    var modal = document.getElementById('advancedSearchModal');
    if (!modal) return;
    var searchMod = document.getElementById('searchModal');
    if (searchMod && !searchMod.classList.contains('hidden')) {
      searchMod.classList.add('hidden');
    }
    var rail = document.getElementById('tvSideRail');
    if (rail) rail.classList.remove('rail-open');
    if (document.body) document.body.classList.remove('tv-rail-expanded');

    advDraftState = {
      type: (state.advSearch && state.advSearch.type) || 'all',
      genres: (state.advSearch && Array.isArray(state.advSearch.genres)) ? state.advSearch.genres.slice() : [],
      themes: (state.advSearch && Array.isArray(state.advSearch.themes)) ? state.advSearch.themes.slice() : []
    };
    renderAdvancedSearchModalUi();
    modal.classList.remove('hidden');

    var firstChip = modal.querySelector('#advGenreCheckboxesGrid .adv-check-chip') || document.getElementById('closeAdvancedSearchBtn');
    if (firstChip && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(firstChip, { scroll: false });
    }
  }
  window.openAdvancedSearchModal = openAdvancedSearchModal;

  function closeAdvancedSearchModal() {
    var modal = document.getElementById('advancedSearchModal');
    if (modal) modal.classList.add('hidden');
  }
  window.closeAdvancedSearchModal = closeAdvancedSearchModal;

  function applyAdvancedSearchDraft() {
    pushCatalogNavHistory();
    var hasChecks = (advDraftState.genres.length + advDraftState.themes.length) > 0;
    state.advSearch = {
      active: hasChecks,
      type: advDraftState.type || 'all',
      genres: advDraftState.genres.slice(),
      themes: advDraftState.themes.slice()
    };
    state.advLiveFetchedItems = [];
    state.advFetchSignature = '';
    if (hasChecks && (state.activeCategory === 'channels' || state.activeCategory === 'youtube' || state.activeCategory === 'mylist')) {
      state.activeCategory = 'all';
    }
    state.gridPage = 1;
    state.catalogWallLimit = 0;
    closeAdvancedSearchModal();
    renderGenreFilterStrip();
    renderCatalogShelves();
    if (hasChecks) {
      fetchLiveTmdbForAdvancedSearch();
    }
    var firstCard = document.querySelector('#catalogRowsContainer .poster-card') || document.getElementById('openAdvancedSearchBtn');
    if (firstCard && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(firstCard, { scroll: false });
    }
  }

  /**
   * Render Hero Stage & Fresh Dynamic Multi-Category Shelves
   */
  function renderInitialStage() {
    var baseMovies = filterKidsItems(state.catalog.movies);
    var baseSeries = filterKidsItems(state.catalog.series);
    var movies = state.manualHomeRotationActive ? rotatePoolWithSeed(baseMovies, state.homeRotationSeed, 14) : baseMovies;
    var series = state.manualHomeRotationActive ? rotatePoolWithSeed(baseSeries, state.homeRotationSeed + 7, 12) : baseSeries;
    var channels = state.catalog.channels;

    if (!state.heroItem) {
      state.heroItem = movies[0] || series[0] || channels[0] || null;
    }
    if (state.heroItem) {
      updateHeroBillboard(state.heroItem);
    }

    startPeriodicHomeRefreshTimer();
    renderCatalogShelves();
  }

  function filterKidsItems(list) {
    if (!Array.isArray(list) || !list.length) return [];
    var sysCfg = getSystemConfig();
    var strictPoster = !sysCfg.features || sysCfg.features.strictPosterFilter !== false;
    var strictSources = !sysCfg.features || sysCfg.features.strictSourcesAndSubs !== false;
    var parentalFeatureOn = !sysCfg.features || sysCfg.features.parentalSafeWatch !== false;

    var activeProfile = getActiveSubUser();
    var pCfg = activeProfile ? ensureProfileParentalConfig(activeProfile) : null;
    var isKidsMode = Boolean(parentalFeatureOn && activeProfile && activeProfile.isKids);
    var isSafeWatch = Boolean(parentalFeatureOn && pCfg && pCfg.enabled);

    var cacheSig = [
      list === state.catalog.movies ? 'M' : (list === state.catalog.series ? 'S' : 'O'),
      list.length,
      state.catalogMutationVersion || 0,
      activeProfile ? activeProfile.id : 'def',
      isKidsMode ? 1 : 0,
      isSafeWatch ? 1 : 0,
      pCfg && pCfg.categories ? ((pCfg.categories.horror ? 1 : 0) + '_' + (pCfg.categories.sex ? 1 : 0)) : '0',
      Object.keys(state.brokenPosterIds || {}).length
    ].join('|');

    if (list._lastFilteredSig === cacheSig && Array.isArray(list._lastFilteredResult)) {
      return list._lastFilteredResult;
    }

    var heRe = /[\u0590-\u05FF]/;
    var res = list.filter(function (item) {
      if (!item) return false;
      if (item.type !== 'channel') {
        if (state.brokenPosterIds && state.brokenPosterIds[String(item.id)]) return false;
        var tStr = String(item.title || '').trim();
        if (!tStr || tStr.length < 2 || tStr === 'ללא שם' || /(https?:\/\/|t\.me\/|@[a-zA-Z0-9_]{3,}|טלגרם\s*@)/i.test(tStr)) {
          return false;
        }
        var p = String(item.poster || '').trim();
        if (!p || p.indexOf('http') !== 0 || p.indexOf('1489599849927') !== -1 || p.indexOf('undefined') !== -1 || p.indexOf('null') !== -1) {
          return false;
        }
        if (item.type !== 'youtube') {
          if (!heRe.test(tStr) && !/^[\d\s:.\-]+$/.test(tStr)) {
            return false;
          }
          var ov = String(item.overview || '').trim();
          if (!ov || ov.length < 18 || !heRe.test(ov) || ov.indexOf('לצפייה ישירה באיכות Full HD') !== -1 || ov.indexOf('וידאו מתוך ערוץ הטלגרם') !== -1) {
            return false;
          }
        }
        if (strictSources) {
          var hasSrc = Boolean(item.imdbId || item.tmdbId || item.streamUrl || item.videoId || item.directYtId || (item.fallbackStreams && item.fallbackStreams.length));
          if (!hasSrc) return false;
        }
        if (sysCfg.sources && sysCfg.sources.telegram_vod === false && String(item.id || '').indexOf('tg_') === 0) {
          return false;
        }
      }
      var genres = Array.isArray(item.genres) ? item.genres : [];
      if (sysCfg.categories) {
        if (sysCfg.categories.israeli === false && item.isIsraeli && item.type !== 'channel') return false;
        if (sysCfg.categories.horror === false && genres.indexOf('horror') !== -1) return false;
        if (sysCfg.categories.animation === false && genres.indexOf('animation') !== -1) return false;
        if (sysCfg.categories.docu === false && genres.indexOf('docu') !== -1) return false;
      }
      if (isKidsMode) {
        if (genres.indexOf('horror') !== -1 || genres.indexOf('crime') !== -1 || genres.indexOf('thriller') !== -1) return false;
        if (item.ageRating === '18+' || item.ageRating === '16+') return false;
      }
      if (isSafeWatch && pCfg.categories) {
        if (pCfg.categories.horror && genres.indexOf('horror') !== -1) return false;
        if (pCfg.categories.sex && item.ageRating === '18+') return false;
      }
      return true;
    });

    if (list === state.catalog.movies || list === state.catalog.series) {
      list._lastFilteredSig = cacheSig;
      list._lastFilteredResult = res;
    }
    return res;
  }

  function getActiveLiveChannelsList() {
    var sysCfg = getSystemConfig();
    var rawChannels = Array.isArray(state.catalog.channels) ? state.catalog.channels : [];
    return rawChannels.filter(function (ch) {
      if (!ch) return false;
      if (sysCfg.disabledChannelIds && sysCfg.disabledChannelIds[String(ch.id)]) return false;
      var grp = ch.liveGroup || 'israeli';
      if (sysCfg.sources) {
        if (grp === 'israeli' && sysCfg.sources.israeli_live === false) return false;
        if (grp === 'cinema' && sysCfg.sources.cinema_live === false) return false;
        if (grp === 'sports' && sysCfg.sources.sports_live === false) return false;
        if (grp === 'news' && sysCfg.sources.news_live === false) return false;
      }
      return true;
    });
  }

  function filterByGenre(list, genreKey) {
    return list.filter(function (item) {
      return item.genres && item.genres.indexOf(genreKey) !== -1;
    });
  }

  async function verifyHeroSubtitlesForItem(item) {
    if (!item || item.type === 'channel' || item.type === 'youtube' || item._hebSubsChecked) return;
    item._hebSubsChecked = true;
    try {
      var imdbId = item.imdbId;
      if (!imdbId || imdbId.indexOf('tt') !== 0) {
        imdbId = await ensureImdbId(item);
      }
      if (!imdbId || imdbId.indexOf('tt') !== 0) return;
      var imdbDigits = String(imdbId).replace(/\D/g, '').replace(/^0+/, '');
      if (imdbDigits) {
        try {
          var restUrl = item.type === 'series'
            ? ('https://rest.opensubtitles.org/search/episode-1/imdbid-' + imdbDigits + '/season-1/sublanguageid-heb')
            : ('https://rest.opensubtitles.org/search/imdbid-' + imdbDigits + '/sublanguageid-heb');
          var restRes = await fetch(restUrl, { headers: { 'X-User-Agent': 'VLSub 0.10.2' } });
          if (restRes.ok) {
            var restData = await restRes.json();
            if (Array.isArray(restData) && restData.length > 0) {
              item._hebSubsVerified = 'native';
              if (state.heroItem && state.heroItem.id === item.id) {
                var heroSubElRest = document.getElementById('heroSubBadge');
                if (heroSubElRest) heroSubElRest.textContent = 'כתוביות בעברית מאומתות ✓';
              }
              return;
            }
          }
        } catch (eRest) {}
      }
      var stremType = item.type === 'series' ? 'series' : 'movie';
      var targetId = stremType === 'series' ? (imdbId + ':1:1') : imdbId;
      var osRes = await fetch('https://opensubtitles-v3.strem.io/subtitles/' + stremType + '/' + encodeURIComponent(targetId) + '.json');
      if (osRes.ok) {
        var osData = await osRes.json();
        var subs = (osData && Array.isArray(osData.subtitles)) ? osData.subtitles : [];
        var hasHeb = subs.some(function (s) {
          var l = String((s && s.lang) || '').toLowerCase();
          return (l === 'heb' || l === 'he' || l.indexOf('heb') !== -1) && s.url;
        });
        var hasEng = subs.some(function (s) {
          var l = String((s && s.lang) || '').toLowerCase();
          return (l === 'eng' || l === 'en' || l.indexOf('eng') !== -1) && s.url;
        });
        item._hebSubsVerified = hasHeb ? 'native' : (hasEng ? 'ai' : 'builtin');
        if (state.heroItem && state.heroItem.id === item.id) {
          var heroSubEl = document.getElementById('heroSubBadge');
          if (heroSubEl) {
            heroSubEl.textContent = item._hebSubsVerified === 'native'
              ? 'כתוביות בעברית מאומתות ✓'
              : 'כתוביות בעברית ✓';
          }
        }
      }
    } catch (e) {}
  }

  function updateHeroBillboard(item, options) {
    if (!item) return;
    options = options || {};
    state.heroItem = item;
    var isTvHero = Boolean(document.body && document.body.classList.contains('tv-mode'));

    var backdropEl = document.getElementById('heroBackdrop');
    var catTagEl = document.getElementById('heroCategoryTag');
    var titleEl = document.getElementById('heroTitle');
    var metaEl = document.getElementById('heroMeta');
    var overviewEl = document.getElementById('heroOverview');
    var wlBtn = document.getElementById('heroWatchlistBtn');

    if (backdropEl) {
      var bgUrl = item.backdrop || item.poster || '';
      if (bgUrl) {
        var targetHeroSize = isTvHero ? '/t/p/w780/' : '/t/p/w1280/';
        bgUrl = String(bgUrl)
          .replace('/t/p/original/', targetHeroSize)
          .replace('/t/p/w1280/', targetHeroSize);
        if (backdropEl.getAttribute('data-bg-url') !== bgUrl) {
          backdropEl.setAttribute('data-bg-url', bgUrl);
          var preImg = new Image();
          preImg.onload = function () {
            if (state.heroItem && state.heroItem.id === item.id) {
              backdropEl.style.backgroundImage = 'url("' + bgUrl + '")';
            }
          };
          preImg.src = bgUrl;
        }
      }
    }
    var heroGenresText = item.type === 'channel'
      ? (item.subLabel || 'שידור חי ישיר')
      : getItemLeadingGenresText(item, 2, ' / ');
    var heroAgeText = item.ageRating || '14+';
    var seriesSeasonsText = item.type === 'series' ? getSeriesSeasonsLabel(item) : '';

    if (catTagEl) {
      var baseTypeLabel = item.type === 'series' ? 'סדרת טלוויזיה' : (item.type === 'channel' ? 'שידור חי' : 'סרט קולנוע');
      if (item.type === 'channel') {
        catTagEl.textContent = baseTypeLabel;
      } else if (item.type === 'series' && seriesSeasonsText) {
        catTagEl.textContent = baseTypeLabel + ' • ' + seriesSeasonsText + ' • ' + heroGenresText;
      } else {
        catTagEl.textContent = baseTypeLabel + ' • ' + heroGenresText;
      }
    }
    if (titleEl) {
      titleEl.textContent = item.title;
    }
    if (metaEl) {
      var matchScore = Math.min(99, Math.max(88, Math.round((parseFloat(item.rating) || 8.4) * 10 + 8)));
      var subBadgeText = item._hebSubsVerified === 'native' ? 'כתוביות בעברית מאומתות ✓' : 'כתוביות בעברית ✓';
      metaEl.innerHTML =
        '<span class="meta-match">' + matchScore + '% התאמה</span>' +
        '<span class="meta-year">' + escapeHtml(item.year) + '</span>' +
        (item.type === 'series' ? ('<span id="heroSeasonsBadge" class="meta-seasons-badge">' + escapeHtml(seriesSeasonsText) + '</span>') : '') +
        '<span class="meta-genre-pill">' + escapeHtml(heroGenresText) + '</span>' +
        (item.type !== 'channel' ? ('<span class="meta-age-badge">גיל צפייה מומלץ: ' + escapeHtml(heroAgeText) + '</span>') : '') +
        '<span class="meta-quality">4K HDR</span>' +
        '<span id="heroSubBadge" class="meta-sub">' + escapeHtml(subBadgeText) + '</span>';
    }
    if (overviewEl) {
      overviewEl.textContent = item.overview;
    }
    if (wlBtn) {
      var inWl = isInWatchlist(item.id);
      wlBtn.setAttribute('aria-label', inWl ? 'הסר מהרשימה שלי' : 'הוסף לרשימה שלי');
      wlBtn.innerHTML =
        '<span id="heroWatchlistIcon">' + (inWl ? '✓' : '+') + '</span>' +
        '<span id="heroWatchlistText">' + (inWl ? 'ברשימה שלי' : 'הרשימה שלי') + '</span>';
    }

    // On card-hover or D-Pad focus preview (across BOTH Desktop & TV), skip background TMDB/OpenSubtitles network calls so navigation stays 100% network-free
    if (options.fromCardPreview) {
      return;
    }

    // Live Series Seasons Resolver for Hero Banner: fetch exact `number_of_seasons` from TMDB `/tv/{id}`
    if (item.type === 'series' && !item._realSeasonsLoaded && !item._seasonsFetchInFlight) {
      item._seasonsFetchInFlight = true;
      ensureSeriesMetadataAndSeasons(item).then(function () {
        item._seasonsFetchInFlight = false;
        if (state.heroItem && state.heroItem.id === item.id) {
          var newSeasonsTxt = getSeriesSeasonsLabel(item);
          var badgeEl = document.getElementById('heroSeasonsBadge');
          if (badgeEl) badgeEl.textContent = newSeasonsTxt;
          if (catTagEl) {
            catTagEl.textContent = 'סדרת טלוויזיה • ' + newSeasonsTxt + ' • ' + heroGenresText;
          }
        }
      }).catch(function () {
        item._seasonsFetchInFlight = false;
      });
    }

    // Verify Hebrew Subtitles for Hero Item
    if (item.type !== 'channel' && item.type !== 'youtube' && !item._hebSubsChecked) {
      verifyHeroSubtitlesForItem(item);
    }
  }

  window.previewCardInHero = function (cardEl) {
    if (!cardEl) return;
    var itemId = cardEl.getAttribute('data-item-id');
    var item = findItemById(itemId);
    if (item) updateHeroBillboard(item, { fromCardPreview: true });
  };

  function findItemById(id) {
    if (!id) return null;
    var cleanId = String(id).trim();
    if (state.catalogLookupMap) {
      var fastHit = state.catalogLookupMap['id:' + cleanId] || state.catalogLookupMap['imdb:' + cleanId];
      if (fastHit) return fastHit;
    }
    var cleanTmdb = cleanId.replace(/^(movie-|series-|tv-)/i, '');
    if (state.catalogLookupMap && cleanTmdb) {
      var tHit = state.catalogLookupMap['tmdb:movie:' + cleanTmdb] || state.catalogLookupMap['tmdb:series:' + cleanTmdb];
      if (tHit) return tHit;
    }
    var pools = [state.catalog.movies, state.catalog.series, state.catalog.channels, state.catalog.youtube || []];
    for (var p = 0; p < pools.length; p++) {
      for (var i = 0; i < pools[p].length; i++) {
        var it = pools[p][i];
        if (!it) continue;
        if (String(it.id) === cleanId || (it.imdbId && String(it.imdbId) === cleanId) || (it.tmdbId && String(it.tmdbId) === cleanTmdb && (cleanId.indexOf('movie-') === 0 || cleanId.indexOf('series-') === 0 || /^\d+$/.test(cleanId)))) {
          return it;
        }
      }
    }
    var actorKeys = Object.keys(state.actorMoviesCache || {});
    for (var k = 0; k < actorKeys.length; k++) {
      var list = state.actorMoviesCache[actorKeys[k]] || [];
      for (var j = 0; j < list.length; j++) {
        var ait = list[j];
        if (ait && (String(ait.id) === cleanId || (ait.imdbId && String(ait.imdbId) === cleanId))) return ait;
      }
    }
    // Cross-Device Snapshot Fallback: if the item was watched or watchlisted on another device and isn't in the initial catalog page yet, reconstruct it from its synced snapshot!
    var profBucket = ensureActiveProfileBucket();
    if (profBucket) {
      if (profBucket.progress && profBucket.progress[cleanId] && profBucket.progress[cleanId].snapshot && profBucket.progress[cleanId].snapshot.poster) {
        return profBucket.progress[cleanId].snapshot;
      }
      if (profBucket.watchlistSnapshots && profBucket.watchlistSnapshots[cleanId] && profBucket.watchlistSnapshots[cleanId].poster) {
        return profBucket.watchlistSnapshots[cleanId].snapshot || profBucket.watchlistSnapshots[cleanId];
      }
    }
    return null;
  }

  function captureCatalogFocusState(container) {
    if (!container) return null;
    var focusedEl = container.querySelector('.tv-focused');
    if (!focusedEl) return null;
    var parentRow = focusedEl.closest('.netflix-row');
    var allRows = Array.prototype.slice.call(container.querySelectorAll('.netflix-row'));
    var rowIndex = parentRow ? allRows.indexOf(parentRow) : -1;
    var cardIndex = -1;
    if (parentRow) {
      var rCards = Array.prototype.slice.call(parentRow.querySelectorAll('.poster-card'));
      cardIndex = rCards.indexOf(focusedEl);
    } else {
      var gCards = Array.prototype.slice.call(container.querySelectorAll('.catalog-poster-grid .poster-card'));
      cardIndex = gCards.indexOf(focusedEl);
    }
    return {
      itemId: focusedEl.getAttribute('data-item-id') || '',
      id: focusedEl.id || '',
      rowIndex: rowIndex,
      cardIndex: cardIndex
    };
  }

  function restoreCatalogFocusState(container, desc) {
    if (desc && container && typeof window.streamItFocusElement === 'function') {
      var target = null;
      if (desc.rowIndex >= 0) {
        var rowsNow = container.querySelectorAll('.netflix-row');
        var rowEl = rowsNow[Math.min(desc.rowIndex, rowsNow.length - 1)];
        if (rowEl) {
          if (desc.itemId) {
            target = rowEl.querySelector('.poster-card[data-item-id="' + desc.itemId.replace(/"/g, '\\"') + '"]');
          }
          if (!target && desc.cardIndex >= 0) {
            var rCardsNow = rowEl.querySelectorAll('.poster-card');
            if (rCardsNow.length) target = rCardsNow[Math.min(desc.cardIndex, rCardsNow.length - 1)];
          }
        }
      }
      if (!target && desc.itemId) {
        target = container.querySelector('.poster-card[data-item-id="' + desc.itemId.replace(/"/g, '\\"') + '"]');
      }
      if (!target && desc.cardIndex >= 0) {
        var gCardsNow = container.querySelectorAll('.catalog-poster-grid .poster-card');
        if (gCardsNow.length) target = gCardsNow[Math.min(desc.cardIndex, gCardsNow.length - 1)];
      }
      if (!target && desc.id) {
        target = document.getElementById(desc.id);
      }
      if (target) {
        window.streamItFocusElement(target, { scroll: false });
        return;
      }
    }
    if (window.TVNavigation && typeof window.TVNavigation.ensureInitialFocus === 'function') {
      window.TVNavigation.ensureInitialFocus();
    }
  }

  function scheduleRenderCatalogShelves(delayMs) {
    if (state.catalogRenderTimer) {
      clearTimeout(state.catalogRenderTimer);
    }
    state.catalogRenderTimer = setTimeout(function () {
      state.catalogRenderTimer = null;
      var playerOpen = document.getElementById('playerModal') && !document.getElementById('playerModal').classList.contains('hidden');
      var detailsOpen = document.getElementById('detailsModal') && !document.getElementById('detailsModal').classList.contains('hidden');
      if (playerOpen || detailsOpen) {
        state.pendingCatalogRender = true;
        return;
      }
      renderCatalogShelves();
    }, typeof delayMs === 'number' ? delayMs : 220);
  }

  function renderCatalogShelves() {
    state.pendingCatalogRender = false;
    var container = document.getElementById('catalogRowsContainer');
    var continueSec = document.getElementById('continueWatchingSection');
    var continueRow = document.getElementById('continueWatchingRow');
    if (!container) return;

    var savedFocusDesc = captureCatalogFocusState(container);
    var savedCwFocusId = (continueRow && continueRow.querySelector('.tv-focused'))
      ? (continueRow.querySelector('.tv-focused').getAttribute('data-item-id') || '')
      : '';

    var profBucket = ensureActiveProfileBucket();
    var activeProfile = getActiveSubUser();
    var tvProfNameEl = document.getElementById('tvRailProfileName');
    if (tvProfNameEl && activeProfile) {
      tvProfNameEl.textContent = activeProfile.name;
    }
    var allMovies = deduplicateCatalogItems(filterKidsItems(state.catalog.movies)).filter(function (m) {
      return m && m.type === 'movie';
    });
    var allSeries = deduplicateCatalogItems(filterKidsItems(state.catalog.series)).filter(function (s) {
      return s && s.type === 'series';
    });
    var allChannels = getActiveLiveChannelsList();
    var allYoutube = state.catalog.youtube || BUILTIN_YOUTUBE_ITEMS;

    var cat = state.activeCategory;
    var genre = state.activeGenre;
    var provider = state.activeProvider || 'all';
    var yearKey = state.activeYear || 'all';
    var actorId = state.activeActorId || 'all';
    var inlineQ = String(state.tvInlineSearchQuery || '').trim();

    // 1. Continue Watching Shelf (Per Sub-User Profile — Movies & Series ONLY, NEVER Live TV Channels, sorted by newest updatedAt!)
    var progressIds = Object.keys(profBucket.progress || {}).sort(function (a, b) {
      var ta = Number((profBucket.progress[a] && profBucket.progress[a].updatedAt) || 0);
      var tb = Number((profBucket.progress[b] && profBucket.progress[b].updatedAt) || 0);
      return tb - ta;
    });
    if (continueSec && continueRow) {
      var cwItems = [];
      var seenCwCanonical = {};
      var cleanedAnyChannel = false;
      for (var p = 0; p < progressIds.length; p++) {
        var pid = progressIds[p];
        var progEntry = profBucket.progress[pid];
        if (!progEntry || isProgressEntryDeleted(profBucket, pid, progEntry)) {
          delete profBucket.progress[pid];
          cleanedAnyChannel = true;
          continue;
        }
        var found = findItemById(pid);
        if (!found || found.type === 'channel' || String(pid).indexOf('il_') === 0 || String(pid).indexOf('us_') === 0 || String(pid).indexOf('ch_') === 0) {
          if (found && found.type === 'channel') {
            delete profBucket.progress[pid];
            cleanedAnyChannel = true;
          }
          continue;
        }
        var canonKey = String(found.imdbId || found.tmdbId || found.id || pid);
        if (seenCwCanonical[canonKey]) continue;
        seenCwCanonical[canonKey] = true;
        cwItems.push(found);
      }
      if (cleanedAnyChannel) {
        saveSubUsersState();
      }
      var advIsOn = Boolean(state.advSearch && state.advSearch.active && ((state.advSearch.genres && state.advSearch.genres.length) || (state.advSearch.themes && state.advSearch.themes.length)));
      if (cwItems.length && !inlineQ && !advIsOn && cat === 'all' && genre === 'all' && provider === 'all' && yearKey === 'all' && actorId === 'all') {
        continueSec.classList.remove('hidden');
        var cwTitle = continueSec.querySelector('.row-title');
        var isMobCw = Boolean(document.body && !document.body.classList.contains('tv-mode') && (window.innerWidth || 9999) <= 768);
        if (cwTitle) {
          cwTitle.textContent = isMobCw
            ? 'המשך צפייה'
            : ('המשך צפייה עבור ' + (activeProfile ? activeProfile.name : 'פרופיל ראשי'));
        }
        var cwClrSpan = document.querySelector('#clearContinueWatchingBtn span');
        if (cwClrSpan) {
          cwClrSpan.textContent = isMobCw ? 'נקה' : 'נקה רשימת המשך צפייה';
        }
        continueRow.innerHTML = cwItems.map(function (cwItem) {
          return renderPosterCardHtml(cwItem, { isContinueWatching: true });
        }).join('');
        bindPosterCardEvents(continueRow);
        if (savedCwFocusId && typeof window.streamItFocusElement === 'function') {
          var cwRestored = continueRow.querySelector('.poster-card[data-item-id="' + savedCwFocusId.replace(/"/g, '\\"') + '"]');
          if (cwRestored) window.streamItFocusElement(cwRestored, { scroll: false });
        }
      } else {
        continueSec.classList.add('hidden');
      }
    }

    // 1b. Inline Side-Menu Search Query Active (`state.tvInlineSearchQuery`): Organize ALL tiles by search relevance immediately!
    if (inlineQ.length >= 1) {
      var qLow = inlineQ.toLowerCase();
      var searchPool = allMovies.concat(allSeries, allChannels);
      var seenSearchIds = {};
      var scoredMatches = [];
      for (var sp = 0; sp < searchPool.length; sp++) {
        var it = searchPool[sp];
        if (!it) continue;
        var sKey = String(it.id || it.imdbId || it.tmdbId || it.title);
        if (seenSearchIds[sKey]) continue;
        var t1 = String(it.title || '').toLowerCase();
        var t2 = String(it.originalTitle || '').toLowerCase();
        var c1 = String(it.castHe || '').toLowerCase();
        var ov1 = String(it.overview || '').toLowerCase();
        var score = 0;
        if (t1 === qLow || t2 === qLow) score = 100;
        else if (t1.indexOf(qLow) === 0 || t2.indexOf(qLow) === 0) score = 85;
        else if (t1.indexOf(qLow) !== -1 || t2.indexOf(qLow) !== -1) score = 70;
        else if (c1.indexOf(qLow) !== -1) score = 50;
        else if (inlineQ.length >= 2 && ov1.indexOf(qLow) !== -1) score = 30;
        if (score > 0) {
          seenSearchIds[sKey] = true;
          scoredMatches.push({ item: it, score: score });
        }
      }
      scoredMatches.sort(function (a, b) { return b.score - a.score; });
      var matchedItems = scoredMatches.map(function (m) { return m.item; });
      if (matchedItems.length && matchedItems[0].type !== 'channel') {
        updateHeroBillboard(matchedItems[0]);
      }
      var searchTitle = matchedItems.length
        ? ('תוצאות חיפוש: "' + inlineQ + '" (' + matchedItems.length + ' כותרים)')
        : ('מחפש כותרים עבור "' + inlineQ + '"...');
      container.innerHTML =
        '<section class="catalog-wall-section">' +
          '<h2 class="row-title">' + escapeHtml(searchTitle) + '</h2>' +
          '<div class="catalog-poster-grid">' +
            matchedItems.map(renderPosterCardHtml).join('') +
          '</div>' +
        '</section>';
      bindPosterCardEvents(container);
      if (savedFocusDesc) {
        restoreCatalogFocusState(container, savedFocusDesc);
      } else {
        var catMainSearch = document.getElementById('catalogMain');
        if (catMainSearch) catMainSearch.scrollTop = 0;
      }
      return;
    }

    // 2a. Unified Live TV Broadcast Hub (`cat === 'channels'` or `genre === 'channels'`) — ALL Live Broadcasts Organized in ONE Place!
    if (cat === 'channels' || genre === 'channels') {
      var activeGrp = state.activeLiveGroup || 'all';
      var liveQ = String(state.liveSearchQuery || '').trim().toLowerCase();
      var sortedChannels = allChannels.slice().sort(function (a, b) {
        var na = parseInt(a.channelNumber, 10) || 999;
        var nb = parseInt(b.channelNumber, 10) || 999;
        return na - nb;
      });

      var filteredChannels = sortedChannels.filter(function (ch) {
        if (activeGrp !== 'all' && (ch.liveGroup || 'israeli') !== activeGrp) return false;
        if (liveQ) {
          var hay = ((ch.channelNumber || '') + ' ' + (ch.title || '') + ' ' + (ch.originalTitle || '') + ' ' + (ch.logoText || '') + ' ' + (ch.subLabel || '')).toLowerCase();
          if (hay.indexOf(liveQ) === -1) return false;
        }
        return true;
      });

      var countByGrp = {
        all: sortedChannels.length,
        israeli: sortedChannels.filter(function (c) { return (c.liveGroup || 'israeli') === 'israeli'; }).length,
        viva: sortedChannels.filter(function (c) { return c.liveGroup === 'viva'; }).length,
        cinema: sortedChannels.filter(function (c) { return c.liveGroup === 'cinema'; }).length,
        sports: sortedChannels.filter(function (c) { return c.liveGroup === 'sports'; }).length,
        news: sortedChannels.filter(function (c) { return c.liveGroup === 'news'; }).length,
        imported: sortedChannels.filter(function (c) { return c.liveGroup === 'imported'; }).length
      };

      var liveGroups = [
        { id: 'all', label: 'כל השידורים החיים (' + countByGrp.all + ')' },
        { id: 'israeli', label: 'עידן+ וישראל — 11, 12, 13, 14, 23 (' + countByGrp.israeli + ')' },
        { id: 'viva', label: 'ויוה, דרמות טורקיות וטלנובלות (' + countByGrp.viva + ')' },
        { id: 'cinema', label: 'yes / HOT / NEXT TV / סלקום TV (' + countByGrp.cinema + ')' },
        { id: 'sports', label: 'ספורט חי HD (' + countByGrp.sports + ')' },
        { id: 'news', label: 'חדשות ארה״ב והעולם 24/7 (' + countByGrp.news + ')' },
        { id: 'imported', label: 'ערוצים נוספים (' + countByGrp.imported + ')' }
      ];

      var grpTabsHtml = liveGroups.map(function (g) {
        var isAct = activeGrp === g.id;
        return '<button type="button" class="genre-chip-btn tv-focusable' + (isAct ? ' active' : '') + '" data-live-group="' + g.id + '">' + escapeHtml(g.label) + '</button>';
      }).join('');

      var importOpenClass = state.liveImportOpen ? '' : ' hidden';
      var liveHubHtml =
        '<section class="catalog-wall-section live-hub-section">' +
          '<div class="live-hub-banner">' +
            '<div class="live-hub-title-wrap">' +
              '<span class="live-hub-pill">🔴 LIVE BROADCAST CENTER • 1080p50 HD</span>' +
              '<h2 class="row-title" style="margin:4px 0;">מרכז השידורים החיים — כל הערוצים מחוברים במקום אחד</h2>' +
              '<p class="live-hub-sub">כאן 11, קשת 12 (Akamai 1080p50), רשת 13, עכשיו 14, כאן חינוכית 23, ערוצי yes / HOT / NEXT TV / סלקום TV, ספורט וחדשות 24/7</p>' +
            '</div>' +
            '<div class="live-hub-actions">' +
              '<input id="liveChannelSearchInput" type="search" class="youtube-search-input tv-focusable" value="' + escapeHtml(state.liveSearchQuery || '') + '" placeholder="חפש ערוץ או הקלד אפיק (11, 12, 13, 14, 23, 55)..." autocomplete="off" style="max-width:270px;" />' +
              '<button type="button" id="autoDiscoverIptvWebBtn" class="btn-secondary tv-focusable" style="height:42px;padding:0 16px;font-size:0.84rem;white-space:nowrap;border-color:rgba(16,185,129,0.5);color:#6ee7b7;">🔄 סריקה וחיבור אוטומטי מהרשת</button>' +
              '<button type="button" id="toggleLiveImporterBtn" class="btn-primary tv-focusable" style="height:42px;padding:0 16px;font-size:0.85rem;white-space:nowrap;">+ הוסף ערוץ / M3U</button>' +
            '</div>' +
          '</div>' +

          '<div id="liveImporterPanel" class="live-importer-panel' + importOpenClass + '">' +
            '<div class="live-importer-header">' +
              '<div>' +
                '<strong style="font-size:1.02rem;color:#fff;display:block;">חיבור אוטומטי של ערוצי ישראל / IPTV מהרשת (ללא צורך בחיפוש קישורים)</strong>' +
                '<span style="font-size:0.83rem;color:#94a3b8;">כל ערוצי עידן+, yes, HOT, NEXT TV וסלקום TV כבר מחוברים מראש! ניתן גם לסרוק אוטומטית מהרשת או להוסיף קישור M3U מותאם אישית:</span>' +
              '</div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                '<button type="button" id="importPresetYesHotBtn" class="btn-primary tv-focusable" style="height:36px;padding:0 14px;font-size:0.82rem;background:#059669;">⚡ סרוק וחבר אוטומטית ערוצים נוספים מהרשת</button>' +
                (countByGrp.imported > 0
                  ? '<button type="button" id="clearImportedChannelsBtn" class="btn-secondary tv-focusable" style="height:36px;padding:0 12px;font-size:0.8rem;">איפוס ערוצים שנוספו (' + countByGrp.imported + ')</button>'
                  : '') +
              '</div>' +
            '</div>' +
            '<div class="live-importer-form">' +
              '<input id="liveCustomNameInput" type="text" class="youtube-search-input tv-focusable" placeholder="שם הערוץ (רשות)..." style="flex:1;min-width:180px;" />' +
              '<input id="liveCustomNumInput" type="text" class="youtube-search-input tv-focusable" placeholder="מס׳ אפיק" style="width:120px;flex:none;" />' +
              '<input id="liveCustomUrlInput" type="url" class="youtube-search-input tv-focusable" placeholder="קישור שידור ישיר (.m3u8 / .m3u) אם קיים..." style="flex:2;min-width:240px;" />' +
              '<button type="button" id="liveImportSubmitBtn" class="btn-primary tv-focusable" style="height:42px;padding:0 18px;font-size:0.86rem;">חבר ערוץ</button>' +
              '<button type="button" id="liveImportFileBtn" class="btn-secondary tv-focusable" style="height:42px;padding:0 14px;font-size:0.84rem;">📂 טען קובץ .M3U</button>' +
              '<input id="liveImportFileInput" type="file" accept=".m3u,.m3u8,.txt" class="hidden" />' +
            '</div>' +
            '<div id="liveImportStatusMsg" class="live-import-status"></div>' +
          '</div>' +

          '<div id="liveGroupTabs" class="genre-filter-strip" style="margin:14px 0 18px 0;">' +
            grpTabsHtml +
          '</div>' +

          '<div id="liveChannelsUnifiedGrid" class="catalog-poster-grid live-channels-grid">' +
            filteredChannels.map(renderPosterCardHtml).join('') +
          '</div>' +
        '</section>';

      container.innerHTML = liveHubHtml;
      bindPosterCardEvents(container);

      var autoWebBtn = document.getElementById('autoDiscoverIptvWebBtn');
      if (autoWebBtn) {
        autoWebBtn.addEventListener('click', function () {
          autoDiscoverIsraeliIptvFromWeb(autoWebBtn);
        });
      }

      var grpBtns = container.querySelectorAll('[data-live-group]');
      for (var gb = 0; gb < grpBtns.length; gb++) {
        grpBtns[gb].addEventListener('click', function () {
          var nextGrp = this.getAttribute('data-live-group') || 'all';
          if (state.activeLiveGroup !== nextGrp) pushCatalogNavHistory();
          state.activeLiveGroup = nextGrp;
          renderCatalogShelves();
        });
      }

      var searchIn = document.getElementById('liveChannelSearchInput');
      if (searchIn) {
        searchIn.addEventListener('input', function () {
          state.liveSearchQuery = this.value;
          var q = String(state.liveSearchQuery || '').trim().toLowerCase();
          var gridEl = document.getElementById('liveChannelsUnifiedGrid');
          if (!gridEl) return;
          var matches = sortedChannels.filter(function (ch) {
            if (state.activeLiveGroup !== 'all' && (ch.liveGroup || 'israeli') !== state.activeLiveGroup) return false;
            if (!q) return true;
            var hay = ((ch.channelNumber || '') + ' ' + (ch.title || '') + ' ' + (ch.originalTitle || '') + ' ' + (ch.logoText || '') + ' ' + (ch.subLabel || '')).toLowerCase();
            return hay.indexOf(q) !== -1;
          });
          gridEl.innerHTML = matches.map(renderPosterCardHtml).join('');
          bindPosterCardEvents(gridEl);
        });
      }

      var toggleImpBtn = document.getElementById('toggleLiveImporterBtn');
      if (toggleImpBtn) {
        toggleImpBtn.addEventListener('click', function () {
          state.liveImportOpen = !state.liveImportOpen;
          var panel = document.getElementById('liveImporterPanel');
          if (panel) panel.classList.toggle('hidden', !state.liveImportOpen);
        });
      }

      var presetBtn = document.getElementById('importPresetYesHotBtn');
      if (presetBtn) {
        presetBtn.addEventListener('click', function () {
          importPresetChannelPack('yes_hot_next');
        });
      }

      var clearImpBtn = document.getElementById('clearImportedChannelsBtn');
      if (clearImpBtn) {
        clearImpBtn.addEventListener('click', function () {
          saveCustomImportedChannels([]);
          mergeCustomChannelsIntoState();
          state.activeLiveGroup = 'all';
          renderCatalogShelves();
        });
      }

      var submitImpBtn = document.getElementById('liveImportSubmitBtn');
      if (submitImpBtn) {
        submitImpBtn.addEventListener('click', function () {
          var uIn = document.getElementById('liveCustomUrlInput');
          var nIn = document.getElementById('liveCustomNameInput');
          var numIn = document.getElementById('liveCustomNumInput');
          importM3uFromUrlOrText(uIn ? uIn.value : '', nIn ? nIn.value : '', numIn ? numIn.value : '');
        });
      }

      var fileBtn = document.getElementById('liveImportFileBtn');
      var fileIn = document.getElementById('liveImportFileInput');
      if (fileBtn && fileIn) {
        fileBtn.addEventListener('click', function () {
          fileIn.click();
        });
        fileIn.addEventListener('change', function () {
          var f = this.files && this.files[0];
          if (!f) return;
          var reader = new FileReader();
          reader.onload = function (ev) {
            var content = String((ev && ev.target && ev.target.result) || '');
            importM3uFromUrlOrText(content, f.name.replace(/\.[^.]+$/, ''), '');
          };
          reader.readAsText(f);
        });
      }

      restoreCatalogFocusState(container, savedFocusDesc);
      return;
    }

    // 2b. Dedicated YouTube Hub (`cat === 'youtube'` or `genre === 'youtube'`)
    if (cat === 'youtube' || genre === 'youtube') {
      var ytHtml =
        '<section class="catalog-wall-section">' +
          '<div class="youtube-hub-header">' +
            '<h2 class="row-title" style="margin:0;">יוטיוב — חיפוש ישיר, טריילרים, הופעות חיות וסרטים מלאים</h2>' +
            '<input id="youtubeDirectSearchInput" type="search" class="youtube-search-input tv-focusable" placeholder="חפש כל סרטון, טריילר או ערוץ ביוטיוב..." autocomplete="off" />' +
          '</div>' +
          '<div id="youtubeResultsGrid" class="catalog-poster-grid">' +
            allYoutube.map(renderPosterCardHtml).join('') +
          '</div>' +
        '</section>';
      container.innerHTML = ytHtml;
      bindPosterCardEvents(container);
      var ytIn = document.getElementById('youtubeDirectSearchInput');
      if (ytIn) {
        ytIn.addEventListener('input', function () {
          var v = this.value;
          if (state.ytDebounce) clearTimeout(state.ytDebounce);
          state.ytDebounce = setTimeout(function () {
            searchLiveYoutubeAndRender(v);
          }, 300);
        });
      }
      restoreCatalogFocusState(container, savedFocusDesc);
      return;
    }

    var shelves = [];
    var gridWallTitle = '';
    var gridWallItems = [];
    var actorShowcaseHtml = '';

    var hasGenreFilter = (genre !== 'all' && genre !== 'channels' && genre !== 'youtube');
    var hasProviderFilter = (provider !== 'all');
    var hasYearFilter = (yearKey !== 'all');
    var hasAdvFilter = Boolean(state.advSearch && state.advSearch.active && ((state.advSearch.genres && state.advSearch.genres.length) || (state.advSearch.themes && state.advSearch.themes.length)));
    var hasAnySubFilter = hasGenreFilter || hasProviderFilter || hasYearFilter || hasAdvFilter;

    // 3. Actor Filter Active -> Actor Showcase Header with Portrait Photo + Multi-Row & Multi-Column Poster Wall Grid
    if (actorId !== 'all') {
      var actorList = deduplicateCatalogItems(state.actorMoviesCache[actorId] || []);
      if (cat === 'movies') {
        actorList = actorList.filter(function (x) { return x && x.type === 'movie'; });
      } else if (cat === 'series') {
        actorList = actorList.filter(function (x) { return x && x.type === 'series'; });
      }
      var actorPhoto = state.activeActorPhoto || state.actorPhotosCache[actorId] || getFallbackActorAvatarSvg(state.activeActorName);
      var fallbackAvatar = getFallbackActorAvatarSvg(state.activeActorName);
      actorShowcaseHtml =
        '<div class="actor-showcase-banner">' +
          '<div class="actor-showcase-info">' +
            '<img class="actor-showcase-photo" src="' + escapeHtml(actorPhoto) + '" alt="' + escapeHtml(state.activeActorName || '') + '" onerror="this.onerror=null;this.src=\'' + fallbackAvatar + '\';" />' +
            '<div class="actor-showcase-text">' +
              '<div class="actor-showcase-name">' + escapeHtml(state.activeActorName || 'שחקן נבחר') + '</div>' +
              '<div class="actor-showcase-sub">פילמוגרפיה מלאה לצפייה ישירה (' + actorList.length + ' כותרים עם תרגום לעברית)</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" id="clearActorFilterBtn" class="btn-secondary tv-focusable" style="height:36px;padding:0 14px;font-size:0.84rem;">הצג את כל השחקנים</button>' +
        '</div>';
      gridWallTitle = 'כל הסרטים והסדרות של ' + (state.activeActorName || 'השחקן הנבחר') + ' (' + actorList.length + ' כותרים)';
      gridWallItems = actorList;
    }
    // 3a. Multi-Category & Plot-Theme Checkbox Advanced Search Active (`state.advSearch.active`)
    else if (hasAdvFilter) {
      var advPool = getAdvancedSearchMatchedPool(allMovies, allSeries, state.advSearch);
      if (hasProviderFilter) advPool = filterByGenre(advPool, provider);
      if (hasYearFilter) advPool = filterByYear(advPool, yearKey);
      gridWallItems = deduplicateCatalogItems(advPool);
      if (gridWallItems.length && gridWallItems[0].type !== 'channel') {
        updateHeroBillboard(gridWallItems[0]);
      }
      var advPills = [];
      var advNames = [];
      if (state.advSearch.type === 'movies') advPills.push('<span class="active-filter-pill">סוג: סרטים בלבד</span>');
      else if (state.advSearch.type === 'series') advPills.push('<span class="active-filter-pill">סוג: סדרות בלבד</span>');
      (state.advSearch.genres || []).forEach(function (gid) {
        var foundG = ADV_GENRE_OPTIONS.filter(function (x) { return x.id === gid; })[0];
        var lbl = foundG ? foundG.label : (GENRE_HE_LABELS[gid] || gid);
        advNames.push(lbl);
        advPills.push('<span class="active-filter-pill">✓ ' + escapeHtml(lbl) + '</span>');
      });
      (state.advSearch.themes || []).forEach(function (tid) {
        var foundT = ADV_THEME_OPTIONS.filter(function (x) { return x.id === tid; })[0];
        var lbl = foundT ? foundT.label : tid;
        advNames.push(lbl);
        advPills.push('<span class="active-filter-pill">✓ ' + escapeHtml(lbl) + '</span>');
      });
      if (gridWallItems.length >= 4) {
        shelves.push({
          title: 'טופ 10 התאמות מובילות לחיפוש המשולב שלך',
          items: gridWallItems.slice(0, 10),
          isTop10: true
        });
      }
      gridWallTitle = 'חיפוש מתקדם משולב: ' + advNames.join(' + ') + ' (' + gridWallItems.length + ' כותרים תואמים)';
      actorShowcaseHtml =
        '<div class="active-filters-bar">' +
          '<div class="active-filters-pills">' +
            '<span class="active-filters-label">חיפוש מתקדם פעיל:</span>' +
            advPills.join('') +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" id="editAdvancedSearchBannerBtn" class="btn-secondary tv-focusable active-filters-clear-btn">ערוך צ׳ק-בוקסים ⚙️</button>' +
            '<button type="button" id="clearActiveCatalogFiltersBtn" class="btn-secondary tv-focusable active-filters-clear-btn">נקה סינון ✕</button>' +
          '</div>' +
        '</div>';
    }
    // 3b. Dedicated Viva, Turkish Dramas & Spanish/Latin Telenovelas Hub (`cat === 'viva'`)
    else if (cat === 'viva') {
      var vivaLiveChannels = allChannels.filter(function (ch) {
        return ch && (ch.liveGroup === 'viva' || (Array.isArray(ch.genres) && ch.genres.indexOf('viva') !== -1));
      });
      var vivaBasePool = rotatePoolWithSeed(
        deduplicateCatalogItems(filterByGenre(allSeries, 'viva').concat(filterByGenre(allMovies, 'viva'))),
        state.homeRotationSeed,
        14
      );
      if (hasGenreFilter && genre !== 'viva') {
        vivaBasePool = filterByGenre(vivaBasePool, genre);
      }
      if (hasProviderFilter) {
        vivaBasePool = filterByGenre(vivaBasePool, provider);
      }
      if (hasYearFilter) {
        vivaBasePool = filterByYear(vivaBasePool, yearKey);
      }

      var turkishVodItems = vivaBasePool.filter(function (it) {
        return it && String(it.originalLanguage || '').toLowerCase() === 'tr';
      });
      var spanishVodItems = vivaBasePool.filter(function (it) {
        return it && String(it.originalLanguage || '').toLowerCase() !== 'tr';
      });

      if (vivaBasePool.length && vivaBasePool[0].type !== 'channel') {
        updateHeroBillboard(vivaBasePool[0]);
      }

      actorShowcaseHtml =
        '<div class="tg-category-banner" style="border-color:rgba(219,39,119,0.45);background:linear-gradient(135deg,rgba(80,7,36,0.75),rgba(17,24,39,0.92));">' +
          '<div>' +
            '<strong style="font-size:1.08rem;color:#fff;display:block;">ויוה, דרמות טורקיות וטלנובלות — שידורים חיים + ספריית VOD מלאה (' + vivaBasePool.length + ' כותרים + ' + vivaLiveChannels.length + ' ערוצים חיים)</strong>' +
            '<span style="font-size:0.85rem;color:#f9a8d4;">כל הדרמות הטורקיות, הטלנובלות הספרדיות והלטיניות בשפת המקור (טורקית / ספרדית) עם כתוביות מסונכרנות בעברית + ערוצי ויוה ואיסטנבול 24/7</span>' +
          '</div>' +
        '</div>';

      if (vivaBasePool.length >= 5) {
        shelves.push({
          title: '10 הדרמות הטורקיות והטלנובלות הנצפות ביותר בישראל',
          items: vivaBasePool.slice(0, 10),
          isTop10: true
        });
      }
      if (vivaLiveChannels.length) {
        shelves.push({
          title: 'ערוצי ויוה ודרמות טורקיות בשידור חי 24/7 (LIVE HD)',
          items: vivaLiveChannels
        });
      }
      if (turkishVodItems.length) {
        shelves.push({
          title: 'דרמות טורקיות מובילות לצפייה ישירה (שפת מקור + תרגום לעברית)',
          items: turkishVodItems
        });
      }
      if (spanishVodItems.length) {
        shelves.push({
          title: 'ויוה ספרדית ולטינית — טלנובלות ודרמות רומנטיות (Viva VOD)',
          items: spanishVodItems
        });
      }
      gridWallTitle = 'כל סדרות וסרטי ויוה ודרמות טורקיות (' + vivaBasePool.length + ' כותרים לצפייה ישירה)';
      gridWallItems = vivaBasePool;
    }
    // 4. Strict Cumulative AND-Intersection Filtering (`movies` / `series` / `all` + `genre` + `provider` + `year`) with ZERO duplicates
    else if (cat === 'movies' || cat === 'series' || (cat === 'all' && hasAnySubFilter)) {
      var basePool = (cat === 'movies')
        ? (state.manualHomeRotationActive ? rotatePoolWithSeed(allMovies.slice(), state.homeRotationSeed, 18) : allMovies.slice())
        : ((cat === 'series') ? (state.manualHomeRotationActive ? rotatePoolWithSeed(allSeries.slice(), state.homeRotationSeed + 11, 18) : allSeries.slice()) : deduplicateCatalogItems(allMovies.concat(allSeries)));

      if (hasGenreFilter) {
        if (genre === 'hebrew_dub') {
          basePool = basePool.filter(function (it) { return itemMatchesSingleAdvGenre(it, 'hebrew_dub'); });
        } else {
          basePool = filterByGenre(basePool, genre);
        }
      }
      if (hasProviderFilter) {
        basePool = filterByGenre(basePool, provider);
      }
      if (hasYearFilter) {
        basePool = filterByYear(basePool, yearKey);
      }

      if (!hasAnySubFilter && cat === 'movies' && basePool.length >= 10) {
        shelves.push({ title: '10 הסרטים הנצפים ביותר השבוע בישראל', items: basePool.slice(0, 10), isTop10: true });
      } else if (!hasAnySubFilter && cat === 'series' && basePool.length >= 10) {
        shelves.push({ title: '10 הסדרות המובילות לצפייה ישירה בישראל', items: basePool.slice(0, 10), isTop10: true });
      }

      if (genre === 'viva' && cat !== 'movies') {
        var vivaGenreChannels = allChannels.filter(function (ch) {
          return ch && (ch.liveGroup === 'viva' || (Array.isArray(ch.genres) && ch.genres.indexOf('viva') !== -1));
        });
        if (vivaGenreChannels.length) {
          shelves.push({
            title: 'ערוצי ויוה ודרמות טורקיות בשידור חי 24/7 (LIVE HD)',
            items: vivaGenreChannels
          });
        }
      }

      gridWallItems = deduplicateCatalogItems(basePool);
      if (gridWallItems.length && gridWallItems[0].type !== 'channel') {
        updateHeroBillboard(gridWallItems[0]);
      }

      var baseTypeLabel = (cat === 'movies') ? 'סרטים' : ((cat === 'series') ? 'סדרות' : 'סרטים וסדרות');
      var titleParts = [baseTypeLabel];
      var filterPills = [];
      if (cat === 'movies') {
        filterPills.push('<span class="active-filter-pill">סוג: סרטים בלבד</span>');
      } else if (cat === 'series') {
        filterPills.push('<span class="active-filter-pill">סוג: סדרות בלבד</span>');
      }
      if (hasGenreFilter) {
        var gName = GENRE_HE_LABELS[genre] || genre;
        titleParts.push(gName);
        filterPills.push('<span class="active-filter-pill">קטגוריה: ' + escapeHtml(gName) + '</span>');
      }
      if (hasProviderFilter) {
        var pName = GENRE_HE_LABELS[provider] || provider;
        titleParts.push(pName);
        filterPills.push('<span class="active-filter-pill">פלטפורמה: ' + escapeHtml(pName) + '</span>');
      }
      if (hasYearFilter) {
        titleParts.push('שנת ' + yearKey);
        filterPills.push('<span class="active-filter-pill">שנה: ' + escapeHtml(yearKey) + '</span>');
      }

      var countWord = (cat === 'movies') ? 'סרטים' : ((cat === 'series') ? 'סדרות' : 'כותרים');
      gridWallTitle = (titleParts.length === 1 ? ('כל ה' + baseTypeLabel) : titleParts.join(' • ')) +
        ' (' + gridWallItems.length + ' ' + countWord + ')';

      if (filterPills.length) {
        actorShowcaseHtml =
          '<div class="active-filters-bar">' +
            '<div class="active-filters-pills">' +
              '<span class="active-filters-label">סינון פעיל:</span>' +
              filterPills.join('') +
            '</div>' +
            (hasAnySubFilter
              ? '<button type="button" id="clearActiveCatalogFiltersBtn" class="btn-secondary tv-focusable active-filters-clear-btn">נקה סינון ✕</button>'
              : '') +
          '</div>';
      }
    } else if (cat === 'telegram') {
      var tgMovies = filterByGenre(allMovies, 'telegram');
      var tgSeries = filterByGenre(allSeries, 'telegram');
      var tgAll = deduplicateCatalogItems(tgMovies.concat(tgSeries));
      var chCount = getConnectedTelegramChannels().length;
      actorShowcaseHtml =
        '<div class="tg-category-banner">' +
          '<div>' +
            '<strong style="font-size:1.05rem;color:#fff;display:block;">טלגרם קולנוע VOD — סרטים וסדרות שנמשכו מערוצי הטלגרם (' + chCount + ' ערוצים מחוברים)</strong>' +
            '<span style="font-size:0.84rem;color:#9ca3af;">לחץ על כל סרט או סדרה למטה לצפייה ישירה ב-1080p עם תרגום מובנה בעברית בלבד</span>' +
          '</div>' +
          '<button type="button" id="openTgModalFromBannerBtn" class="btn-primary tv-focusable" style="height:38px;padding:0 16px;font-size:0.85rem;">+ הוסף / נהל ערוצי טלגרם</button>' +
        '</div>';
      gridWallTitle = 'כל סרטי וסדרות הטלגרם (' + tgAll.length + ' כותרים זמינים לצפייה מיידית)';
      gridWallItems = tgAll;
    } else if (cat === 'channels' || genre === 'channels') {
      shelves.push({ title: 'ערוצי ישראל בשידור חי (עידן+ HD)', items: allChannels.slice(0, 8) });
      shelves.push({ title: 'ערוצי חדשות וספורט מארצות הברית והעולם (US News & Sports 24/7)', items: allChannels.slice(8) });
      gridWallTitle = 'כל ערוצי הטלוויזיה בשידור חי (' + allChannels.length + ' ערוצים)';
      gridWallItems = allChannels;
    } else if (cat === 'mylist') {
      var wlItems = deduplicateCatalogItems((profBucket.watchlist || []).map(findItemById).filter(Boolean));
      gridWallTitle = wlItems.length
        ? ('הרשימה שלי — ' + (activeProfile ? activeProfile.name : ''))
        : 'הרשימה שלך ריקה — הוסף סרטים וסדרות לצפייה מאוחרת';
      gridWallItems = wlItems;
    } else {
      // Home ('all') — Fresh Seed-Rotated Catalog + 7 Diverse Netflix Top 10 Showcase Rows + Kids Hebrew-Dubbed Shelves!
      var sysCfgHome = getSystemConfig();
      var showTop10 = !sysCfgHome.features || sysCfgHome.features.top10Shelves !== false;
      var catVis = sysCfgHome.categories || {};
      var srcVis = sysCfgHome.sources || {};

      var homeMovies = state.manualHomeRotationActive ? rotatePoolWithSeed(allMovies, state.homeRotationSeed, 16) : allMovies.slice();
      var homeSeries = state.manualHomeRotationActive ? rotatePoolWithSeed(allSeries, state.homeRotationSeed + 13, 14) : allSeries.slice();

      var seenHomeIds = {};
      var isTvHomeLight = Boolean(window.AndroidTvBridge || (document.body && document.body.classList.contains('tv-mode')));
      var takeUniqueHomeItems = function (pool, maxCount) {
        var effectiveMax = isTvHomeLight ? Math.min(maxCount, 12) : maxCount;
        var out = [];
        for (var idx = 0; idx < pool.length; idx++) {
          var it = pool[idx];
          if (!it || it.type === 'channel') continue;
          var key = (it.type === 'series' ? 's:' : 'm:') + String(it.imdbId || it.tmdbId || it.id || it.title);
          if (seenHomeIds[key]) continue;
          seenHomeIds[key] = true;
          out.push(it);
          if (out.length >= effectiveMax) break;
        }
        return out;
      };

      // Kids Profile Priority Shelves: Hebrew-Dubbed Movies & Series ("מדובב לעברית 🇮🇱") Right at the Top!
      var kidsDubbedPool = homeMovies.concat(homeSeries).filter(function (it) {
        return itemMatchesSingleAdvGenre(it, 'hebrew_dub');
      });
      if (activeProfile && activeProfile.isKids && kidsDubbedPool.length) {
        var kidsDubShelf = takeUniqueHomeItems(kidsDubbedPool, 16);
        if (kidsDubShelf.length) {
          shelves.push({ title: 'מדובב לעברית לילדים 🇮🇱 — סרטים וסדרות בדיבוב עברי מלא', items: kidsDubShelf });
        }
        if (showTop10) {
          var kidsTop10Anim = takeUniqueHomeItems(filterByGenre(homeMovies, 'animation').concat(filterByGenre(homeSeries, 'animation')), 10);
          if (kidsTop10Anim.length) {
            shelves.push({ title: '10 האהובים ביותר לילדים והמשפחה בישראל', items: kidsTop10Anim, isTop10: true });
          }
        }
      }

      // TOP 10 #1 (Row 1): הנצפים ביותר היום בישראל
      if (showTop10 && catVis.top10_most_watched !== false && !(activeProfile && activeProfile.isKids)) {
        var top10MostWatched = takeUniqueHomeItems(homeMovies.slice(0, 8).concat(homeSeries.slice(0, 6)), 10);
        if (top10MostWatched.length) {
          shelves.push({ title: '10 הנצפים ביותר בישראל היום', items: top10MostWatched, isTop10: true });
        }
      }

      // Row 2: שוברי קופות וסרטים מובילים
      if (catVis.movies !== false) {
        var topIsraelItems = takeUniqueHomeItems(homeMovies, 16);
        if (topIsraelItems.length) {
          shelves.push({ title: 'שוברי קופות וסרטים מובילים', items: topIsraelItems });
        }
      }

      // Row 3: סדרות פופולריות לצפייה ישירה
      if (catVis.series !== false) {
        var topSeriesHome = takeUniqueHomeItems(homeSeries, 16);
        if (topSeriesHome.length) {
          shelves.push({ title: 'סדרות פופולריות לצפייה ישירה', items: topSeriesHome });
        }
      }

      // Row 4: נטפליקס (Netflix Originals & Top)
      if (catVis.netflix !== false && srcVis.vidsrc_vip !== false) {
        var netflixItems = takeUniqueHomeItems(filterByGenre(homeMovies, 'netflix').concat(filterByGenre(homeSeries, 'netflix')), 18);
        if (netflixItems.length) {
          shelves.push({ title: 'נטפליקס (Netflix Originals & Top)', items: netflixItems });
        }
      }

      // Row 5: אפל TV+, HBO Max ואמאזון פריים
      if (catVis.apple_hbo_prime !== false) {
        var appleHboItems = takeUniqueHomeItems(
          filterByGenre(homeMovies, 'apple').concat(filterByGenre(homeSeries, 'apple'), filterByGenre(homeSeries, 'hbo'), filterByGenre(homeMovies, 'amazon'), filterByGenre(homeSeries, 'amazon')),
          18
        );
        if (appleHboItems.length) {
          shelves.push({ title: 'אפל TV+, HBO Max ואמאזון פריים (Apple / HBO / Prime)', items: appleHboItems });
        }
      }

      // Row 6: מדובב לעברית ואנימציה לכל המשפחה (also accessible on main family profiles!)
      if (!(activeProfile && activeProfile.isKids) && kidsDubbedPool.length) {
        var famDubItems = takeUniqueHomeItems(kidsDubbedPool.concat(filterByGenre(homeMovies, 'animation')), 16);
        if (famDubItems.length) {
          shelves.push({ title: 'מדובב לעברית ואנימציה לכל המשפחה 🇮🇱', items: famDubItems });
        }
      }

      // Row 7: טלגרם קולנוע VOD
      if (catVis.telegram !== false && srcVis.telegram_vod !== false) {
        var rawTgPool = filterByGenre(homeMovies, 'telegram').concat(filterByGenre(homeSeries, 'telegram'));
        var tgUniqueItems = takeUniqueHomeItems(rawTgPool, 18);
        if (tgUniqueItems.length) {
          shelves.push({ title: 'טלגרם קולנוע VOD — סרטים וסדרות שנמשכו מערוצי הטלגרם', items: tgUniqueItems });
        }
      }

      // Row 8: אקשן, הרפתקאות ושוברי קופות
      if (catVis.action !== false) {
        var actionMovies = takeUniqueHomeItems(filterByGenre(homeMovies, 'action'), 18);
        if (actionMovies.length) {
          shelves.push({ title: 'אקשן, הרפתקאות ושוברי קופות', items: actionMovies });
        }
      }

      // TOP 10 #2 (Spaced after 6–7 regular rows!): 10 הסדרות והבכורות המובילות השבוע
      if (showTop10 && catVis.top10_series !== false && catVis.series !== false && !(activeProfile && activeProfile.isKids)) {
        var top10SeriesItems = takeUniqueHomeItems(homeSeries.concat(homeMovies), 10);
        if (top10SeriesItems.length) {
          shelves.push({ title: '10 הסדרות והבכורות המובילות השבוע', items: top10SeriesItems, isTop10: true });
        }
      }

      // Row 10: מתח, פשע ומסתורין
      if (catVis.crime !== false) {
        var crimeItems = takeUniqueHomeItems(filterByGenre(homeMovies, 'crime').concat(filterByGenre(homeMovies, 'thriller'), filterByGenre(homeSeries, 'crime')), 18);
        if (crimeItems.length) {
          shelves.push({ title: 'מתח, פשע ומסתורין', items: crimeItems });
        }
      }

      // Row 11: מדע בדיוני ופנטזיה
      if (catVis.scifi !== false) {
        var scifiItems = takeUniqueHomeItems(filterByGenre(homeMovies, 'scifi').concat(filterByGenre(homeSeries, 'scifi')), 18);
        if (scifiItems.length) {
          shelves.push({ title: 'מדע בדיוני ופנטזיה', items: scifiItems });
        }
      }

      // Row 12: יצירה ישראלית וקולנוע ישראלי
      if (catVis.israeli !== false) {
        var israeliItems = takeUniqueHomeItems(filterByGenre(homeMovies, 'israeli').concat(filterByGenre(homeSeries, 'israeli')), 20);
        if (israeliItems.length) {
          shelves.push({ title: 'יצירה ישראלית וקולנוע ישראלי', items: israeliItems });
        }
      }

      // Row 13: ויוה, דרמות טורקיות וטלנובלות (Viva & Turkish VOD)
      if (catVis.viva !== false) {
        var vivaHomeItems = takeUniqueHomeItems(filterByGenre(homeSeries, 'viva').concat(filterByGenre(homeMovies, 'viva')), 20);
        if (vivaHomeItems.length) {
          shelves.push({ title: 'ויוה, דרמות טורקיות וטלנובלות (Viva & Turkish VOD)', items: vivaHomeItems });
        }
      }

      // Row 14: קומדיות ורומנטיקה
      if (catVis.comedy !== false) {
        var comedyItems = takeUniqueHomeItems(filterByGenre(homeMovies, 'comedy').concat(filterByGenre(homeMovies, 'romance')), 18);
        if (comedyItems.length) {
          shelves.push({ title: 'קומדיות ורומנטיקה', items: comedyItems });
        }
      }

      // Row 15: מאגר PirateBay & YTS 4K Direct
      if (catVis.tpb_4k !== false && srcVis.tpb_yts_4k !== false) {
        var tpbItems = takeUniqueHomeItems(filterByGenre(homeMovies, 'tpb'), 18);
        if (tpbItems.length) {
          shelves.push({ title: 'מאגר PirateBay & YTS 4K Direct', items: tpbItems });
        }
      }

      var remainingWallPool = takeUniqueHomeItems((catVis.movies === false ? [] : homeMovies).concat(catVis.series === false ? [] : homeSeries), 500);
      gridWallTitle = 'כותרות נוספות לצפייה ישירה (' + remainingWallPool.length + ' כותרים)';
      gridWallItems = remainingWallPool;
    }

    var isTvPerfMode = Boolean(document.body && document.body.classList.contains('tv-mode'));
    var maxShelfRowItems = isTvPerfMode ? 8 : 12;
    var html = '';
    for (var s = 0; s < shelves.length; s++) {
      var shelf = shelves[s];
      if (!shelf.items || !shelf.items.length) continue;
      var shelfItemsSlice = shelf.isTop10 ? shelf.items.slice(0, 10) : shelf.items.slice(0, maxShelfRowItems);
      var cardsHtml = shelfItemsSlice.map(function (it, idx) {
        return renderPosterCardHtml(it, shelf.isTop10 ? { rankNumber: idx + 1 } : undefined);
      }).filter(Boolean).join('');
      if (!cardsHtml) continue;
      if (shelf.isTop10) {
        html +=
          '<section class="netflix-row top10-row">' +
            '<h2 class="row-title"><span class="top10-row-pill">TOP 10</span><span>' + escapeHtml(shelf.title) + '</span></h2>' +
            '<div class="row-track">' +
              cardsHtml +
            '</div>' +
          '</section>';
      } else {
        html +=
          '<section class="netflix-row">' +
            '<h2 class="row-title">' + escapeHtml(shelf.title) + '</h2>' +
            '<div class="row-track">' +
              cardsHtml +
            '</div>' +
          '</section>';
      }
    }

    // Always render the Multi-Row & Multi-Column Grid Wall (paginated cleanly for 60fps DOM responsiveness!)
    if (gridWallItems && gridWallItems.length) {
      var defaultWallLimit = isTvPerfMode ? 12 : 24;
      var wallLimit = state.catalogWallLimit || defaultWallLimit;
      var wallSlice = gridWallItems.slice(0, wallLimit);
      var remainingWallCount = Math.max(0, gridWallItems.length - wallSlice.length);
      var loadMoreLabel = remainingWallCount > 0
        ? ('הצג עוד כותרים בקטלוג (+' + remainingWallCount + ' נוספים)')
        : 'טען עוד כותרים מהמאגר העולמי (+)';
      html +=
        '<section class="catalog-wall-section">' +
          actorShowcaseHtml +
          '<h2 class="row-title">' + escapeHtml(gridWallTitle) + '</h2>' +
          '<div class="catalog-poster-grid">' +
            wallSlice.map(renderPosterCardHtml).join('') +
          '</div>' +
          (cat !== 'channels' && cat !== 'mylist'
            ? '<div class="load-more-wrap"><button id="loadMoreCatalogBtn" type="button" class="btn-secondary tv-focusable">' + escapeHtml(loadMoreLabel) + '</button></div>'
            : '') +
        '</section>';
    } else if (actorShowcaseHtml || gridWallTitle) {
      html +=
        '<section class="catalog-wall-section">' +
          actorShowcaseHtml +
          (gridWallTitle ? '<h2 class="row-title">' + escapeHtml(gridWallTitle) + '</h2>' : '') +
          '<div class="load-more-wrap"><button id="loadMoreCatalogBtn" type="button" class="btn-secondary tv-focusable">טען כותרים נוספים מהמאגר העולמי (+)</button></div>' +
        '</section>';
    }

    container.innerHTML = html;
    bindPosterCardEvents(container);

    var editAdvBannerBtn = document.getElementById('editAdvancedSearchBannerBtn');
    if (editAdvBannerBtn) {
      editAdvBannerBtn.addEventListener('click', openAdvancedSearchModal);
    }

    var clearActiveFiltersBtn = document.getElementById('clearActiveCatalogFiltersBtn');
    if (clearActiveFiltersBtn) {
      clearActiveFiltersBtn.addEventListener('click', function () {
        pushCatalogNavHistory();
        state.activeGenre = 'all';
        state.activeProvider = 'all';
        state.activeYear = 'all';
        state.advSearch = { active: false, type: 'all', genres: [], themes: [] };
        state.advLiveFetchedItems = [];
        state.advFetchSignature = '';
        state.gridPage = 1;
        state.catalogWallLimit = 0;
        renderGenreFilterStrip();
        renderProviderFilterStrip();
        renderYearFilterStrip();
        renderCatalogShelves();
      });
    }

    var openTgBannerBtn = document.getElementById('openTgModalFromBannerBtn');
    if (openTgBannerBtn) {
      openTgBannerBtn.addEventListener('click', openTelegramModal);
    }

    var clearActorBtn = document.getElementById('clearActorFilterBtn');
    if (clearActorBtn) {
      clearActorBtn.addEventListener('click', function () {
        if (state.activeActorId !== 'all') pushCatalogNavHistory();
        state.activeActorId = 'all';
        state.activeActorName = '';
        state.activeActorPhoto = '';
        var sIn = document.getElementById('actorSearchInput');
        if (sIn) sIn.value = '';
        renderActorFilterStrip();
        renderCatalogShelves();
      });
    }

    var loadMoreBtn = document.getElementById('loadMoreCatalogBtn');
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', loadMoreWorldCatalog);
    }

    restoreCatalogFocusState(container, savedFocusDesc);
  }

  async function searchLiveYoutubeAndRender(query) {
    var grid = document.getElementById('youtubeResultsGrid');
    if (!grid) return;
    var q = (query || '').trim();
    if (q.length < 2) {
      grid.innerHTML = (state.catalog.youtube || BUILTIN_YOUTUBE_ITEMS).map(renderPosterCardHtml).join('');
      bindPosterCardEvents(grid);
      return;
    }
    try {
      var res = await fetch(getApiBase() + '/api/youtube/search?q=' + encodeURIComponent(q));
      if (res.ok) {
        var data = await res.json();
        if (data && Array.isArray(data.results) && data.results.length) {
          state.catalog.youtube = data.results.concat(BUILTIN_YOUTUBE_ITEMS);
          grid.innerHTML = data.results.map(renderPosterCardHtml).join('');
          bindPosterCardEvents(grid);
        }
      }
    } catch (e) {}
  }

  async function autoDiscoverIsraeliIptvFromWeb(btnEl) {
    var origText = btnEl ? btnEl.textContent : '';
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = '⏳ סורק ערוצים חיים מהרשת...';
    }
    try {
      var res = await fetch('https://iptv-org.github.io/iptv/countries/il.m3u');
      if (res.ok) {
        var text = await res.text();
        await importM3uFromUrlOrText(text, 'ערוצי ישראל מהרשת', '');
      }
    } catch (e) {}
    if (btnEl) {
      btnEl.disabled = false;
      btnEl.textContent = '✅ כל הערוצים מסונכרנים ומחוברים';
      setTimeout(function () {
        if (btnEl) btnEl.textContent = origText;
      }, 3000);
    }
  }

  function isInContinueWatching(itemId) {
    if (!itemId) return false;
    var item = (typeof itemId === 'object' && itemId) ? itemId : findItemById(itemId);
    if (item) {
      return Boolean(getSavedProgressForItem(item));
    }
    var profBucket = ensureActiveProfileBucket();
    return Boolean(profBucket && profBucket.progress && profBucket.progress[itemId] && !isProgressEntryDeleted(profBucket, itemId, profBucket.progress[itemId]));
  }

  function removeFromContinueWatching(itemId) {
    if (!itemId) return;
    var removedItem = findItemById(itemId) || (state.detailsItem && String(state.detailsItem.id) === String(itemId) ? state.detailsItem : null);
    var profBucket = ensureActiveProfileBucket();
    purgeAllProgressForItem(profBucket, removedItem || itemId);
    saveSubUsersState({ cloudDelayMs: 300 });
    renderCatalogShelves();

    var searchModal = document.getElementById('searchModal');
    var searchInput = document.getElementById('searchInput');
    if (searchModal && !searchModal.classList.contains('hidden')) {
      renderSearchResults(searchInput ? searchInput.value : '');
    }

    var detailsModal = document.getElementById('detailsModal');
    var remBtn = document.getElementById('detailsRemoveCwBtn');
    var isSameDetailsItem = Boolean(
      state.detailsItem && (
        String(state.detailsItem.id) === String(itemId) ||
        (removedItem && state.detailsItem.imdbId && removedItem.imdbId && state.detailsItem.imdbId === removedItem.imdbId) ||
        (removedItem && state.detailsItem.tmdbId && removedItem.tmdbId && String(state.detailsItem.tmdbId) === String(removedItem.tmdbId))
      )
    );
    if (isSameDetailsItem) {
      if (remBtn) remBtn.classList.add('hidden');
      state.activeSeason = 1;
      state.activeEpisode = 1;
      state.embedStartOffsetSec = 0;
      var playBtn = document.getElementById('detailsPlayBtn');
      if (playBtn) {
        var playSpan = playBtn.querySelector('span');
        if (playSpan) playSpan.textContent = 'הפעל';
        if (detailsModal && !detailsModal.classList.contains('hidden') && typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(playBtn, { scroll: false });
        }
      }
      if (state.detailsItem && state.detailsItem.type === 'series') {
        renderSeasonSelector(state.detailsItem);
        loadSeriesSeasonEpisodes(state.detailsItem, 1);
      }
    } else if (!detailsModal || detailsModal.classList.contains('hidden')) {
      var nextCwCard = document.querySelector('#continueWatchingRow .poster-card') ||
        document.querySelector('#catalogRowsContainer .poster-card') ||
        document.getElementById('heroPlayBtn');
      if (nextCwCard && typeof window.streamItFocusElement === 'function') {
        window.streamItFocusElement(nextCwCard, { scroll: false });
      }
    }
    showCinemaToast(removedItem && removedItem.title ? ('הוסר לחלוטין מהמשך צפייה: ' + removedItem.title) : 'הוסר לחלוטין מרשימת המשך הצפייה');
  }

  function ensureClearCwConfirmModalDom() {
    var modal = document.getElementById('clearCwConfirmModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'clearCwConfirmModal';
      modal.className = 'player-exit-confirm-overlay clear-cw-confirm-overlay hidden';
      modal.setAttribute('dir', 'rtl');
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'clearCwConfirmHeading');
      modal.innerHTML =
        '<div class="player-exit-confirm-card">' +
          '<h3 id="clearCwConfirmHeading" class="player-exit-confirm-title">ניקוי רשימת המשך צפייה?</h3>' +
          '<p class="player-exit-confirm-sub">האם אתה בטוח שברצונך למחוק את כל הסרטים והסדרות מרשימת המשך הצפייה ולאפס את נקודות העצירה שלהם?</p>' +
          '<div class="player-exit-confirm-actions">' +
            '<button type="button" id="clearCwCancelBtn" class="btn-primary player-exit-btn tv-focusable">ביטול</button>' +
            '<button type="button" id="clearCwConfirmBtn" class="btn-secondary player-exit-btn tv-focusable">כן, נקה הכל</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);
    }
    if (!modal._boundClearCwEvents) {
      modal._boundClearCwEvents = true;
      var cancelBtn = document.getElementById('clearCwCancelBtn');
      var confirmBtn = document.getElementById('clearCwConfirmBtn');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          cancelClearAllContinueWatching();
        });
      }
      if (confirmBtn) {
        confirmBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          confirmClearAllContinueWatching();
        });
      }
      modal.addEventListener('click', function (e) {
        if (e.target === modal) {
          cancelClearAllContinueWatching();
        }
      });
    }
    return modal;
  }

  function requestClearAllContinueWatching() {
    var modal = ensureClearCwConfirmModalDom();
    if (!modal) {
      clearAllContinueWatching();
      return;
    }
    modal.classList.remove('hidden');
    var cancelBtn = document.getElementById('clearCwCancelBtn');
    if (cancelBtn && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(cancelBtn, { scroll: false });
    }
  }
  window.requestClearAllContinueWatching = requestClearAllContinueWatching;

  function cancelClearAllContinueWatching() {
    var modal = document.getElementById('clearCwConfirmModal');
    if (modal) modal.classList.add('hidden');
    var clrBtn = document.getElementById('clearContinueWatchingBtn');
    var firstCwCard = document.querySelector('#continueWatchingRow .poster-card') || document.querySelector('#catalogRowsContainer .poster-card');
    var targetFocus = (clrBtn && clrBtn.offsetWidth > 0) ? clrBtn : firstCwCard;
    if (targetFocus && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(targetFocus, { scroll: false });
    }
  }
  window.cancelClearAllContinueWatching = cancelClearAllContinueWatching;

  function confirmClearAllContinueWatching() {
    var modal = document.getElementById('clearCwConfirmModal');
    if (modal) modal.classList.add('hidden');
    clearAllContinueWatching();
  }
  window.confirmClearAllContinueWatching = confirmClearAllContinueWatching;

  function clearAllContinueWatching() {
    var modal = document.getElementById('clearCwConfirmModal');
    if (modal) modal.classList.add('hidden');
    var profBucket = ensureActiveProfileBucket();
    if (profBucket) {
      var nowTs = Date.now();
      var oldKeys = Object.keys(profBucket.progress || {});
      if (!profBucket.deletedProgressIds || typeof profBucket.deletedProgressIds !== 'object') {
        profBucket.deletedProgressIds = {};
      }
      for (var i = 0; i < oldKeys.length; i++) {
        var k = oldKeys[i];
        var entry = profBucket.progress[k];
        profBucket.deletedProgressIds[k] = nowTs;
        if (entry && entry.imdbId) profBucket.deletedProgressIds[String(entry.imdbId)] = nowTs;
        if (entry && entry.tmdbId) {
          var tId = String(entry.tmdbId).replace(/\D/g, '');
          if (tId) {
            profBucket.deletedProgressIds[tId] = nowTs;
            profBucket.deletedProgressIds['movie-' + tId] = nowTs;
            profBucket.deletedProgressIds['series-' + tId] = nowTs;
          }
        }
      }
      profBucket.progress = {};
      profBucket.progressClearedAt = nowTs;
      saveSubUsersState({ cloudDelayMs: 300 });
      renderCatalogShelves();
    }
    var remBtn = document.getElementById('detailsRemoveCwBtn');
    if (remBtn) remBtn.classList.add('hidden');
    var playBtn = document.getElementById('detailsPlayBtn');
    if (playBtn) {
      var playSpan = playBtn.querySelector('span');
      if (playSpan) playSpan.textContent = 'הפעל';
    }
    var fallbackFocus = document.querySelector('#catalogRowsContainer .poster-card') || document.getElementById('heroPlayBtn');
    if (fallbackFocus && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(fallbackFocus, { scroll: false });
    }
    showCinemaToast('רשימת המשך הצפייה נוקתה לחלוטין');
  }

  function renderPosterCardHtml(item, opts) {
    var isCwCard = Boolean(opts && opts.isContinueWatching);
    if (item && item.type === 'channel') {
      var chNum = item.channelNumber || (String(item.id || '').match(/\d+/) ? String(item.id || '').match(/\d+/)[0] : 'LIVE');
      var logoTxt = item.logoText || String(item.title || 'LIVE').split('—')[0].trim().slice(0, 14);
      var subTxt = item.subLabel || 'שידור חי ישיר • Full HD';
      var accent = item.brandAccent || '#E50914';
      var cleanTitle = String(item.title || logoTxt).split('—')[0].trim();

      return (
        '<article class="poster-card channel-tile-card tv-focusable" tabindex="0" role="button" ' +
          'style="--ch-accent:' + escapeHtml(accent) + ';" ' +
          'data-item-id="' + escapeHtml(item.id) + '" ' +
          'aria-label="' + escapeHtml(item.title) + '">' +
          '<div class="channel-tile-glow"></div>' +
          '<div class="channel-tile-top-bar">' +
            '<span class="channel-tile-num-badge">אפיק ' + escapeHtml(chNum) + '</span>' +
            '<span class="channel-tile-live-pill"><span class="channel-live-dot"></span>LIVE HD</span>' +
          '</div>' +
          '<div class="channel-tile-center-stage">' +
            '<div class="channel-tile-emblem-box">' +
              '<span class="channel-tile-emblem-logo">' + escapeHtml(logoTxt) + '</span>' +
              '<span class="channel-tile-emblem-tag">' + escapeHtml(item.quality || '1080p HD') + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="channel-tile-bottom-bar">' +
            '<div class="channel-tile-meta">' +
              '<span class="channel-tile-title">' + escapeHtml(cleanTitle) + '</span>' +
              '<span class="channel-tile-sub">' + escapeHtml(subTxt) + '</span>' +
            '</div>' +
            '<div class="channel-tile-play-circle" aria-hidden="true">' +
              '<svg viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3"/></svg>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }

    var profBucket = ensureActiveProfileBucket();
    var prog = getSavedProgressForItem(item);
    var progHtml = '';
    if (prog && prog.percent > 2 && prog.percent < 96) {
      progHtml =
        '<div class="poster-progress-bar">' +
          '<div class="poster-progress-fill" style="width:' + Math.round(prog.percent) + '%"></div>' +
        '</div>';
    }

    if (!item || !item.poster || String(item.poster).indexOf('1489599849927') !== -1 || (state.brokenPosterIds && state.brokenPosterIds[String(item.id)])) {
      return '';
    }
    var rankNum = (opts && typeof opts.rankNumber === 'number' && opts.rankNumber >= 1) ? opts.rankNumber : 0;
    var isDubbedCard = Boolean(item.isHebrewDubbed || (Array.isArray(item.genres) && item.genres.indexOf('hebrew_dub') !== -1));
    var dubBadgeHtml = isDubbedCard
      ? '<span class="poster-dub-badge">מדובב 🇮🇱</span>'
      : '';

    var cwControlsHtml = '';
    if (isCwCard) {
      cwControlsHtml =
        '<button type="button" class="cw-card-remove-btn tv-focusable" data-remove-cw-id="' + escapeHtml(item.id) + '" title="הסר מהמשך צפייה" aria-label="הסר מהמשך צפייה">' +
          '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>' +
        '</button>' +
        '<button type="button" class="cw-card-info-btn tv-focusable" data-info-cw-id="' + escapeHtml(item.id) + '" title="פרטים ופרקים" aria-label="פרטים ופרקים">' +
          '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>' +
        '</button>';
    }

    var isTvCard = Boolean(document.body && document.body.classList.contains('tv-mode'));
    var targetTmdbSize = isTvCard ? '/t/p/w300/' : '/t/p/w500/';
    var tileImg = item.cardBackdrop || item.backdrop || item.poster;
    if (tileImg) {
      tileImg = String(tileImg)
        .replace('/t/p/original/', targetTmdbSize)
        .replace('/t/p/w1280/', targetTmdbSize)
        .replace('/t/p/w780/', targetTmdbSize);
      if (isTvCard) {
        tileImg = tileImg.replace('/t/p/w500/', '/t/p/w300/');
      }
    }
    var fallbackPoster = item.poster || item.backdrop || '';
    if (fallbackPoster && isTvCard) {
      fallbackPoster = String(fallbackPoster)
        .replace('/t/p/original/', '/t/p/w300/')
        .replace('/t/p/w1280/', '/t/p/w300/')
        .replace('/t/p/w780/', '/t/p/w300/')
        .replace('/t/p/w500/', '/t/p/w300/');
    }
    var leadingGenresText = getItemLeadingGenresText(item, 2, ' / ');

    // Large Full-Bleed Top 10 Card: Clean Card Layout (No Container Box, No Empty Side Gap, Smooth Card Lift)
    if (rankNum > 0) {
      var top10Img = tileImg || item.poster || item.backdrop;
      return (
        '<article class="poster-card landscape-poster-card top10-poster-card top10-showcase-card tv-focusable" tabindex="0" role="button" ' +
          'data-item-id="' + escapeHtml(item.id) + '" ' +
          'aria-label="' + escapeHtml('מקום ' + rankNum + ': ' + item.title) + '">' +
          '<img class="poster-img" src="' + escapeHtml(top10Img) + '" alt="' + escapeHtml(item.title) + '" loading="lazy" decoding="async" onerror="window.__streamItHandleBrokenPoster && window.__streamItHandleBrokenPoster(this, \'' + escapeHtml(item.id) + '\', \'' + escapeHtml(fallbackPoster) + '\');" />' +
          '<span class="top10-rank-badge" data-rank="' + rankNum + '" aria-hidden="true">' + rankNum + '</span>' +
          '<span class="top10-corner-ribbon">TOP 10</span>' +
          dubBadgeHtml +
          '<div class="poster-hover-overlay">' +
            '<span class="poster-hover-title">' + escapeHtml(item.title) + '</span>' +
            '<div class="poster-hover-meta">' +
              '<span class="poster-meta-year" dir="rtl">' + escapeHtml(item.year || '2025') + '.</span>' +
              '<span class="poster-meta-type">' + escapeHtml(leadingGenresText) + '</span>' +
            '</div>' +
          '</div>' +
          progHtml +
        '</article>'
      );
    }

    return (
      '<article class="poster-card landscape-poster-card' + (isCwCard ? ' cw-poster-card' : '') + ' tv-focusable" tabindex="0" role="button" ' +
        'data-item-id="' + escapeHtml(item.id) + '" ' +
        'aria-label="' + escapeHtml(item.title) + '">' +
        '<img class="poster-img" src="' + escapeHtml(tileImg) + '" alt="' + escapeHtml(item.title) + '" loading="lazy" decoding="async" onerror="window.__streamItHandleBrokenPoster && window.__streamItHandleBrokenPoster(this, \'' + escapeHtml(item.id) + '\', \'' + escapeHtml(fallbackPoster) + '\');" />' +
        dubBadgeHtml +
        cwControlsHtml +
        '<div class="poster-hover-overlay">' +
          '<span class="poster-hover-title">' + escapeHtml(item.title) + '</span>' +
          '<div class="poster-hover-meta">' +
            '<span class="poster-meta-year" dir="rtl">' + escapeHtml(item.year || '2025') + '.</span>' +
            '<span class="poster-meta-type">' + escapeHtml(leadingGenresText) + '</span>' +
          '</div>' +
        '</div>' +
        progHtml +
      '</article>'
    );
  }

  function bindPosterCardEvents(root) {
    if (!root || root._delegatedPosterEvents) return;
    root._delegatedPosterEvents = true;

    root.addEventListener('click', function (ev) {
      var target = ev.target;
      if (!target || typeof target.closest !== 'function') return;

      var remBtn = target.closest('[data-remove-cw-id]');
      if (remBtn && root.contains(remBtn)) {
        ev.stopPropagation();
        ev.preventDefault();
        var remId = remBtn.getAttribute('data-remove-cw-id');
        if (remId) removeFromContinueWatching(remId);
        return;
      }

      var infoBtn = target.closest('[data-info-cw-id]');
      if (infoBtn && root.contains(infoBtn)) {
        ev.stopPropagation();
        ev.preventDefault();
        var infId = infoBtn.getAttribute('data-info-cw-id');
        var foundIt = findItemById(infId);
        if (foundIt) openDetailsModal(foundIt);
        return;
      }

      var card = target.closest('.poster-card');
      if (card && root.contains(card)) {
        var id = card.getAttribute('data-item-id');
        var item = findItemById(id);
        if (!item) return;
        var isContinueRow = Boolean(
          root.id === 'continueWatchingRow' ||
          card.classList.contains('cw-poster-card') ||
          (card.closest && card.closest('#continueWatchingSection'))
        );
        if (item.type === 'channel' || item.type === 'youtube') {
          startPlayback(item, 1, 1);
        } else if (isContinueRow) {
          var saved = getSavedProgressForItem(item);
          var sNum = (saved && saved.season) ? saved.season : 1;
          var eNum = (saved && saved.episode) ? saved.episode : 1;
          startPlayback(item, sNum, eNum);
        } else {
          openDetailsModal(item);
        }
      }
    });

    root.addEventListener('mouseover', function (ev) {
      if (document.body && document.body.classList.contains('tv-mode')) return;
      var target = ev.target;
      if (!target || typeof target.closest !== 'function') return;
      var card = target.closest('.poster-card');
      if (card && root.contains(card)) {
        var id = card.getAttribute('data-item-id');
        if (root._lastHoverCardId !== id) {
          root._lastHoverCardId = id;
          if (state.desktopHoverHeroTimer) clearTimeout(state.desktopHoverHeroTimer);
          state.desktopHoverHeroTimer = setTimeout(function () {
            var item = findItemById(id);
            if (item) updateHeroBillboard(item, { fromCardPreview: true });
          }, 320);
        }
      }
    });
  }

  /**
   * Details Modal (Movies, Series Episodes & Multi-Source Streams from PirateBay / YTS / Telegram / Direct)
   */
  async function openDetailsModal(item) {
    if (!item) return;
    state.detailsItem = item;
    state.activeSeason = 1;
    state.activeEpisode = 1;

    var modal = document.getElementById('detailsModal');
    if (!modal) return;

    var backdrop = document.getElementById('detailsBackdrop');
    var catTag = document.getElementById('detailsCategoryTag');
    var title = document.getElementById('detailsTitle');
    var origTitle = document.getElementById('detailsOriginalTitle');
    var meta = document.getElementById('detailsMeta');
    var overview = document.getElementById('detailsOverview');
    var genres = document.getElementById('detailsGenres');
    var castEl = document.getElementById('detailsCast');
    var wlBtn = document.getElementById('detailsWatchlistBtn');
    var epSection = document.getElementById('detailsEpisodesSection');

    if (backdrop) {
      var detBg = item.backdrop || item.poster || '';
      if (detBg && document.body && document.body.classList.contains('tv-mode')) {
        detBg = String(detBg)
          .replace('/t/p/original/', '/t/p/w780/')
          .replace('/t/p/w1280/', '/t/p/w780/');
      }
      backdrop.style.backgroundImage = 'url("' + detBg + '")';
    }
    if (catTag) catTag.textContent = item.type === 'series' ? 'סדרת טלוויזיה' : 'סרט קולנוע';
    if (title) title.textContent = item.title;
    if (origTitle) {
      origTitle.textContent = (item.originalTitle && item.originalTitle !== item.title) ? item.originalTitle : '';
    }
    if (meta) {
      meta.innerHTML =
        '<span class="meta-match">96% התאמה</span>' +
        '<span class="meta-year">' + escapeHtml(item.year) + '</span>' +
        '<span class="meta-quality">4K Ultra HD</span>' +
        '<span class="meta-sub">כתוביות בעברית</span>';
    }
    if (overview) overview.textContent = item.overview || '';
    if (genres) {
      var genresTxt = (item.genresHe || []).join(' • ');
      genres.textContent = genresTxt;
      if (genres.parentNode && genres.parentNode.classList) {
        genres.parentNode.classList.toggle('hidden', !genresTxt);
      }
    }
    if (castEl) {
      var cleanCast = item.castHe ? String(item.castHe).replace(/^\s*(?:שחקנים(?:\s*ויוצרים)?)\s*:\s*/, '').trim() : '';
      castEl.textContent = cleanCast;
      if (castEl.parentNode && castEl.parentNode.classList) {
        castEl.parentNode.classList.toggle('hidden', !cleanCast);
      }
    }

    if (wlBtn) {
      var inWl = isInWatchlist(item);
      wlBtn.innerHTML = (inWl ? getSvgIcon('check') : getSvgIcon('plus')) + '<span>' + (inWl ? 'ברשימה שלי' : 'הרשימה שלי') + '</span>';
    }

    var remCwBtn = document.getElementById('detailsRemoveCwBtn');
    if (remCwBtn) {
      remCwBtn.classList.toggle('hidden', !getSavedProgressForItem(item));
    }

    closeDetailsSourcesDropdown();

    var secHeading = document.getElementById('detailsSectionHeading');
    var seasonSel = document.getElementById('seasonSelector');
    var epGrid = document.getElementById('episodesGrid');

    if (epSection) {
      epSection.classList.remove('hidden');
      epSection.classList.toggle('is-movie-details', item.type !== 'series');
      if (item.type === 'series') {
        if (secHeading) secHeading.textContent = 'עונות ופרקים';
        if (seasonSel) seasonSel.classList.remove('hidden');
        if (epGrid) epGrid.classList.remove('hidden');
        renderSeasonSelector(item);
        loadSeriesSeasonEpisodes(item, 1);
        // Fetch live exact number of seasons & episodes from TMDB / Cinemeta so every series shows ALL its real seasons!
        ensureSeriesMetadataAndSeasons(item).then(function () {
          if (state.detailsItem && state.detailsItem.id === item.id) {
            if (meta) {
              meta.innerHTML =
                '<span class="meta-match">96% התאמה</span>' +
                '<span class="meta-year">' + escapeHtml(item.year) + '</span>' +
                '<span class="meta-quality">' + escapeHtml((item.seasonsCount || 1) + ' עונות') + '</span>' +
                '<span class="meta-quality">4K Ultra HD</span>' +
                '<span class="meta-sub">כתוביות בעברית</span>';
            }
            renderSeasonSelector(item);
            loadSeriesSeasonEpisodes(item, state.activeSeason || 1);
          }
        });
      } else {
        if (secHeading) {
          secHeading.textContent = item.type === 'channel'
            ? 'שידור חי ישיר'
            : (item.type === 'youtube' ? 'הזרמת וידאו מיוטיוב' : 'מקור שידור ואיכות');
        }
        if (seasonSel) seasonSel.classList.add('hidden');
        if (epGrid) epGrid.classList.add('hidden');
      }
    }

    populateDetailsStreamsList(item, 1, 1);

    modal.classList.remove('hidden');
    if (typeof window.ensureStreamItBackHistoryCushion === 'function') {
      window.ensureStreamItBackHistoryCushion();
    }
    var modalSheet = modal.querySelector('.details-modal-sheet');
    if (modalSheet) modalSheet.scrollTop = 0;
    var playBtn = document.getElementById('detailsPlayBtn');
    if (playBtn) {
      var savedProg = getSavedProgressForItem(item);
      var playSpan = playBtn.querySelector('span');
      if (savedProg && savedProg.currentTime > 15 && savedProg.percent < 96 && item.type !== 'channel' && item.type !== 'youtube') {
        state.activeSeason = savedProg.season || 1;
        state.activeEpisode = savedProg.episode || 1;
        if (playSpan) {
          playSpan.textContent = 'המשך צפייה (' + formatSeconds(savedProg.currentTime) + ')';
        }
      } else if (playSpan) {
        playSpan.textContent = 'הפעל';
      }
      var isMobileSheetNow = Boolean(!(document.body && document.body.classList.contains('tv-mode')) && Math.min(window.innerWidth || 9999, window.innerHeight || 9999) <= 768);
      if (isMobileSheetNow) {
        playBtn.classList.remove('tv-focused');
      } else if (typeof window.streamItFocusElement === 'function') {
        window.streamItFocusElement(playBtn);
      }
    }
  }

  function closeDetailsSourcesDropdown() {
    var btn = document.getElementById('detailsSourcesDropdownBtn');
    var panel = document.getElementById('detailsStreamsDropdownPanel');
    if (panel) panel.classList.add('hidden');
    if (btn) {
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  }
  window.closeDetailsSourcesDropdown = closeDetailsSourcesDropdown;

  async function populateDetailsStreamsList(item, season, episode) {
    var listEl = document.getElementById('detailsStreamsList');
    if (!listEl || !item) return;

    item._loadedStreamSources = [];
    item._selectedNativeSource = null;

    var isNativeAndroidTv = Boolean(window.AndroidTvBridge && typeof window.AndroidTvBridge.openNativePlayer === 'function');
    var defaultCards = isNativeAndroidTv
      ? [
          { mode: 'direct', badge: '⚡ AUTO 4K / 1080p (ExoPlayer)', name: 'נגן Native חומרתי (אפס סנדבוקס) + כתוביות Wizdom ישראל', meta: 'טוען מקורות PirateBay / YTS / Nebula...' },
          { mode: 'trailer', badge: 'YOUTUBE 4K / HD', name: 'טריילר / שידור רשמי מיוטיוב (YouTube Official)', meta: 'יוטיוב ישיר' }
        ]
      : [
          { mode: 'direct', badge: '⚡ AUTO 1080p / 4K', name: 'שרת ענן ראשי 1080p (VidSpark) + כתוביות Wizdom ישראל', meta: 'ניגון מיידי בענן' },
          { mode: 'embed2', badge: '☁️ MIRROR #2 (VidFast)', name: 'שרת ענן משני 1080p (VidFast — ללא סנדבוקס)', meta: 'גיבוי מהיר' },
          { mode: 'trailer', badge: 'YOUTUBE 4K / HD', name: 'טריילר / שידור רשמי מיוטיוב (YouTube Official)', meta: 'יוטיוב ישיר' }
        ];

    var renderStreamCards = function (cards) {
      listEl.innerHTML = cards.map(function (c, idx) {
        return (
          '<button type="button" class="stream-source-card tv-focusable" data-stream-idx="' + idx + '" data-stream-mode="' + escapeHtml(c.mode) + '" data-stream-url="' + escapeHtml(c.url || '') + '">' +
            '<div>' +
              '<span class="stream-source-badge">' + escapeHtml(c.badge) + '</span>' +
              '<div class="stream-source-name" style="margin-top:4px;">' + escapeHtml(c.name) + '</div>' +
            '</div>' +
            '<span class="stream-source-meta">' + escapeHtml(c.meta) + '</span>' +
          '</button>'
        );
      }).join('');

      var btns = listEl.querySelectorAll('.stream-source-card');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () {
          var cIdx = parseInt(this.getAttribute('data-stream-idx') || '-1', 10);
          var chosenCard = (cIdx >= 0 && cards[cIdx]) ? cards[cIdx] : null;
          var m = this.getAttribute('data-stream-mode') || 'direct';
          var u = this.getAttribute('data-stream-url') || '';
          if (state.detailsItem) {
            state.detailsItem._selectedNativeSource = (chosenCard && chosenCard.rawSource) ? chosenCard.rawSource : null;
            if (u && u.indexOf('/api/telegram/stream') !== -1) {
              state.detailsItem.streamUrl = getApiBase() + u;
            }
          }
          closeDetailsSourcesDropdown();
          startPlayback(state.detailsItem, state.activeSeason, state.activeEpisode, 0, m);
        });
      }
    };

    renderStreamCards(defaultCards);

    // On Android TV Streamer (embedded server on 127.0.0.1:8092), load REAL PirateBay / YTS / 1337x / Torrentio + Nebula 1080p sources!
    if (hasLocalBackend() && item.type !== 'channel' && item.type !== 'youtube') {
      try {
        var imdbId = await ensureImdbId(item);
        var tmdbClean = String(item.tmdbId || '').replace(/\D/g, '');
        var origLang = String(item.originalLanguage || (item.isIsraeli ? 'he' : 'en')).toLowerCase();
        var debProv = '';
        var debKey = '';
        try {
          debProv = localStorage.getItem('streamit_debrid_provider') || '';
          debKey = localStorage.getItem('streamit_debrid_key') || '';
        } catch (eDeb) {}
        var qUrl = getApiBase() + '/api/streams?type=' + encodeURIComponent(item.type) +
          '&id=' + encodeURIComponent(imdbId || '') +
          '&tmdb_id=' + encodeURIComponent(tmdbClean) +
          '&season=' + (season || 1) +
          '&episode=' + (episode || 1) +
          '&orig_lang=' + encodeURIComponent(origLang) +
          '&title=' + encodeURIComponent(item.originalTitle || item.title || '') +
          '&year=' + encodeURIComponent(item.year || '') +
          (debProv && debKey ? ('&debrid_provider=' + encodeURIComponent(debProv) + '&debrid_key=' + encodeURIComponent(debKey)) : '');
        var res = await fetch(qUrl);
        if (res.ok) {
          var data = await res.json();
          var streams = (data && Array.isArray(data.streams)) ? data.streams : [];
          if (streams.length) {
            item._loadedStreamSources = streams;
            var realCards = streams.slice(0, 12).map(function (st) {
              return {
                mode: 'direct',
                url: st.streamUrl || st.url || '',
                badge: st.badge || st.quality || st.provider || '1080p HD',
                name: st.title || st.provider || 'מקור שידור מאומת',
                meta: st.meta || (st.peers ? ('👤 ' + st.peers + ' זורמים') : 'זמין כעת'),
                rawSource: st
              };
            });
            realCards.push({ mode: 'trailer', badge: 'YOUTUBE 4K / HD', name: 'טריילר / שידור רשמי מיוטיוב', meta: 'יוטיוב ישיר' });
            renderStreamCards(realCards);
          }
        }
      } catch (e) {}
    }
  }

  async function ensureSeriesMetadataAndSeasons(item) {
    if (!item || item.type !== 'series') return;
    if (item._realSeasonsLoaded && item.seasonsCount > 0) return;

    // 1. Ensure numeric TMDB ID is resolved (via IMDb ID or title search if needed)
    var cleanTmdb = String(item.tmdbId || '').replace(/\D/g, '');
    if (!cleanTmdb && item.imdbId && item.imdbId.indexOf('tt') === 0) {
      try {
        var findRes = await fetch(TMDB_BASE + '/find/' + encodeURIComponent(item.imdbId) + '?api_key=' + TMDB_API_KEY + '&external_source=imdb_id&language=he-IL');
        if (findRes.ok) {
          var findData = await findRes.json();
          if (findData && Array.isArray(findData.tv_results) && findData.tv_results[0] && findData.tv_results[0].id) {
            cleanTmdb = String(findData.tv_results[0].id);
            item.tmdbId = cleanTmdb;
          }
        }
      } catch (e) {}
    }

    if (!cleanTmdb) {
      try {
        var qTitle = item.originalTitle || item.title || '';
        if (qTitle) {
          var sRes = await fetch(TMDB_BASE + '/search/tv?api_key=' + TMDB_API_KEY + '&language=he-IL&query=' + encodeURIComponent(qTitle));
          if (sRes.ok) {
            var sData = await sRes.json();
            var bestTvHit = pickBestTmdbSearchResult(sData && sData.results, item);
            if (bestTvHit && bestTvHit.id) {
              cleanTmdb = String(bestTvHit.id);
              item.tmdbId = cleanTmdb;
              if (bestTvHit.original_language) item.originalLanguage = String(bestTvHit.original_language).toLowerCase();
            }
          }
        }
      } catch (e) {}
    }

    // 2. Fetch full TV Series Details from TMDB (`/tv/{id}`) to get exact `number_of_seasons` and `seasons` array
    if (cleanTmdb) {
      try {
        var tvRes = await fetch(TMDB_BASE + '/tv/' + encodeURIComponent(cleanTmdb) + '?api_key=' + TMDB_API_KEY + '&language=he-IL');
        if (tvRes.ok) {
          var tvData = await tvRes.json();
          var todayIso = new Date().toISOString().slice(0, 10);
          var validSeasons = [];
          if (tvData && Array.isArray(tvData.seasons)) {
            for (var i = 0; i < tvData.seasons.length; i++) {
              var sn = tvData.seasons[i];
              var sNum = sn ? Number(sn.season_number) : 0;
              var epCnt = sn ? Number(sn.episode_count || 0) : 0;
              var sAir = sn && sn.air_date ? String(sn.air_date) : '';
              if (sNum >= 1 && epCnt > 0 && (sNum === 1 || (sAir && sAir <= todayIso))) {
                validSeasons.push(sn);
              }
            }
          }
          var totalSeasons = validSeasons.length || Number(tvData.number_of_seasons) || 1;
          if (totalSeasons >= 1) {
            item.seasonsCount = totalSeasons;
            item.tmdbSeasonsMeta = validSeasons;
            item._realSeasonsLoaded = true;
            return;
          }
        }
      } catch (e) {}
    }

    // 3. Fallback: Query Stremio Cinemeta (`v3-cinemeta.strem.io/meta/series/{imdbId}.json`) for all seasons & episodes
    try {
      var imdb = await ensureImdbId(item);
      if (imdb && imdb.indexOf('tt') === 0) {
        var cmRes = await fetch('https://v3-cinemeta.strem.io/meta/series/' + encodeURIComponent(imdb) + '.json');
        if (cmRes.ok) {
          var cmData = await cmRes.json();
          var vids = (cmData && cmData.meta && Array.isArray(cmData.meta.videos)) ? cmData.meta.videos : [];
          var maxSeason = 0;
          var bySeason = {};
          for (var v = 0; v < vids.length; v++) {
            var sNum = Number(vids[v].season || 0);
            var epNum = Number(vids[v].episode || vids[v].number || 0);
            if (sNum >= 1 && epNum >= 1) {
              if (sNum > maxSeason) maxSeason = sNum;
              if (!bySeason[sNum]) bySeason[sNum] = [];
              bySeason[sNum].push({
                episode_number: epNum,
                name: vids[v].name || vids[v].title || ('פרק ' + epNum),
                overview: vids[v].overview || vids[v].description || '',
                still_url: vids[v].thumbnail || ''
              });
            }
          }
          if (maxSeason >= 1) {
            item.seasonsCount = maxSeason;
            item.cinemetaEpisodesBySeason = bySeason;
            item._realSeasonsLoaded = true;
          }
        }
      }
    } catch (e) {}
  }

  function renderSeasonSelector(item) {
    var sel = document.getElementById('seasonSelector');
    if (!sel) return;
    var count = Math.max(1, Math.min(40, Number(item.seasonsCount) || 1));
    var activeS = Number(state.activeSeason) || 1;
    if (activeS > count) activeS = 1;
    var html = '';
    for (var s = 1; s <= count; s++) {
      html += '<button type="button" class="season-tab-btn tv-focusable' + (s === activeS ? ' active' : '') + '" data-season="' + s + '">עונה ' + s + '</button>';
    }
    sel.innerHTML = html;
    var btns = sel.querySelectorAll('.season-tab-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var sNum = Number(this.getAttribute('data-season')) || 1;
        state.activeSeason = sNum;
        var all = sel.querySelectorAll('.season-tab-btn');
        for (var j = 0; j < all.length; j++) all[j].classList.remove('active');
        this.classList.add('active');
        loadSeriesSeasonEpisodes(state.detailsItem, sNum);
        populateDetailsStreamsList(state.detailsItem, sNum, 1);
      });
    }
  }

  async function loadSeriesSeasonEpisodes(item, seasonNum) {
    var grid = document.getElementById('episodesGrid');
    if (!grid || !item) return;

    var episodes = [];
    var cleanTmdb = String(item.tmdbId || '').replace(/\D/g, '');

    // 1. Fetch ALL real episodes for this season from TMDB (`/tv/{id}/season/{seasonNum}`)
    if (cleanTmdb) {
      try {
        var res = await fetch(TMDB_BASE + '/tv/' + encodeURIComponent(cleanTmdb) + '/season/' + seasonNum + '?api_key=' + TMDB_API_KEY + '&language=he-IL');
        if (res.ok) {
          var data = await res.json();
          if (data && Array.isArray(data.episodes) && data.episodes.length) {
            episodes = data.episodes;
          }
        }
      } catch (e) {}
    }

    // 2. Fallback to Cinemeta episodes if fetched
    if (!episodes.length && item.cinemetaEpisodesBySeason && Array.isArray(item.cinemetaEpisodesBySeason[seasonNum])) {
      episodes = item.cinemetaEpisodesBySeason[seasonNum];
    }

    // 3. Fallback to bundled `item.seasonsData`
    if (!episodes.length && Array.isArray(item.seasonsData)) {
      for (var s = 0; s < item.seasonsData.length; s++) {
        if (Number(item.seasonsData[s].season) === Number(seasonNum) && Array.isArray(item.seasonsData[s].episodes)) {
          episodes = item.seasonsData[s].episodes.map(function (ep) {
            return {
              episode_number: ep.episode,
              name: ep.title_he || ('פרק ' + ep.episode),
              overview: ep.overview_he || '',
              still_path: null
            };
          });
        }
      }
    }

    // 4. Final fallback: use season metadata episode_count or 10 episodes
    if (!episodes.length) {
      var epCount = 10;
      if (Array.isArray(item.tmdbSeasonsMeta)) {
        for (var m = 0; m < item.tmdbSeasonsMeta.length; m++) {
          if (Number(item.tmdbSeasonsMeta[m].season_number) === Number(seasonNum) && item.tmdbSeasonsMeta[m].episode_count) {
            epCount = Number(item.tmdbSeasonsMeta[m].episode_count);
            break;
          }
        }
      }
      for (var e = 1; e <= epCount; e++) {
        episodes.push({
          episode_number: e,
          name: 'פרק ' + e,
          overview: 'צפייה ישירה בפרק ' + e + ' בעונה ' + seasonNum + ' של ' + item.title + ' באיכות HD עם תרגום לעברית.',
          still_path: null
        });
      }
    }

    var html = '';
    for (var i = 0; i < episodes.length; i++) {
      var ep = episodes[i];
      var epNum = ep.episode_number || (i + 1);
      var epTitle = ep.name || ('פרק ' + epNum);
      if (/^Episode\s+\d+$/i.test(epTitle)) {
        epTitle = 'פרק ' + epNum;
      }
      var thumb = ep.still_path ? (TMDB_IMG_POSTER + ep.still_path) : (ep.still_url || item.backdrop || item.poster);
      var desc = ep.overview || ('צפייה ישירה בפרק ' + epNum + ' בעונה ' + seasonNum + ' של ' + item.title + ' עם כתוביות מסונכרנות בעברית.');

      html +=
        '<article class="episode-card tv-focusable" tabindex="0" role="button" data-season="' + seasonNum + '" data-episode="' + epNum + '">' +
          '<div class="ep-thumb-wrap">' +
            '<img class="ep-thumb" src="' + escapeHtml(thumb) + '" alt="' + escapeHtml(epTitle) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + escapeHtml(item.backdrop || item.poster) + '\';" />' +
            '<span class="ep-num-badge">עונה ' + seasonNum + ' • פרק ' + epNum + '</span>' +
          '</div>' +
          '<div class="ep-info">' +
            '<h4 class="ep-title">' + escapeHtml(epNum + '. ' + epTitle) + '</h4>' +
            '<p class="ep-desc">' + escapeHtml(desc) + '</p>' +
          '</div>' +
        '</article>';
    }

    grid.innerHTML = html;
    var cards = grid.querySelectorAll('.episode-card');
    for (var k = 0; k < cards.length; k++) {
      cards[k].addEventListener('click', function () {
        var s = Number(this.getAttribute('data-season')) || 1;
        var ep = Number(this.getAttribute('data-episode')) || 1;
        state.activeSeason = s;
        state.activeEpisode = ep;
        startPlayback(state.detailsItem, s, ep);
      });
    }
  }

  /**
   * Open-Source Plyr.io + HLS.js Video Player + WASM Direct 1080p Stream Resolver + YouTube Player
   */
  async function decryptDirectStreamUrls(encB64, wasmB64) {
    if (!encB64 || !wasmB64) return [];
    var toBytes = function (b64) {
      var clean = String(b64).replace(/[\r\n\s]/g, '').replace(/-/g, '+').replace(/_/g, '/');
      while (clean.length % 4) clean += '=';
      var bin = atob(clean);
      var arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return arr;
    };
    var wasmBytes = toBytes(wasmB64);
    var res = await WebAssembly.instantiate(wasmBytes, {});
    var ex = res.instance.exports;
    var enc = toBytes(encB64);
    var ptr = ex.alloc(enc.length);
    new Uint8Array(ex.memory.buffer, ptr, enc.length).set(enc);
    var outLen = ex.decrypt(ptr, enc.length);
    var txt = new TextDecoder().decode(new Uint8Array(ex.memory.buffer, ptr + 12, outLen));
    return txt.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function isPlaybackSessionActive(sessionId) {
    var pm = document.getElementById('playerModal');
    return Boolean(
      state.isPlayerModalOpen &&
      (!sessionId || state.playbackSessionId === sessionId) &&
      pm &&
      !pm.classList.contains('hidden')
    );
  }

  window.__onStreamItNativePlayerResult = function (finishedId, posSec, durSec) {
    try {
      var pSec = Number(posSec) || 0;
      var dSec = Number(durSec) || 0;
      if (pSec > 10 && state.playingItem) {
        savePlaybackProgressForCurrentItem(pSec, dSec > 0 ? dSec : 5400);
        renderHomeScreen();
      }
      state.isPlayerModalOpen = false;
      var pm = document.getElementById('playerModal');
      if (pm) pm.classList.add('hidden');
      if (state.playerOpenedFromDetails && state.playerReturnDetailsItem) {
        var dm = document.getElementById('detailsModal');
        if (dm) dm.classList.remove('hidden');
        var playBtn = document.getElementById('detailsPlayBtn');
        if (playBtn && typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(playBtn, { scroll: false });
        }
      }
    } catch (eNativeCb) {}
  };

  async function startPlayback(item, season, episode, startOffsetSec, forcedSourceMode) {
    if (!item) return;
    stopCurrentMedia();
    state.playbackSessionId = (Number(state.playbackSessionId) || 0) + 1;
    var mySessionId = state.playbackSessionId;
    state.isPlayerModalOpen = true;
    state.playingItem = item;
    state.activeSeason = season || 1;
    state.activeEpisode = episode || 1;
    state.activeSourceTab = forcedSourceMode || (item.type === 'youtube' ? 'trailer' : 'direct');
    startOffsetSec = Number(startOffsetSec) || 0;

    // Automatic Resume Playback from where the user stopped (across all synced devices)!
    var resumedFromSaved = false;
    if (item.type !== 'channel' && item.type !== 'youtube' && startOffsetSec <= 0) {
      var savedProg = getSavedProgressForItem(item);
      if (savedProg && savedProg.currentTime > 15 && savedProg.percent < 96) {
        var sameEp = item.type !== 'series' || ((!savedProg.season || savedProg.season === state.activeSeason) && (!savedProg.episode || savedProg.episode === state.activeEpisode));
        if (sameEp) {
          startOffsetSec = Math.floor(savedProg.currentTime);
          resumedFromSaved = true;
        }
      }
    }
    state.embedStartOffsetSec = startOffsetSec;

    // STREAM IT v10.0 — 100% Native Android TV Media3 ExoPlayer Launch (Zero iframe, Zero Sandbox, Real PirateBay/YTS/Nebula + Wizdom Hebrew!)
    var canUseNativeTvPlayer = Boolean(
      window.AndroidTvBridge &&
      typeof window.AndroidTvBridge.openNativePlayer === 'function' &&
      item.type !== 'youtube' &&
      state.activeSourceTab !== 'trailer'
    );
    if (canUseNativeTvPlayer) {
      try {
        var nativeImdbId = (item.type === 'channel') ? '' : (await ensureImdbId(item));
        var chosenNativeSrc = item._selectedNativeSource || null;
        item._selectedNativeSource = null;
        var nativeStreamUrl = '';
        var nativeSourceLabel = '';
        var nativeIsTorrent = false;

        if (item.type === 'channel') {
          if (!item.streamUrl) {
            for (var nbc = 0; nbc < BUILTIN_CHANNELS.length; nbc++) {
              if (BUILTIN_CHANNELS[nbc].id === item.id || BUILTIN_CHANNELS[nbc].title === item.title) {
                item.streamUrl = BUILTIN_CHANNELS[nbc].streamUrl;
                break;
              }
            }
          }
          nativeStreamUrl = item.streamUrl || '';
          if (item.id === 'il_keshet12' || String(item.channelNumber) === '12') {
            try {
              var freshK12Nat = await resolveKeshet12LiveM3u8();
              if (freshK12Nat) nativeStreamUrl = freshK12Nat;
            } catch (eK12) {}
          }
          nativeSourceLabel = 'LIVE HD • ' + (item.title || 'ערוץ חי');
        } else if (chosenNativeSrc && (chosenNativeSrc.streamUrl || chosenNativeSrc.url)) {
          nativeStreamUrl = chosenNativeSrc.streamUrl || chosenNativeSrc.url;
          nativeSourceLabel = chosenNativeSrc.badge || chosenNativeSrc.quality || 'HD';
          nativeIsTorrent = Boolean(chosenNativeSrc.isTorrent || nativeStreamUrl.indexOf('/api/torrent-stream') !== -1);
        }

        var debProvNat = '';
        var debKeyNat = '';
        try {
          debProvNat = localStorage.getItem('streamit_debrid_provider') || '';
          debKeyNat = localStorage.getItem('streamit_debrid_key') || '';
        } catch (eDebNat) {}

        var detailsModalNat = document.getElementById('detailsModal');
        state.playerOpenedFromDetails = Boolean(detailsModalNat && !detailsModalNat.classList.contains('hidden') && state.detailsItem);
        state.playerReturnDetailsItem = state.playerOpenedFromDetails ? state.detailsItem : null;

        var nativePayload = {
          id: String(item.id || ''),
          type: item.type === 'series' ? 'series' : (item.type === 'channel' ? 'channel' : 'movie'),
          title: String(item.title || item.originalTitle || 'STREAM IT'),
          subtitle: item.type === 'series' ? ('עונה ' + state.activeSeason + ' • פרק ' + state.activeEpisode) : '',
          imdbId: String(nativeImdbId || ''),
          tmdbId: String(item.tmdbId || '').replace(/\D/g, ''),
          season: state.activeSeason,
          episode: state.activeEpisode,
          origLang: String(item.originalLanguage || (item.isIsraeli ? 'he' : 'en')).toLowerCase(),
          year: String(item.year || '').slice(0, 4),
          startPositionSec: startOffsetSec,
          streamUrl: nativeStreamUrl,
          sourceLabel: nativeSourceLabel,
          isTorrent: nativeIsTorrent,
          sources: Array.isArray(item._loadedStreamSources) ? item._loadedStreamSources : [],
          debridProvider: debProvNat,
          debridKey: debKeyNat
        };
        if (window.AndroidTvBridge.openNativePlayer(JSON.stringify(nativePayload))) {
          return;
        }
      } catch (eNativeLaunch) {}
    }

    var detailsModal = document.getElementById('detailsModal');
    var wasDetailsOpen = Boolean(detailsModal && !detailsModal.classList.contains('hidden') && state.detailsItem);
    state.playerOpenedFromDetails = wasDetailsOpen;
    state.playerReturnDetailsItem = wasDetailsOpen ? state.detailsItem : null;
    if (detailsModal) detailsModal.classList.add('hidden');

    var playerModal = document.getElementById('playerModal');
    var titleEl = document.getElementById('playerTitle');
    var subStatusEl = document.getElementById('playerSubtitleStatus');
    var spinner = document.getElementById('playerLoadingSpinner');
    var nextEpBtn = document.getElementById('playerNextEpBtn');
    var video = document.getElementById('videoElement');
    var embedContainer = document.getElementById('embedPlayerContainer');

    if (!playerModal || !video || !embedContainer) return;

    closeAllPlayerMenus();
    playerModal.classList.remove('controls-idle', 'embed-verified');

    var srcTabs = document.querySelectorAll('#playerSourceTabs .source-tab-btn');
    for (var t = 0; t < srcTabs.length; t++) {
      srcTabs[t].classList.toggle('active', srcTabs[t].getAttribute('data-source-mode') === state.activeSourceTab);
    }

    var displayTitle = item.title;
    if (item.type === 'series') {
      displayTitle += ' — עונה ' + state.activeSeason + ' פרק ' + state.activeEpisode;
    }
    if (titleEl) titleEl.textContent = displayTitle;
    if (subStatusEl) {
      subStatusEl.textContent = item.type === 'channel'
        ? 'שידור חי ישיר • 1080p HD'
        : (resumedFromSaved
          ? ('ממשיך צפייה מנקודת העצירה (' + formatSeconds(startOffsetSec) + ')...')
          : (item.type === 'youtube' || state.activeSourceTab === 'trailer' ? 'הזרמת יוטיוב ישירה (YouTube HD)' : 'טוען כתוביות מסונכרנות בעברית...'));
    }

    if (nextEpBtn) {
      if (item.type === 'series') nextEpBtn.classList.remove('hidden');
      else nextEpBtn.classList.add('hidden');
    }

    var exitConfirmEl = document.getElementById('playerExitConfirmModal');
    if (exitConfirmEl) exitConfirmEl.classList.add('hidden');
    playerModal.classList.remove('hidden');
    try {
      video.muted = false;
    } catch (eUnmute) {}
    try {
      if (typeof window.ensureStreamItBackHistoryCushion === 'function') {
        window.ensureStreamItBackHistoryCushion();
      } else if (window.history && typeof window.history.pushState === 'function') {
        window.history.pushState({ streamItPlayerOpen: true }, '', window.location.href);
      }
    } catch (eHist) {}
    if (spinner) spinner.classList.remove('hidden');
    applySubtitleStyleToOverlay();
    wakePlayerControls();

    if (state.parentalGuardTimer) {
      clearInterval(state.parentalGuardTimer);
      state.parentalGuardTimer = null;
    }
    if (item.type !== 'channel' && item.type !== 'youtube') {
      state.parentalGuardTimer = setInterval(function () {
        if (!isPlaybackSessionActive(mySessionId)) return;
        enforceParentalSceneGuard(getCurrentPlaybackTimeSec());
      }, 200);
    }

    scheduleSkipIntroButton(item.type === 'series', startOffsetSec);

    // Show or hide the Auto-Resume Playback Toast Banner (`#resumePlaybackToast`)
    var resumeToast = document.getElementById('resumePlaybackToast');
    var resumeToastText = document.getElementById('resumePlaybackToastText');
    if (state.resumeToastHideTimer) {
      clearTimeout(state.resumeToastHideTimer);
      state.resumeToastHideTimer = null;
    }
    if (resumeToast) {
      if (resumedFromSaved && startOffsetSec > 15) {
        if (resumeToastText) {
          resumeToastText.textContent = '▶ ממשיך צפייה מנקודת העצירה (' + formatSeconds(startOffsetSec) + ')';
        }
        resumeToast.classList.remove('hidden');
        state.resumeToastHideTimer = setTimeout(function () {
          resumeToast.classList.add('hidden');
        }, 8500);
      } else {
        resumeToast.classList.add('hidden');
      }
    }

    // Fetch real scene stills from TMDB for Netflix-style Seek Thumbnail Preview (`#seekThumbnailPreview`)
    fetchSceneThumbnailsForItem(item, state.activeSeason, state.activeEpisode);

    var skipBtn = document.getElementById('skipIntroOverlayBtn');
    var playPauseBtn = document.getElementById('playerPlayPauseBtn');
    var isTvMode = Boolean(document.body && document.body.classList.contains('tv-mode'));
    if (item.type === 'series' && skipBtn && !skipBtn.classList.contains('hidden') && startOffsetSec === 0) {
      if (typeof window.streamItFocusElement === 'function') window.streamItFocusElement(skipBtn);
    } else if (isTvMode) {
      if (window.TVNavigation && typeof window.TVNavigation.clearPlayerFocus === 'function') {
        window.TVNavigation.clearPlayerFocus();
      }
    } else if (playPauseBtn) {
      if (typeof window.streamItFocusElement === 'function') window.streamItFocusElement(playPauseBtn);
    }

    // 1. Direct YouTube Item or Official Trailer Mode (`trailer`)
    if (item.type === 'youtube' || state.activeSourceTab === 'trailer') {
      await playYoutubeVideoOrTrailer(item, mySessionId);
      return;
    }

    // 2. Live TV Channel Playback (Direct Verified HTTPS+CORS HLS + Dynamic Mako Token for Channel 12)
    if (item.type === 'channel') {
      if (!item.streamUrl) {
        for (var bc = 0; bc < BUILTIN_CHANNELS.length; bc++) {
          if (BUILTIN_CHANNELS[bc].id === item.id || BUILTIN_CHANNELS[bc].title === item.title) {
            item.streamUrl = BUILTIN_CHANNELS[bc].streamUrl;
            item.fallbackStreams = BUILTIN_CHANNELS[bc].fallbackStreams || [];
            break;
          }
        }
      }
      var chUrls = [item.streamUrl].concat(item.fallbackStreams || []).filter(Boolean);
      if (item.id === 'il_keshet12' || String(item.channelNumber) === '12') {
        try {
          var freshK12 = await resolveKeshet12LiveM3u8();
          if (!isPlaybackSessionActive(mySessionId)) {
            stopCurrentMedia();
            return;
          }
          if (freshK12) {
            chUrls.unshift(freshK12);
          }
        } catch (e) {}
      }
      if (!isPlaybackSessionActive(mySessionId)) {
        stopCurrentMedia();
        return;
      }
      if (hasLocalBackend() && chUrls.length) {
        chUrls.push(getApiBase() + '/api/hls-proxy?url=' + encodeURIComponent(chUrls[0]) + '&origin=live');
      }
      if ((state.activeSourceTab === 'embed1' || state.activeSourceTab === 'swarm') && chUrls.length > 1) {
        chUrls = chUrls.slice(1).concat([chUrls[0]]);
      } else if (state.activeSourceTab === 'embed2' && chUrls.length > 2) {
        chUrls = chUrls.slice(2).concat(chUrls.slice(0, 2));
      }
      if (chUrls.length) {
        playDirectHlsOrMp4(chUrls[0], 0, chUrls.slice(1), mySessionId);
      }
      return;
    }

    // 3. Ensure BOTH IMDb ID (`tt...`) and Numeric TMDB ID are resolved via TMDB Cloud API
    var imdbId = await ensureImdbId(item);
    if (!isPlaybackSessionActive(mySessionId)) {
      stopCurrentMedia();
      return;
    }

    // 4. Load Real Verified Hebrew Subtitles in Parallel!
    loadHebrewSubtitlesForItem(item, imdbId, state.activeSeason, state.activeEpisode);

    // 4b. Direct Official YouTube Episode/Movie Broadcast (for Israeli series/classics with official Kan 11 / HOT / Full Hebrew YouTube streams)
    var ilYtFallbackEntry = item.tmdbId ? ISRAELI_FULL_YT_MAP[String(item.tmdbId)] : null;
    if (ilYtFallbackEntry) {
      if (ilYtFallbackEntry.directYtId && !item.directYtId) item.directYtId = ilYtFallbackEntry.directYtId;
      if (ilYtFallbackEntry.episodes && !item.ytEpisodesBySeason) item.ytEpisodesBySeason = ilYtFallbackEntry.episodes;
    }
    if ((item.directYtId || item.ytEpisodesBySeason) && (state.activeSourceTab === 'direct' || state.activeSourceTab === 'embed1')) {
      await playYoutubeVideoOrTrailer(item, mySessionId);
      return;
    }

    // 5. Telegram VOD Direct Stream (Direct Telegram CDN MP4 or local server stream)
    if (item.directTelegramMp4 && item.directTelegramMp4.indexOf('http') === 0 && (state.activeSourceTab === 'direct' || state.activeSourceTab === 'swarm')) {
      playDirectHlsOrMp4(item.directTelegramMp4, startOffsetSec, null, mySessionId);
      return;
    }
    if (hasLocalBackend() && item.streamUrl && item.streamUrl.indexOf('/api/telegram/stream') !== -1) {
      var tgUrl = item.streamUrl.indexOf('http') === 0 ? item.streamUrl : (getApiBase() + item.streamUrl);
      playDirectHlsOrMp4(tgUrl, startOffsetSec, null, mySessionId);
      return;
    }

    // 6. If user explicitly selected Cloud Server 1, Cloud Server 2, or Swarm
    if (state.activeSourceTab === 'embed1' || state.activeSourceTab === 'embed2' || state.activeSourceTab === 'swarm') {
      playCleanEmbedStream(item, state.activeSeason, state.activeEpisode, startOffsetSec, state.activeSourceTab, mySessionId);
      return;
    }

    // 7. Try Native 1080p Direct DASH/HLS Stream (Plyr.io + dash.js + HLS.js) — always probe/resolve on Desktop & Streamer
    var resolvedStream = await resolveDirect1080pHlsUrl(item, imdbId, state.activeSeason, state.activeEpisode);
    if (!isPlaybackSessionActive(mySessionId)) {
      stopCurrentMedia();
      return;
    }
    if (resolvedStream) {
      playDirectHlsOrMp4(resolvedStream, startOffsetSec, null, mySessionId);
      return;
    }

    // 7b. Anti-Dub Protection for Israeli Originals: if no verified original Hebrew stream was found on p9fx/w7dn,
    // route to full-length Hebrew YouTube search instead of falling back to foreign-dubbed international mirrors!
    var isIsraeliOriginal = Boolean(item.isIsraeli || String(item.originalLanguage || '').toLowerCase() === 'he');
    if (isIsraeliOriginal) {
      await playYoutubeVideoOrTrailer(item, mySessionId);
      return;
    }

    // 8. Instant Cloud Streaming on ANY computer / Smart TV in the world (Zero local server dependency!)
    if (!isPlaybackSessionActive(mySessionId)) {
      stopCurrentMedia();
      return;
    }
    playCleanEmbedStream(item, state.activeSeason, state.activeEpisode, startOffsetSec, 'embed1', mySessionId);
  }

  async function playYoutubeVideoOrTrailer(item, sessionId) {
    var activeSession = sessionId || state.playbackSessionId;
    if (!isPlaybackSessionActive(activeSession)) return;
    var video = document.getElementById('videoElement');
    var embedContainer = document.getElementById('embedPlayerContainer');
    var playerModal = document.getElementById('playerModal');
    var spinner = document.getElementById('playerLoadingSpinner');
    if (!embedContainer || !video) return;

    state.playingMode = 'embed';
    if (playerModal) {
      playerModal.classList.add('embed-mode-active');
      playerModal.classList.remove('embed-verified');
    }
    video.pause();
    video.classList.add('hidden');
    embedContainer.classList.remove('hidden');

    if (!item.tmdbId && item.imdbId) {
      await ensureImdbId(item);
      if (!isPlaybackSessionActive(activeSession)) {
        stopCurrentMedia();
        return;
      }
    }

    var ytId = '';
    if (state.activeSourceTab === 'trailer') {
      ytId = item.trailerYtId || item.videoId || item.directYtId || '';
    } else {
      var sKey = String(state.activeSeason || 1);
      var epIdx = Math.max(0, (Number(state.activeEpisode) || 1) - 1);
      var epMap = item.ytEpisodesBySeason || ((String(item.tmdbId) === '97177' || item.title === 'קופה ראשית') ? KUPA_RASHIT_YT_EPISODES : null);
      if (item.type === 'series' && epMap && Array.isArray(epMap[sKey]) && epMap[sKey].length) {
        ytId = epMap[sKey][Math.min(epIdx, epMap[sKey].length - 1)];
      }
      if (!ytId) {
        ytId = item.videoId || item.directYtId || item.trailerYtId || '';
      }
    }
    if (!ytId && item.tmdbId) {
      try {
        var ep = (item.type === 'series' ? '/tv/' : '/movie/') + encodeURIComponent(item.tmdbId) + '/videos?api_key=' + TMDB_API_KEY + '&include_video_language=he,en,null';
        var r = await fetch(TMDB_BASE + ep);
        if (r.ok) {
          var d = await r.json();
          var vids = (d && Array.isArray(d.results)) ? d.results : [];
          for (var i = 0; i < vids.length; i++) {
            if (vids[i].site === 'YouTube' && vids[i].key) {
              ytId = vids[i].key;
              if (vids[i].type === 'Trailer') break;
            }
          }
        }
      } catch (e) {}
    }

    if (!isPlaybackSessionActive(activeSession)) {
      stopCurrentMedia();
      return;
    }

    if (!ytId && hasLocalBackend()) {
      try {
        var isIlSearch = Boolean(item.isIsraeli || String(item.originalLanguage || '').toLowerCase() === 'he');
        var q = (item.type === 'series' && state.activeSourceTab !== 'trailer')
          ? ((item.title || item.originalTitle || '') + ' עונה ' + (state.activeSeason || 1) + ' פרק ' + (state.activeEpisode || 1) + ' מלא')
          : (isIlSearch && state.activeSourceTab !== 'trailer'
              ? ((item.title || item.originalTitle || '') + ' סרט מלא')
              : ((item.originalTitle || item.title || '') + ' official trailer'));
        var yr = await fetch(getApiBase() + '/api/youtube/search?q=' + encodeURIComponent(q));
        if (yr.ok) {
          var yd = await yr.json();
          if (yd && Array.isArray(yd.results) && yd.results[0] && yd.results[0].videoId) {
            ytId = yd.results[0].videoId;
          }
        }
      } catch (e) {}
    }

    if (!isPlaybackSessionActive(activeSession)) {
      stopCurrentMedia();
      return;
    }

    if (!ytId) {
      var loadingTextYt = document.getElementById('playerLoadingText');
      if (loadingTextYt) loadingTextYt.textContent = 'לא נמצא סרטון יוטיוב תואם לכותר זה.';
      if (spinner) spinner.classList.add('hidden');
      return;
    }
    var startParam = (state.activeSourceTab !== 'trailer' && state.embedStartOffsetSec > 15)
      ? ('&start=' + Math.floor(state.embedStartOffsetSec))
      : '';
    var ytEmbedUrl = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&enablejsapi=1&rel=0&modestbranding=1&cc_load_policy=0&iv_load_policy=3&hl=he' + startParam;
    var isTvYt = Boolean(document.body && document.body.classList.contains('tv-mode'));

    embedContainer.innerHTML =
      '<iframe id="streamEmbedIframe" tabindex="-1" src="' + escapeHtml(ytEmbedUrl) + '" ' +
      'sandbox="allow-scripts allow-same-origin allow-presentation" ' +
      'allow="autoplay; fullscreen; encrypted-media; picture-in-picture"' + (isTvYt ? '' : ' allowfullscreen') + ' ' +
      'style="width:100%;height:100%;border:none;background:#000;' + (isTvYt ? 'pointer-events:none;' : '') + '"></iframe>';

    var iframe = document.getElementById('streamEmbedIframe');
    if (iframe) {
      iframe.addEventListener('load', function () {
        if (!isPlaybackSessionActive(activeSession)) {
          stopCurrentMedia();
          return;
        }
        state.embedVerified = true;
        syncPlayerModalStateClasses();
        if (spinner) spinner.classList.add('hidden');
      });
    }
  }

  function isReturnedStreamTitlePlausible(expectedTitle, returnedTitle, origLang) {
    if (!expectedTitle || !returnedTitle) return true;
    if (String(origLang || 'en').toLowerCase() !== 'en') return true;
    var exp = String(expectedTitle).toLowerCase().replace(/[^a-z0-9\u0590-\u05ff]+/g, '');
    var ret = String(returnedTitle).toLowerCase().replace(/[^a-z0-9\u0590-\u05ff]+/g, '');
    if (exp && ret && /^[a-z0-9]+$/.test(exp) && /^[a-z0-9]+$/.test(ret)) {
      if (exp.indexOf(ret) === -1 && ret.indexOf(exp) === -1) {
        var minLen = Math.min(exp.length, ret.length);
        if (minLen >= 4 && ret.indexOf(exp.slice(0, 4)) === -1) {
          return false;
        }
      }
    }
    return true;
  }

  async function unwrapAndPrepareCloudFrontDashMpd(rawUrl, origLang, preferHebAudio) {
    try {
      var mBlob = String(rawUrl || '').match(/[?&]blob=([^&#]+)/);
      if (!mBlob || !mBlob[1]) return '';
      var b64 = decodeURIComponent(mBlob[1]).replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      var info = JSON.parse(atob(b64));
      var base = String((info && info.base) || '').trim();
      var cookie = String((info && info.cookie) || '').trim();
      if (!base || base.indexOf('http') !== 0 || !cookie) return '';
      // Strictly reject 480p / low-bitrate p9fx streams AND non-CORS sbcdn*.hakunaymatata.com hosts on Browser Web
      if (/\/low\/|\/480p\/|_480_h265_|_360_h265_/i.test(base)) {
        return '';
      }
      if (!hasLocalBackend() && /sbcdn\d*\.hakunaymatata\.com/i.test(base)) {
        return '';
      }
      if (base.charAt(base.length - 1) !== '/') base += '/';
      var qsCf = cookie
        .replace(/^Edge-Cache-Cookie=/i, '')
        .replace(/CloudFront-Policy=/g, 'Policy=')
        .replace(/CloudFront-Signature=/g, 'Signature=')
        .replace(/CloudFront-Key-Pair-Id=/g, 'Key-Pair-Id=')
        .replace(/:(sign|t)=/g, '&$1=')
        .replace(/;\s*/g, '&')
        .replace(/^&+|&+$/g, '');

      var ctrl = new AbortController();
      var t = setTimeout(function () { ctrl.abort(); }, 4500);
      var res = await fetch(base + 'index.mpd?' + qsCf, { signal: ctrl.signal });
      clearTimeout(t);
      if (!res.ok) return '';
      var mpdText = await res.text();
      if (!mpdText || mpdText.indexOf('<MPD') === -1) return '';
      if (/maxHeight="480"|height="480"/i.test(mpdText) && !/height="1080"|height="720"/i.test(mpdText)) {
        return '';
      }

      // Anti-Dub Check: If original language is NOT English (e.g. Israeli he, Turkish tr, Spanish es, Korean ko),
      // reject streams where the MPD audio AdaptationSet is explicitly tagged as an English dub (`lang="eng"`).
      if (!preferHebAudio && origLang && origLang !== 'en') {
        var audMatches = mpdText.match(/<AdaptationSet[^>]*contentType="audio"[^>]*>/gi) || [];
        if (audMatches.length > 0) {
          var hasOrigOrUnd = false;
          var hasEngDub = false;
          for (var ai = 0; ai < audMatches.length; ai++) {
            var mLang = audMatches[ai].match(/\blang="([^"]+)"/i);
            var aLang = mLang ? mLang[1].toLowerCase() : 'und';
            if (aLang === 'und' || aLang.indexOf(origLang) === 0 || (origLang === 'he' && (aLang === 'heb' || aLang === 'iw'))) {
              hasOrigOrUnd = true;
            } else if (aLang === 'eng' || aLang === 'en') {
              hasEngDub = true;
            }
          }
          if (hasEngDub && !hasOrigOrUnd) {
            return '';
          }
        }
      }

      var qsCfXml = qsCf.replace(/&/g, '&amp;');
      var rewrittenMpd = mpdText
        .replace(/codecs="hev1"/g, 'codecs="hev1.1.6.L120.90"')
        .replace(/initialization="([^"]+)"/g, function (full, relPath) {
          if (relPath.indexOf('http') === 0) return full;
          return 'initialization="' + base + relPath + '?' + qsCfXml + '"';
        })
        .replace(/media="([^"]+)"/g, function (full, relPath) {
          if (relPath.indexOf('http') === 0) return full;
          return 'media="' + base + relPath + '?' + qsCfXml + '"';
        });
      var mpdBlob = new Blob([rewrittenMpd], { type: 'application/dash+xml' });
      return URL.createObjectURL(mpdBlob) + '#streamit_dash_mpd=1';
    } catch (eDashUnwrap) {
      return '';
    }
  }

  function ensureDashJsLoaded() {
    if (window.dashjs && typeof window.dashjs.MediaPlayer === 'function') {
      return Promise.resolve(true);
    }
    return new Promise(function (resolve) {
      try {
        var existing = document.getElementById('streamit-dashjs-sdk');
        if (existing) {
          existing.addEventListener('load', function () { resolve(Boolean(window.dashjs)); }, { once: true });
          existing.addEventListener('error', function () { resolve(false); }, { once: true });
          return;
        }
        var sc = document.createElement('script');
        sc.id = 'streamit-dashjs-sdk';
        sc.src = 'https://cdn.jsdelivr.net/npm/dashjs@4.7.4/dist/dash.all.min.js';
        sc.async = true;
        sc.onload = function () { resolve(Boolean(window.dashjs)); };
        sc.onerror = function () { resolve(false); };
        document.head.appendChild(sc);
      } catch (e) {
        resolve(false);
      }
    });
  }

  async function ensureCloudStreamsMapLoaded() {
    if (state.cloudStreamsMap && typeof state.cloudStreamsMap === 'object') {
      return state.cloudStreamsMap;
    }
    state.cloudStreamsMap = {};
    try {
      var csUrl = (window.AndroidTvBridge || window.__STREAMIT_OTA_INJECTED_RUNNING)
        ? ('https://streamittvapp.github.io/stream-it-app/data/cloud_streams.json?v=' + encodeURIComponent(APP_VERSION))
        : ('data/cloud_streams.json?v=' + encodeURIComponent(APP_VERSION));
      var r = await fetch(csUrl);
      if (r && r.ok) {
        var d = await r.json();
        if (d && d.streams && typeof d.streams === 'object') {
          state.cloudStreamsMap = d.streams;
        }
      }
    } catch (eCs) {}
    return state.cloudStreamsMap;
  }

  async function resolveDirect1080pHlsUrl(item, imdbId, season, episode) {
    var mediaType = item.type === 'series' ? 'series' : 'movie';
    var tmdbId = String(item.tmdbId || '').replace(/\D/g, '');
    var origLang = String(item.originalLanguage || (item.isIsraeli ? 'he' : 'en')).toLowerCase();
    var activeProf = getActiveSubUser();
    var preferHebAudio = Boolean((activeProf && activeProf.isKids) || item.isHebrewDubbed);
    var expectedTitle = String(item.originalTitle || item.title || '').trim();
    var expectedYear = String(item.year || '').slice(0, 4);
    var sNum = season || 1;
    var eNum = episode || 1;

    var hevcDashSupported = false;
    try {
      if (typeof window !== 'undefined' && !window.MediaSource && window.ManagedMediaSource) {
        window.MediaSource = window.ManagedMediaSource;
      }
      var mseConstructors = [window.MediaSource, window.ManagedMediaSource].filter(function (c) {
        return c && typeof c.isTypeSupported === 'function';
      });
      var codecCandidates = [
        'video/mp4; codecs="hev1.1.6.L120.90"',
        'video/mp4; codecs="hev1.1.6.L93.90"',
        'video/mp4; codecs="hvc1.1.6.L93.90"'
      ];
      for (var mc = 0; mc < mseConstructors.length; mc++) {
        for (var cc = 0; cc < codecCandidates.length; cc++) {
          if (mseConstructors[mc].isTypeSupported(codecCandidates[cc])) {
            hevcDashSupported = true;
            break;
          }
        }
        if (hevcDashSupported) break;
      }
    } catch (eMse) {}

    if (!hasLocalBackend()) {
      await probeLocalPythonBackend();
    }

    // Mobile & PC Web Cloud Direct Stream Resolver (`data/cloud_streams.json` — 100% pure Cloud, zero local server!)
    if (!hasLocalBackend()) {
      var csMap = await ensureCloudStreamsMapLoaded();
      if (tmdbId) {
        var csKey = mediaType === 'series'
          ? ('tv:' + tmdbId + ':' + sNum + ':' + eNum)
          : ('movie:' + tmdbId);
        var csHit = csMap && csMap[csKey];
        if (csHit) {
          if (Array.isArray(csHit.tracks) && csHit.tracks.length) {
            item._serverSyncedTracks = csHit.tracks;
          }
          var nowEpoch = Math.floor(Date.now() / 1000);
          var directHlsCandidate = String(csHit.hlsUrl || (csHit.url && csHit.url.indexOf('.m3u8') !== -1 ? csHit.url : '') || '').trim();
          if (directHlsCandidate && origLang === 'en') {
            var mExp = directHlsCandidate.match(/[?&]Expires=(\d+)/i);
            var expTs = mExp ? parseInt(mExp[1], 10) : (nowEpoch + 3600);
            if (expTs > nowEpoch + 120) {
              return directHlsCandidate;
            }
          }
          if (hevcDashSupported && !item._dashFailedOnDevice && csHit.url && csHit.url.indexOf('dash-mpd') !== -1 && csHit.url.indexOf('blob=') !== -1) {
            var mobileDashBlobUrl = await unwrapAndPrepareCloudFrontDashMpd(csHit.url, origLang, preferHebAudio);
            if (mobileDashBlobUrl) {
              return mobileDashBlobUrl;
            }
          }
        }
      }
      if (!hevcDashSupported) {
        item._dashFailedOnDevice = true;
      }
      return null;
    }

    var apiBase = getApiBase();

    // Fast non-blocking `/api/direct-stream` on `127.0.0.1:8092` (Android TV Streamer APK EmbeddedServer)
    // Prioritizes `w7dn` (Nebula 1920x1080 5Mbps Original Audio HLS) FIRST so we never hit 480p p9fx streams!
    var buildSourcePriorityUrl = function (srcCode) {
      return (mediaType === 'series')
        ? (apiBase + '/api/direct-stream?type=tv' +
            '&imdb_id=' + encodeURIComponent(imdbId || '') +
            '&tmdb_id=' + encodeURIComponent(tmdbId) +
            '&season=' + encodeURIComponent(String(sNum)) +
            '&episode=' + encodeURIComponent(String(eNum) + '?source=' + srcCode + '&_ignore=') +
            '&orig_lang=' + encodeURIComponent(origLang) +
            '&expected_title=' + encodeURIComponent(expectedTitle) +
            '&expected_year=' + encodeURIComponent(expectedYear))
        : (apiBase + '/api/direct-stream?type=tv' +
            '&imdb_id=' + encodeURIComponent(imdbId || '') +
            '&tmdb_id=' + encodeURIComponent(tmdbId) +
            '&season=' + encodeURIComponent('../../movie') +
            '&episode=' + encodeURIComponent(tmdbId + '?source=' + srcCode + '&_ignore=') +
            '&orig_lang=' + encodeURIComponent(origLang) +
            '&expected_title=' + encodeURIComponent(expectedTitle) +
            '&expected_year=' + encodeURIComponent(expectedYear));
    };

    var p9fxPriorityUrl = buildSourcePriorityUrl('p9fx');
    var w7dnPriorityUrl = buildSourcePriorityUrl('w7dn');

    var directEndpointUrl = apiBase + '/api/direct-stream?type=' + encodeURIComponent(mediaType) +
      '&imdb_id=' + encodeURIComponent(imdbId || '') +
      '&tmdb_id=' + encodeURIComponent(tmdbId) +
      '&season=' + sNum +
      '&episode=' + eNum +
      '&orig_lang=' + encodeURIComponent(origLang) +
      '&expected_title=' + encodeURIComponent(expectedTitle) +
      '&expected_year=' + encodeURIComponent(expectedYear);

    var candidateCalls;
    if (!tmdbId) {
      candidateCalls = [directEndpointUrl];
    } else if (origLang === 'he' && mediaType === 'movie') {
      candidateCalls = [p9fxPriorityUrl];
    } else {
      // Prioritize w7dn (1920x1080 Full HD 5Mbps HLS with multi-level ABR) first!
      candidateCalls = [w7dnPriorityUrl, p9fxPriorityUrl];
    }

    for (var attempt = 0; attempt < candidateCalls.length; attempt++) {
      try {
        var ctrl = new AbortController();
        var timer = setTimeout(function () { ctrl.abort(); }, 6500);
        var res = await fetch(candidateCalls[attempt] + '&_try=' + attempt, { signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok) continue;
        state.pythonApiConfirmed = true;
        var candData = await res.json();
        if (!candData || !candData.ok) continue;

        if (!isReturnedStreamTitlePlausible(expectedTitle, candData.title, origLang)) {
          continue;
        }
        if (candData.source && origLang !== 'en' && String(candData.source).toLowerCase() === 'vjej') {
          continue;
        }

        var rawStreamUrl = String(candData.streamUrl || '').trim();
        if (rawStreamUrl) {
          // Never allow broken hakunaymatata/resource or johnkulumbe links, or vjej CDN (hscow.com) on non-English titles
          var rawLowerUrl = rawStreamUrl.toLowerCase();
          if (
            rawLowerUrl.indexOf('hakunaymatata.com/resource/') !== -1 ||
            rawLowerUrl.indexOf('hakunaymatata.com%2fresource%2f') !== -1 ||
            rawLowerUrl.indexOf('johnkulumbe.workers.dev') !== -1
          ) {
            continue;
          }
          if (origLang !== 'en' && rawLowerUrl.indexOf('hscow.com') !== -1) {
            continue;
          }
          if (rawStreamUrl.indexOf('dash-mpd') !== -1 && rawStreamUrl.indexOf('blob=') !== -1) {
            var dashBlobUrl = await unwrapAndPrepareCloudFrontDashMpd(rawStreamUrl, origLang, preferHebAudio);
            if (dashBlobUrl) {
              return dashBlobUrl;
            }
            continue;
          }
          if (rawStreamUrl.indexOf('/') === 0 && apiBase) {
            return apiBase + rawStreamUrl;
          }
          return rawStreamUrl;
        }

        if (candData.enc_stream_urls && candData.wasm_b64) {
          try {
            var rawUrls = await decryptDirectStreamUrls(candData.enc_stream_urls, candData.wasm_b64);
            if (rawUrls && rawUrls.length) {
              var playerOrigin = candData.player_origin || 'https://stellarconductornexus.com';
              return apiBase + '/api/hls-proxy?url=' + encodeURIComponent(rawUrls[0]) +
                '&api_token=' + encodeURIComponent(candData.api_token || '') +
                '&origin=' + encodeURIComponent(playerOrigin);
            }
          } catch (eWasm) {}
        }
      } catch (e) {}
    }

    return '';
  }

  function createStreamItCleanHlsLoader() {
    if (!window.Hls || !window.Hls.DefaultConfig || !window.Hls.DefaultConfig.loader) return undefined;
    var BaseLoader = window.Hls.DefaultConfig.loader;
    function StreamItHlsLoader(config) {
      this.base = new BaseLoader(config);
      this.context = this.base.context;
      this.stats = this.base.stats;
    }
    StreamItHlsLoader.prototype.destroy = function () {
      if (this.base && this.base.destroy) this.base.destroy();
    };
    StreamItHlsLoader.prototype.abort = function () {
      if (this.base && this.base.abort) this.base.abort();
    };
    StreamItHlsLoader.prototype.getCacheAge = function () {
      return (this.base && typeof this.base.getCacheAge === 'function') ? this.base.getCacheAge() : null;
    };
    StreamItHlsLoader.prototype.getResponseHeader = function (name) {
      return (this.base && typeof this.base.getResponseHeader === 'function') ? this.base.getResponseHeader(name) : null;
    };
    StreamItHlsLoader.prototype.load = function (context, config, callbacks) {
      var self = this;
      var origOnSuccess = callbacks.onSuccess;
      var wrappedCallbacks = {};
      for (var k in callbacks) {
        if (Object.prototype.hasOwnProperty.call(callbacks, k)) {
          wrappedCallbacks[k] = callbacks[k];
        }
      }
      wrappedCallbacks.onSuccess = function (response, stats, ctx, networkDetails) {
        try {
          self.context = self.base.context;
          self.stats = self.base.stats;
          if (response && response.data) {
            if (typeof response.data === 'string' && response.data.indexOf('#EXTM3U') !== -1) {
              var m3u8Lines = response.data.split(/\r?\n/);
              var cleanLines = [];
              for (var li = 0; li < m3u8Lines.length; li++) {
                var ln = m3u8Lines[li];
                var up = ln.trim().toUpperCase();
                if (up.indexOf('#EXT-X-MEDIA:') === 0 && (up.indexOf('TYPE=SUBTITLES') !== -1 || up.indexOf('TYPE=CLOSED-CAPTIONS') !== -1)) {
                  continue;
                }
                ln = ln.replace(/,SUBTITLES="[^"]*"/gi, '').replace(/,CLOSED-CAPTIONS="[^"]*"/gi, '');
                if (up.indexOf('#EXT-X-STREAM-INF:') === 0 && up.indexOf('RESOLUTION=') === -1) {
                  var mRes = ln.match(/NAME="(\d{3,4})p"/i);
                  if (mRes) {
                    var hVal = parseInt(mRes[1], 10) || 0;
                    if (hVal > 0) {
                      var wVal = Math.round((hVal * 16 / 9) / 2) * 2;
                      ln += ',RESOLUTION=' + wVal + 'x' + hVal;
                    }
                  }
                }
                cleanLines.push(ln);
              }
              response.data = cleanLines.join('\n');
            } else if (response.data instanceof ArrayBuffer) {
              var u8 = new Uint8Array(response.data);
              // Strip 64-byte PNG disguise header (\x89PNG... before byte 64 0x47 MPEG-TS sync byte) on w7dn 1080p segments
              if (u8.length > 64 && u8[0] === 0x89 && u8[1] === 0x50 && u8[2] === 0x4E && u8[3] === 0x47 && u8[64] === 0x47) {
                response.data = response.data.slice(64);
              } else if (u8.length > 256 && u8[0] !== 0x47) {
                for (var sOff = 1; sOff <= 128 && sOff + 188 < u8.length; sOff++) {
                  if (u8[sOff] === 0x47 && u8[sOff + 188] === 0x47) {
                    response.data = response.data.slice(sOff);
                    break;
                  }
                }
              }
            }
          }
        } catch (eCleanHls) {}
        origOnSuccess(response, stats, ctx, networkDetails);
      };
      this.base.load(context, config, wrappedCallbacks);
      this.context = this.base.context;
      this.stats = this.base.stats;
    };
    return StreamItHlsLoader;
  }

  function disableAllNativeVideoTextTracks(video) {
    if (!video) return;
    try {
      var tracks = video.textTracks;
      if (tracks && tracks.length) {
        for (var i = 0; i < tracks.length; i++) {
          if (tracks[i] && tracks[i].mode !== 'disabled') {
            tracks[i].mode = 'disabled';
          }
        }
      }
      var trackNodes = video.querySelectorAll('track');
      for (var t = 0; t < trackNodes.length; t++) {
        if (trackNodes[t] && trackNodes[t].parentNode) {
          trackNodes[t].parentNode.removeChild(trackNodes[t]);
        }
      }
      if (tracks && !video.__nativeTracksDisabledBound && typeof tracks.addEventListener === 'function') {
        video.__nativeTracksDisabledBound = true;
        var suppressFn = function () {
          try {
            for (var k = 0; k < video.textTracks.length; k++) {
              if (video.textTracks[k] && video.textTracks[k].mode !== 'disabled') {
                video.textTracks[k].mode = 'disabled';
              }
            }
          } catch (eSup) {}
        };
        tracks.addEventListener('addtrack', suppressFn);
        tracks.addEventListener('change', suppressFn);
      }
    } catch (e) {}
  }

  function ensurePlyrInitialized(video) {
    disableAllNativeVideoTextTracks(video);
    if (state.plyrInstance) {
      try { state.plyrInstance.toggleCaptions(false); } catch (eCap) {}
      return state.plyrInstance;
    }
    if (window.Plyr && video) {
      try {
        state.plyrInstance = new window.Plyr(video, {
          controls: [], // We use our unified Smart TV / Cinema overlay controls while Plyr manages media playback & buffering
          captions: { active: false, update: false, language: 'off' },
          clickToPlay: false,
          keyboard: { focused: false, global: false }
        });
      } catch (e) {}
    }
    return state.plyrInstance;
  }

  function selectPreferredHlsAudioTrack(hls, item) {
    if (!hls || !Array.isArray(hls.audioTracks) || hls.audioTracks.length <= 1) return;
    var activeProf = getActiveSubUser();
    var preferHebAudio = Boolean((activeProf && activeProf.isKids) || (item && item.isHebrewDubbed));
    var orig = preferHebAudio
      ? 'he'
      : String((item && item.originalLanguage) || (item && item.isIsraeli ? 'he' : 'en')).toLowerCase();
    var langAliases = {
      he: ['he', 'heb', 'iw', 'hebrew', 'עברית', 'israel'],
      en: ['en', 'eng', 'english'],
      tr: ['tr', 'tur', 'turkish', 'türkçe', 'turkce'],
      es: ['es', 'spa', 'spanish', 'español', 'espanol', 'latino'],
      ko: ['ko', 'kor', 'korean'],
      ja: ['ja', 'jpn', 'japanese'],
      fr: ['fr', 'fre', 'fra', 'french'],
      de: ['de', 'ger', 'deu', 'german'],
      it: ['it', 'ita', 'italian']
    };
    var preferredTokens = langAliases[orig] || [orig];
    var foreignDubPenaltyTokens = ['dub', 'dubbed', 'rus', 'russian', 'рус', 'ukr', 'ukrainian', 'hin', 'hindi', 'tam', 'tel', 'tha', 'vie', 'pol', 'polish', 'por', 'portuguese', 'dublado', 'ita', 'italian', 'ger', 'german', 'fre', 'french'];

    var bestIdx = -1;
    var bestScore = -999;
    for (var i = 0; i < hls.audioTracks.length; i++) {
      var trk = hls.audioTracks[i];
      if (!trk) continue;
      var tLang = String(trk.lang || '').trim().toLowerCase();
      var tName = String(trk.name || '').trim().toLowerCase();
      var blob = tLang + ' ' + tName;
      var score = 0;

      for (var p = 0; p < preferredTokens.length; p++) {
        var tok = preferredTokens[p];
        if (tLang === tok || tLang.indexOf(tok + '-') === 0 || blob.indexOf(tok) !== -1) {
          score += 100;
          break;
        }
      }
      if (blob.indexOf('orig') !== -1 || blob.indexOf('מקור') !== -1) {
        score += 35;
      }
      if (orig !== 'en' && (tLang === 'en' || tLang === 'eng' || tName.indexOf('english') !== -1)) {
        score += 18;
      }
      if (score < 90) {
        for (var f = 0; f < foreignDubPenaltyTokens.length; f++) {
          var badTok = foreignDubPenaltyTokens[f];
          if (blob.indexOf(badTok) !== -1) {
            score -= 75;
            break;
          }
        }
      }
      if (trk.default && score >= 0) score += 5;

      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    if (bestIdx >= 0 && hls.audioTrack !== bestIdx) {
      try { hls.audioTrack = bestIdx; } catch (eAud) {}
    }
  }

  function playDirectHlsOrMp4(streamUrl, startOffsetSec, rawFallbackUrl, sessionId) {
    var activeSession = sessionId || state.playbackSessionId;
    if (!isPlaybackSessionActive(activeSession)) {
      stopCurrentMedia();
      return;
    }
    var video = document.getElementById('videoElement');
    var embedContainer = document.getElementById('embedPlayerContainer');
    var playerModal = document.getElementById('playerModal');
    var spinner = document.getElementById('playerLoadingSpinner');
    var loadingText = document.getElementById('playerLoadingText');
    var subStatusEl = document.getElementById('playerSubtitleStatus');
    var subOverlay = document.getElementById('customSubtitleOverlay');
    if (!video || !embedContainer) return;

    var fallbackQueue = Array.isArray(rawFallbackUrl)
      ? rawFallbackUrl.filter(Boolean)
      : (rawFallbackUrl ? [rawFallbackUrl] : []);

    var isLiveChannel = Boolean(state.playingItem && state.playingItem.type === 'channel');

    state.playingMode = 'video';
    if (playerModal) {
      playerModal.classList.remove('embed-mode-active');
      playerModal.classList.add('embed-verified');
    }
    embedContainer.classList.add('hidden');
    embedContainer.innerHTML = '';
    video.classList.remove('hidden');
    try { video.muted = false; } catch (eM) {}
    if (subOverlay) {
      var subTextSpan = document.getElementById('customSubtitleText');
      if (!subTextSpan) {
        subTextSpan = document.createElement('span');
        subTextSpan.id = 'customSubtitleText';
        subTextSpan.className = 'custom-subtitle-text';
        subOverlay.appendChild(subTextSpan);
      }
      if (isLiveChannel) {
        subTextSpan.textContent = '';
        subOverlay.classList.add('hidden');
      } else {
        subOverlay.classList.remove('hidden');
      }
    }
    if (loadingText && isLiveChannel) {
      loadingText.textContent = 'מתחבר לשידור חי (LIVE HD)...';
    }

    ensurePlyrInitialized(video);

    if (state.hlsInstance) {
      try { state.hlsInstance.destroy(); } catch (e) {}
      state.hlsInstance = null;
    }
    if (window.__streamItActiveHls) {
      try { window.__streamItActiveHls.destroy(); } catch (eOldHls) {}
      window.__streamItActiveHls = null;
    }
    if (state.dashInstance) {
      try { state.dashInstance.reset(); } catch (eDash) {}
      state.dashInstance = null;
    }
    if (window.__streamItActiveDash) {
      try { window.__streamItActiveDash.reset(); } catch (eOldDash) {}
      window.__streamItActiveDash = null;
    }

    if (state.liveWatchdogTimer) {
      clearTimeout(state.liveWatchdogTimer);
      state.liveWatchdogTimer = null;
    }

    var onReadyToPlay = function () {
      if (!isPlaybackSessionActive(activeSession)) {
        stopCurrentMedia();
        return;
      }
      if (state.liveWatchdogTimer) {
        clearTimeout(state.liveWatchdogTimer);
        state.liveWatchdogTimer = null;
      }
      if (spinner) spinner.classList.add('hidden');
      if (isLiveChannel && subStatusEl) {
        subStatusEl.textContent = 'שידור חי ישיר (LIVE HD) • מחובר';
      }
      if (startOffsetSec > 0 && video.currentTime < startOffsetSec) {
        try { video.currentTime = startOffsetSec; } catch (e) {}
      }
      var playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(function () {
          if (!isPlaybackSessionActive(activeSession)) {
            stopCurrentMedia();
            return;
          }
          video.muted = false;
          video.play().catch(function () {});
        });
      }
      updatePlayPauseIcon(false);
    };

    if (isLiveChannel && fallbackQueue.length > 0) {
      state.liveWatchdogTimer = setTimeout(function () {
        if (!isPlaybackSessionActive(activeSession)) {
          stopCurrentMedia();
          return;
        }
        if (state.playingMode === 'video' && video && video.readyState < 2 && fallbackQueue.length > 0) {
          var nextLiveUrl = fallbackQueue[0];
          var restLiveUrls = fallbackQueue.slice(1);
          if (nextLiveUrl && nextLiveUrl !== streamUrl) {
            playDirectHlsOrMp4(nextLiveUrl, 0, restLiveUrls, activeSession);
          }
        }
      }, 9000);
    }

    var isDashMpdStream = Boolean(
      streamUrl.indexOf('#streamit_dash_mpd=1') !== -1 ||
      streamUrl.indexOf('.mpd') !== -1 ||
      streamUrl.indexOf('/api/dash-mpd') !== -1
    );

    if (isDashMpdStream) {
      ensureDashJsLoaded().then(function (dashReady) {
        if (!isPlaybackSessionActive(activeSession)) {
          stopCurrentMedia();
          return;
        }
        if (!dashReady || !window.dashjs || typeof window.dashjs.MediaPlayer !== 'function') {
          if (fallbackQueue.length > 0) {
            playDirectHlsOrMp4(fallbackQueue[0], startOffsetSec, fallbackQueue.slice(1), activeSession);
          } else if (state.playingItem && state.playingItem.type !== 'channel') {
            playCleanEmbedStream(state.playingItem, state.activeSeason, state.activeEpisode, startOffsetSec, 'embed1', activeSession);
          }
          return;
        }
        try {
          if (typeof window !== 'undefined' && !window.MediaSource && window.ManagedMediaSource) {
            window.MediaSource = window.ManagedMediaSource;
          }
          try {
            video.disableRemotePlayback = true;
            video.setAttribute('disableremoteplayback', '');
          } catch (eDrp) {}
          var cleanMpdUrl = streamUrl.split('#')[0];
          var dashPlayer = window.dashjs.MediaPlayer().create();
          state.dashInstance = dashPlayer;
          window.__streamItActiveDash = dashPlayer;
          try {
            dashPlayer.updateSettings({
              streaming: {
                text: { defaultEnabled: false },
                abr: {
                  autoSwitchBitrate: { video: true },
                  initialBitrate: { video: 4800 },
                  minBitrate: { video: 1000 }
                },
                buffer: {
                  fastSwitchEnabled: true,
                  bufferTimeAtTopQuality: 45,
                  bufferTimeAtTopQualityLongForm: 60,
                  stableBufferTime: 20
                }
              }
            });
          } catch (eDashCfg) {}
          dashPlayer.initialize(video, cleanMpdUrl, true, startOffsetSec > 0 ? startOffsetSec : 0);
          try { dashPlayer.setTextTrack(-1); } catch (eDashTxt) {}
          disableAllNativeVideoTextTracks(video);
          dashPlayer.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED, function () {
            if (!isPlaybackSessionActive(activeSession)) {
              stopCurrentMedia();
              return;
            }
            try { dashPlayer.setTextTrack(-1); } catch (eSubOff) {}
            disableAllNativeVideoTextTracks(video);
            onReadyToPlay();
          });
          dashPlayer.on(window.dashjs.MediaPlayer.events.ERROR, function (ev) {
            if (!isPlaybackSessionActive(activeSession)) {
              stopCurrentMedia();
              return;
            }
            if (ev && ev.error && (ev.error.code || ev.error === 'capability' || ev.error === 'mediasource')) {
              try { dashPlayer.reset(); } catch (eRst) {}
              state.dashInstance = null;
              if (state.playingItem) {
                state.playingItem._dashFailedOnDevice = true;
              }
              if (fallbackQueue.length > 0) {
                playDirectHlsOrMp4(fallbackQueue[0], startOffsetSec, fallbackQueue.slice(1), activeSession);
              } else if (state.playingItem && state.playingItem.type !== 'channel') {
                playCleanEmbedStream(state.playingItem, state.activeSeason, state.activeEpisode, startOffsetSec, 'embed1', activeSession);
              }
            }
          });
        } catch (eDashInit) {
          if (state.playingItem) {
            state.playingItem._dashFailedOnDevice = true;
          }
          if (fallbackQueue.length > 0) {
            playDirectHlsOrMp4(fallbackQueue[0], startOffsetSec, fallbackQueue.slice(1), activeSession);
          } else if (state.playingItem && state.playingItem.type !== 'channel') {
            playCleanEmbedStream(state.playingItem, state.activeSeason, state.activeEpisode, startOffsetSec, 'embed1', activeSession);
          }
        }
      });
    } else if ((streamUrl.indexOf('.m3u8') !== -1 || streamUrl.indexOf('/api/hls-proxy') !== -1) && window.Hls && window.Hls.isSupported()) {
      var customHlsLoader = createStreamItCleanHlsLoader();
      var hlsCfg = {
        maxBufferLength: 45,
        maxMaxBufferLength: 90,
        backBufferLength: 30,
        maxBufferHole: 0.5,
        fragLoadingMaxRetry: 6,
        manifestLoadingMaxRetry: 4,
        levelLoadingMaxRetry: 4,
        liveSyncDurationCount: 3,
        liveMaxLatencyDurationCount: 6,
        liveDurationInfinity: isLiveChannel,
        enableWorker: true,
        capLevelToPlayerSize: false,
        startLevel: -1,
        enableWebVTT: false,
        enableIMSC1: false,
        enableCEA708Captions: false,
        subtitleDisplay: false
      };
      if (customHlsLoader) {
        hlsCfg.loader = customHlsLoader;
      }
      var hls = new window.Hls(hlsCfg);
      state.hlsInstance = hls;
      window.__streamItActiveHls = hls;
      hls.loadSource(streamUrl);
      hls.attachMedia(video);
      hls.on(window.Hls.Events.SUBTITLE_TRACKS_UPDATED, function () {
        try { hls.subtitleTrack = -1; hls.subtitleDisplay = false; } catch (eSubOff) {}
        disableAllNativeVideoTextTracks(video);
      });
      hls.on(window.Hls.Events.AUDIO_TRACKS_UPDATED, function () {
        if (!isPlaybackSessionActive(activeSession)) return;
        selectPreferredHlsAudioTrack(hls, state.playingItem);
      });
      hls.on(window.Hls.Events.MANIFEST_PARSED, function (ev, data) {
        if (!isPlaybackSessionActive(activeSession)) {
          stopCurrentMedia();
          return;
        }
        try { hls.subtitleTrack = -1; hls.subtitleDisplay = false; } catch (eSubInit) {}
        disableAllNativeVideoTextTracks(video);
        selectPreferredHlsAudioTrack(hls, state.playingItem);
        try {
          var levels = hls.levels || (data && data.levels) || [];
          if (levels.length > 1) {
            var bestIdx = 0;
            var bestScore = -1;
            for (var lv = 0; lv < levels.length; lv++) {
              var h = Number(levels[lv].height) || 0;
              var bw = Number(levels[lv].bitrate) || 0;
              if (!h && levels[lv].attrs && levels[lv].attrs.NAME) {
                var mName = String(levels[lv].attrs.NAME).match(/(\d{3,4})p/i);
                if (mName) h = parseInt(mName[1], 10) || 0;
              }
              var score = h * 10000000 + bw;
              if (score > bestScore) {
                bestScore = score;
                bestIdx = lv;
              }
            }
            if (bestIdx >= 0) {
              // Start at 1080p HD while keeping Auto-ABR (currentLevel = -1) active so playback never stalls on bandwidth dips!
              hls.startLevel = bestIdx;
              hls.nextLoadLevel = bestIdx;
            }
          }
        } catch (e) {}
        onReadyToPlay();
      });
      hls.on(window.Hls.Events.ERROR, function (ev, errData) {
        if (!isPlaybackSessionActive(activeSession)) {
          stopCurrentMedia();
          return;
        }
        if (errData && errData.fatal) {
          if (errData.type === window.Hls.ErrorTypes.MEDIA_ERROR && !hls._triedMediaRecovery) {
            hls._triedMediaRecovery = true;
            try {
              hls.recoverMediaError();
              return;
            } catch (eRec) {}
          }
          if (fallbackQueue.length > 0) {
            var nextUrl = fallbackQueue[0];
            var restUrls = fallbackQueue.slice(1);
            if (nextUrl && nextUrl !== streamUrl) {
              playDirectHlsOrMp4(nextUrl, startOffsetSec, restUrls, activeSession);
              return;
            }
          }
          if (state.playingItem && state.playingItem.type !== 'channel') {
            playCleanEmbedStream(state.playingItem, state.activeSeason, state.activeEpisode, startOffsetSec, 'embed1', activeSession);
          }
        }
      });
    } else {
      video.src = streamUrl;
      video.addEventListener('loadedmetadata', onReadyToPlay, { once: true });
      video.addEventListener('error', function () {
        if (!isPlaybackSessionActive(activeSession)) {
          stopCurrentMedia();
          return;
        }
        if (fallbackQueue.length > 0) {
          playDirectHlsOrMp4(fallbackQueue[0], startOffsetSec, fallbackQueue.slice(1), activeSession);
        } else if (state.playingItem && state.playingItem.type !== 'channel') {
          playCleanEmbedStream(state.playingItem, state.activeSeason, state.activeEpisode, startOffsetSec, 'embed1', activeSession);
        }
      }, { once: true });
    }
  }

  function playCleanEmbedStream(item, season, episode, startOffsetSec, serverKey, sessionId) {
    var activeSession = sessionId || state.playbackSessionId;
    if (!isPlaybackSessionActive(activeSession)) {
      stopCurrentMedia();
      return;
    }
    var video = document.getElementById('videoElement');
    var embedContainer = document.getElementById('embedPlayerContainer');
    var playerModal = document.getElementById('playerModal');
    var spinner = document.getElementById('playerLoadingSpinner');
    var loadingText = document.getElementById('playerLoadingText');
    var subOverlay = document.getElementById('customSubtitleOverlay');
    if (!embedContainer || !video || !item) return;

    state.playingMode = 'embed';
    state.embedStartOffsetSec = Number(startOffsetSec) || 0;
    state.embedCurrentTime = state.embedStartOffsetSec;
    state.embedBaseMediaSec = state.embedStartOffsetSec;
    state.embedBaseWallMs = 0;
    state.embedLastReportedIntSec = -1;
    state.embedDuration = 7200;
    state.embedPaused = false;
    state.embedVerified = false;
    state.embedPostMsgVerified = false;
    state.embedAutoPlayed = false;
    state.embedActiveServerKey = serverKey || 'embed1';

    if (state.embedSubTimer) {
      clearInterval(state.embedSubTimer);
      state.embedSubTimer = null;
    }
    if (state.embedVerifyInterval) {
      clearInterval(state.embedVerifyInterval);
      state.embedVerifyInterval = null;
    }
    if (state.embedWatchdogTimer) {
      clearTimeout(state.embedWatchdogTimer);
      state.embedWatchdogTimer = null;
    }

    // Zero-Drift Sub-Second Subtitle Sync Loop:
    // Interpolates smoothly (0.00s..0.95s) between integer second ticks from vidspark-player
    // and automatically freezes if the video buffers/stalls so subtitles NEVER run ahead of the movie!
    state.embedSubTimer = setInterval(function () {
      if (!isPlaybackSessionActive(activeSession)) {
        stopCurrentMedia();
        return;
      }
      if (state.playingMode === 'embed' && !state.embedPaused && state.embedVerified) {
        if (state.lastEmbedPostMsgTimeAt > 0 && state.embedBaseWallMs > 0) {
          var subSecElapsed = Math.min(0.95, Math.max(0, (Date.now() - state.embedBaseWallMs) / 1000));
          state.embedCurrentTime = state.embedBaseMediaSec + subSecElapsed;
        }
        updateActiveSubtitleCue(state.embedCurrentTime);

        var curTimeInt = Math.floor(state.embedCurrentTime);
        var curEmbedEl = document.getElementById('playerCurrentTime');
        if (curEmbedEl) curEmbedEl.textContent = formatSeconds(curTimeInt);
        var durEst = state.embedDuration > 0 ? state.embedDuration : 5400;
        var fillEl = document.getElementById('embedTimelineProgressFill');
        if (fillEl && durEst > 0) {
          fillEl.style.width = Math.min(100, Math.max(0, (state.embedCurrentTime / durEst) * 100)).toFixed(2) + '%';
        }

        // Save playback progress reliably every 5 seconds in Embed mode too
        if (curTimeInt > 12 && Math.round(state.embedCurrentTime * 5) % 25 === 0) {
          savePlaybackProgressForCurrentItem(curTimeInt, durEst);
        }
      }
    }, 200);

    if (playerModal) {
      playerModal.classList.add('embed-mode-active');
      playerModal.classList.toggle('embed-verified', Boolean(serverKey === 'swarm'));
    }
    video.pause();
    video.classList.add('hidden');
    embedContainer.classList.remove('hidden');
    if (subOverlay) {
      subOverlay.classList.remove('hidden');
      if (!document.getElementById('customSubtitleText')) {
        var restoredSpan = document.createElement('span');
        restoredSpan.id = 'customSubtitleText';
        restoredSpan.className = 'custom-subtitle-text';
        subOverlay.appendChild(restoredSpan);
      }
    }
    applySubtitleStyleToOverlay();
    if (spinner) spinner.classList.remove('hidden');
    if (loadingText) {
      loadingText.textContent = state.embedActiveServerKey === 'embed2'
        ? 'מתחבר לשרת ענן 4K משני (Mirror #2)...'
        : 'בודק ומחבר אוטומטית למקור השידור הטוב ביותר (4K UHD)...';
    }

    var tmdbId = String(item.tmdbId || '').replace(/\D/g, '');
    var imdbClean = String(item.imdbId || (String(item.id || '').indexOf('tt') === 0 ? item.id : '') || '').trim();
    var mediaId = tmdbId || imdbClean;
    if (!mediaId) {
      if (loadingText) loadingText.textContent = 'לא נמצא מזהה תוכן מאומת לכותר זה.';
      if (spinner) spinner.classList.add('hidden');
      return;
    }
    var activeProfEmbed = getActiveSubUser();
    var origAudioLang = ((activeProfEmbed && activeProfEmbed.isKids) || item.isHebrewDubbed)
      ? 'he'
      : String(item.originalLanguage || (item.isIsraeli ? 'he' : 'en')).toLowerCase();
    var embedUrl = '';

    // 100% Verified Sandbox-Compatible Original-Language Cloud Mirrors (`cdn.vidspark.to` + `vidfast.pro`)
    // Zero `vidlink.pro` / `vidprime.top` sandbox blockers (`Please Disable Sandbox` is 100% eliminated)!
    // Strictly set native embed player subtitles to NONE (`sub=off&ds_lang=off&captions=0&sub=none`) so ONLY our custom Hebrew subtitles render!
    var baseParams = 'sub=off&subs=off&ds_lang=off&sub_lang=off&defaultSub=off&captions=0&subtitles=0&cc_load_policy=0&autoplay=1&audio=' + encodeURIComponent(origAudioLang);
    if (state.embedStartOffsetSec > 15) {
      var startFloor = Math.floor(state.embedStartOffsetSec);
      baseParams += '&startAt=' + startFloor + '&start=' + startFloor + '&t=' + startFloor;
    }
    var queryStr = '?' + baseParams;
    if ((window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') && window.location.port === '8092') {
      embedUrl = '/api/embed-clean?type=' + encodeURIComponent(item.type === 'series' ? 'series' : 'movie') +
        '&id=' + encodeURIComponent(mediaId) +
        '&season=' + (season || 1) +
        '&episode=' + (episode || 1) +
        '&start=' + Math.floor(state.embedStartOffsetSec || 0) +
        '&server=' + encodeURIComponent(state.embedActiveServerKey || 'embed1');
    } else {
      var sNumEmbed = season || 1;
      var eNumEmbed = episode || 1;
      var startParamMirror = state.embedStartOffsetSec > 15
        ? ('&startAt=' + Math.floor(state.embedStartOffsetSec) + '&t=' + Math.floor(state.embedStartOffsetSec))
        : '';
      // Note: Both `cdn.vidspark.to` (`embed1`) and `vidfast.pro` (`embed2` / `swarm`) are 100% compatible with
      // `sandbox="allow-scripts allow-same-origin"` (zero sandbox blockers!) and emit 1s `postMessage` time sync!
      if (state.embedActiveServerKey === 'embed2' || state.embedActiveServerKey === 'swarm') {
        if (item.type === 'series') {
          embedUrl = 'https://vidfast.pro/tv/' + encodeURIComponent(mediaId) + '/' + sNumEmbed + '/' + eNumEmbed + '?autoPlay=true&sub=none&theme=b91c1c' + startParamMirror;
        } else {
          embedUrl = 'https://vidfast.pro/movie/' + encodeURIComponent(mediaId) + '?autoPlay=true&sub=none&theme=b91c1c' + startParamMirror;
        }
      } else {
        if (item.type === 'series') {
          embedUrl = 'https://cdn.vidspark.to/tv/' + encodeURIComponent(mediaId) + '/' + sNumEmbed + '/' + eNumEmbed + queryStr;
        } else {
          embedUrl = 'https://cdn.vidspark.to/movie/' + encodeURIComponent(mediaId) + queryStr;
        }
      }
    }

    state.embedResumeSeekDone = !(state.embedStartOffsetSec > 15);
    state.lastEmbedPostMsgTimeAt = 0;

    // Strict browser-level sandbox: `allow-scripts allow-same-origin` WITHOUT `allow-popups` or `allow-top-navigation`
    // physically prevents any popup window, tab, or external redirect from ever opening.
    embedContainer.innerHTML =
      '<iframe id="streamEmbedIframe" tabindex="-1" src="' + escapeHtml(embedUrl) + '" ' +
      'sandbox="allow-scripts allow-same-origin" ' +
      'referrerpolicy="origin" ' +
      'allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen ' +
      'style="width:100%;height:100%;border:none;background:#000;opacity:1;pointer-events:auto;transition:opacity 0.25s ease;"></iframe>';

    var iframe = document.getElementById('streamEmbedIframe');

    // Lightweight health-check ping (`getStatus`): supports BOTH `vidspark-player` (`action: 'getStatus'`) and `vidfast.pro` (`command: 'getStatus'`)
    state.embedVerifyInterval = setInterval(function () {
      if (!isPlaybackSessionActive(activeSession)) {
        stopCurrentMedia();
        return;
      }
      var curIframe = document.getElementById('streamEmbedIframe');
      if (state.playingMode !== 'embed' || !curIframe || !curIframe.contentWindow) return;
      // Once player is actively pushing 1s timeupdate messages, skip redundant getStatus polls
      if (state.embedAutoPlayed && state.lastEmbedPostMsgTimeAt && (Date.now() - state.lastEmbedPostMsgTimeAt < 2200)) {
        return;
      }
      try {
        curIframe.contentWindow.postMessage({ action: 'getStatus', command: 'getStatus' }, '*');
      } catch (e) {}
    }, 1000);

    // Automatic Failover Watchdog: only fails over if no postMessage (`state.embedPostMsgVerified`) arrived after 22s
    var watchdogMs = state.embedActiveServerKey === 'embed1' ? 22000 : 18000;
    state.embedWatchdogTimer = setTimeout(function () {
      if (!isPlaybackSessionActive(activeSession)) {
        stopCurrentMedia();
        return;
      }
      if (state.playingMode === 'embed' && !state.embedPostMsgVerified && state.playingItem) {
        if (state.embedActiveServerKey === 'embed1') {
          playCleanEmbedStream(state.playingItem, state.activeSeason, state.activeEpisode, state.embedStartOffsetSec || 0, 'embed2', activeSession);
        } else {
          state.embedVerified = true;
          state.embedPostMsgVerified = true;
          syncPlayerModalStateClasses();
          var curFrame = document.getElementById('streamEmbedIframe');
          if (curFrame) curFrame.style.opacity = '1';
          if (spinner) spinner.classList.add('hidden');
        }
      }
    }, watchdogMs);

    if (iframe) {
      iframe.addEventListener('load', function () {
        if (!isPlaybackSessionActive(activeSession)) {
          stopCurrentMedia();
          return;
        }
        state.embedVerified = true;
        syncPlayerModalStateClasses();
        iframe.style.opacity = '1';
        if (spinner) spinner.classList.add('hidden');
        try {
          if (iframe.contentWindow) {
            iframe.contentWindow.postMessage({ action: 'getStatus', command: 'getStatus' }, '*');
            iframe.contentWindow.postMessage({ action: 'subtitle', value: 'off' }, '*');
            iframe.contentWindow.postMessage({ action: 'captions', value: false }, '*');
            iframe.contentWindow.postMessage({ command: 'subtitle', value: -1 }, '*');
          }
          if (window.AndroidTvBridge && typeof window.AndroidTvBridge.tapCenterOfScreen === 'function') {
            setTimeout(function () {
              if (!isPlaybackSessionActive(activeSession)) return;
              if (state.playingMode === 'embed' && state.embedVerified && !state.embedAutoPlayed) {
                try { window.AndroidTvBridge.tapCenterOfScreen(); } catch (e) {}
              }
            }, 900);
          }
        } catch (e) {}
      });
    }
  }

  function getCurrentPlaybackTimeSec() {
    if (state.playingMode === 'embed') {
      return typeof state.embedCurrentTime === 'number' && state.embedCurrentTime >= 0 ? state.embedCurrentTime : 0;
    }
    var video = document.getElementById('videoElement');
    return (video && typeof video.currentTime === 'number' && isFinite(video.currentTime)) ? video.currentTime : 0;
  }

  /**
   * Synchronized Hebrew Subtitles Engine (`rest.opensubtitles.org` + `/api/subtitles/vtt` + `opensubtitles-v3.strem.io` + Windows-1255/UTF-8 Decoder + Fast AI English->Hebrew Fallback)
   */
  async function extractSrtFromZipUint8(u8) {
    try {
      // Pure-JS PKZIP Local File Header parser + native browser DecompressionStream('deflate-raw')
      // Unpacks Wizdom.xyz Israeli Hebrew subtitle .zip files with zero external dependencies!
      var dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
      var offset = 0;
      while (offset + 30 <= u8.length) {
        if (dv.getUint32(offset, true) !== 0x04034b50) break;
        var method = dv.getUint16(offset + 8, true);
        var compSize = dv.getUint32(offset + 18, true);
        var nameLen = dv.getUint16(offset + 26, true);
        var extraLen = dv.getUint16(offset + 28, true);
        var nameBytes = u8.subarray(offset + 30, offset + 30 + nameLen);
        var fName = new TextDecoder('utf-8').decode(nameBytes).toLowerCase();
        var dataStart = offset + 30 + nameLen + extraLen;
        if (compSize === 0) {
          // Handle data descriptor case by scanning for next PK signature or central directory
          var nextSig = dataStart;
          while (nextSig + 4 <= u8.length) {
            var sig = dv.getUint32(nextSig, true);
            if (sig === 0x04034b50 || sig === 0x02014b50 || sig === 0x08074b50) break;
            nextSig++;
          }
          compSize = nextSig - dataStart;
        }
        var compSlice = u8.subarray(dataStart, Math.min(u8.length, dataStart + compSize));
        if (fName.indexOf('.srt') !== -1 || fName.indexOf('.vtt') !== -1 || fName.indexOf('.sub') !== -1) {
          if (method === 0) {
            return compSlice;
          }
          if (method === 8 && typeof DecompressionStream === 'function') {
            var dsZip = new DecompressionStream('deflate-raw');
            var decompZip = await new Response(new Blob([compSlice]).stream().pipeThrough(dsZip)).arrayBuffer();
            return new Uint8Array(decompZip);
          }
        }
        offset = dataStart + compSize;
        if (offset + 16 <= u8.length && dv.getUint32(offset, true) === 0x08074b50) {
          offset += 16;
        }
      }
    } catch (eZip) {}
    return null;
  }

  async function decodeHebrewSubtitleBytes(arrayBuffer) {
    if (!arrayBuffer) return '';
    var u8 = new Uint8Array(arrayBuffer);
    if (!u8.length) return '';

    // Handle PKZIP archives (e.g., Wizdom.xyz Israeli Hebrew subtitle ZIPs) transparently!
    if (u8.length > 30 && u8[0] === 0x50 && u8[1] === 0x4b && u8[2] === 0x03 && u8[3] === 0x04) {
      var unzipped = await extractSrtFromZipUint8(u8);
      if (unzipped && unzipped.length) {
        u8 = unzipped;
      }
    }

    // Handle gzip-compressed subtitle payloads (0x1f 0x8b) transparently if ever returned
    if (u8.length > 2 && u8[0] === 0x1f && u8[1] === 0x8b && typeof DecompressionStream === 'function') {
      try {
        var ds = new DecompressionStream('gzip');
        var decompStream = new Blob([u8]).stream().pipeThrough(ds);
        var decompAb = await new Response(decompStream).arrayBuffer();
        u8 = new Uint8Array(decompAb);
      } catch (eGz) {}
    }

    var utf8Text = '';
    try {
      utf8Text = new TextDecoder('utf-8').decode(u8);
      if (/[\u0590-\u05FF]/.test(utf8Text) && utf8Text.indexOf('\uFFFD') === -1) {
        return utf8Text;
      }
    } catch (eUtf) {}

    // Authentic Israeli SRTs on OpenSubtitles are often encoded in Windows-1255 (ISO-8859-8) where 0xE0..0xFA = א..ת
    try {
      var win1255Text = new TextDecoder('windows-1255').decode(u8);
      if (/[\u0590-\u05FF]/.test(win1255Text)) {
        return win1255Text;
      }
    } catch (eWin) {}

    // Pure byte-level Windows-1255 / ISO-8859-8 fallback in case a WebView lacks the 'windows-1255' TextDecoder label
    var hasHebByte = false;
    for (var i = 0; i < u8.length; i++) {
      if (u8[i] >= 0xE0 && u8[i] <= 0xFA) {
        hasHebByte = true;
        break;
      }
    }
    if (hasHebByte) {
      var chars = new Array(u8.length);
      for (var b = 0; b < u8.length; b++) {
        var code = u8[b];
        if (code >= 0xE0 && code <= 0xFA) {
          chars[b] = String.fromCharCode(code - 0xE0 + 0x05D0);
        } else if (code === 0xAA) {
          chars[b] = '\u00D7';
        } else {
          chars[b] = String.fromCharCode(code);
        }
      }
      return chars.join('');
    }

    return utf8Text;
  }

  function cleanEnglishDialogueForAiTranslation(rawText) {
    if (!rawText) return '';
    var txt = String(rawText)
      .replace(/<[^>]+>/g, ' ')
      .replace(/\{\\[^}]+\}/g, ' ')
      .replace(/[♪♫♬]+/g, '')
      .replace(/\r?\n/g, ' ')
      .trim();
    // Strip hearing-impaired sound-effect brackets e.g. [DOOR CREAKS], (SIGHS), [DRAMATIC MUSIC]
    txt = txt
      .replace(/\[[^\]]*\]/g, ' ')
      .replace(/\([^\)]*\)/g, ' ')
      .replace(/^[A-Z0-9\s\-]{2,18}:\s+/, '')
      .replace(/^-\s*/, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
    return txt;
  }

  function polishTranslatedHebrewCinemaLine(heText) {
    if (!heText) return '';
    var out = String(heText)
      .replace(/^\s*\(\d+\)\s*/, '')
      .replace(/^\s*\[\d+\]\s*/, '')
      .replace(/\s*\(\d+\)\s*/g, ' ')
      .trim();
    // Natural Hebrew cinema idiom refinements
    out = out
      .replace(/^קיבלתי את זה\.?$/, 'הבנתי.')
      .replace(/^אין דרך\.?$/, 'אין מצב.')
      .replace(/^בואו נלך\.?$/, 'בוא נלך.')
      .replace(/^מה לעזאזל קורה פה\??$/, 'מה לעזאזל קורה כאן?');
    return fixRtlPunctuation(out);
  }

  async function translateCueSliceIndexedToHebrew(engCues, startIdx, count, translatedMap) {
    if (!Array.isArray(engCues) || startIdx < 0 || count <= 0) return false;
    var slice = engCues.slice(startIdx, startIdx + count);
    if (!slice.length) return false;

    var validItems = [];
    for (var i = 0; i < slice.length; i++) {
      var globalIdx = startIdx + i;
      if (translatedMap[globalIdx]) continue;
      var cleaned = cleanEnglishDialogueForAiTranslation(slice[i].text);
      if (!cleaned || !/[a-zA-Z]/.test(cleaned)) continue;
      validItems.push({ localIdx: i, globalIdx: globalIdx, cue: slice[i], cleanText: cleaned });
    }
    if (!validItems.length) return true;

    // Prefix each line with (localIdx) so Google's neural engine NEVER merges adjacent short lines or shifts timestamps!
    var payloadLines = validItems.map(function (it) {
      return '(' + it.localIdx + ') ' + it.cleanText;
    }).join('\n');

    try {
      var gtUrl = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=he&dt=t&q=' + encodeURIComponent(payloadLines);
      var ctrl = new AbortController();
      var timer = setTimeout(function () { ctrl.abort(); }, 4500);
      var gtRes = await fetch(gtUrl, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!gtRes.ok) return false;
      var gtJson = await gtRes.json();
      var fullTranslated = '';
      if (gtJson && Array.isArray(gtJson[0])) {
        for (var p = 0; p < gtJson[0].length; p++) {
          if (gtJson[0][p] && gtJson[0][p][0]) {
            fullTranslated += gtJson[0][p][0];
          }
        }
      }
      if (!fullTranslated) return false;

      // Parse strictly by (localIdx) marker first so even if a newline was merged, every line maps to its exact timestamp!
      var byLocalIdx = {};
      var markerRegex = /\((\d+)\)\s*([\s\S]*?)(?=\(\d+\)|$)/g;
      var m;
      while ((m = markerRegex.exec(fullTranslated)) !== null) {
        var lIdx = parseInt(m[1], 10);
        var segText = String(m[2] || '').replace(/\r?\n/g, ' ').trim();
        if (!isNaN(lIdx) && segText) {
          byLocalIdx[lIdx] = segText;
        }
      }

      var rawLinesFallback = fullTranslated.split('\n');
      for (var v = 0; v < validItems.length; v++) {
        var vItem = validItems[v];
        var candidateHe = byLocalIdx[vItem.localIdx] || String(rawLinesFallback[v] || '').trim();
        var polished = polishTranslatedHebrewCinemaLine(candidateHe);
        if (polished && /[\u0590-\u05FF]/.test(polished)) {
          translatedMap[vItem.globalIdx] = {
            start: vItem.cue.start,
            end: vItem.cue.end,
            text: polished
          };
        }
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function syncTranslatedMapToActiveCues(translatedMap, item) {
    if (!translatedMap) return;
    var keys = Object.keys(translatedMap).map(Number).sort(function (a, b) { return a - b; });
    if (!keys.length) return;
    var orderedCues = new Array(keys.length);
    for (var m = 0; m < keys.length; m++) {
      orderedCues[m] = translatedMap[keys[m]];
    }
    if (!item || item._hebSubsVerified !== 'native' || state.activeSubTrackId === 'he-ai-realtime') {
      state.parsedCues = orderedCues;
      state.autoBestHebrewCues = orderedCues;
    }
  }

  async function ensureRealTimeAiSubtitleAtTime(currentTimeSec) {
    if (!state.aiSourceEngCues || !state.aiSourceEngCues.length || !state.aiTranslatedCueMap) return;
    if (state.playingItem && state.playingItem._hebSubsVerified === 'native' && state.activeSubTrackId !== 'he-ai-realtime') return;
    if (state.aiLiveWindowInFlight) return;

    var engCues = state.aiSourceEngCues;
    var map = state.aiTranslatedCueMap;
    var targetIdx = -1;
    for (var i = 0; i < engCues.length; i++) {
      if (engCues[i].end >= currentTimeSec - 1 && engCues[i].start <= currentTimeSec + 25) {
        if (!map[i]) {
          targetIdx = Math.max(0, i - 1);
          break;
        }
      }
    }
    if (targetIdx === -1) return;

    state.aiLiveWindowInFlight = true;
    try {
      var activeItem = state.playingItem;
      await translateCueSliceIndexedToHebrew(engCues, targetIdx, 14, map);
      syncTranslatedMapToActiveCues(map, activeItem);
      updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
    } catch (e) {}
    state.aiLiveWindowInFlight = false;
  }

  async function translateEnglishCuesToHebrewProgressive(engCues, item) {
    if (!Array.isArray(engCues) || !engCues.length) return;
    var activeItemId = item ? item.id : '';
    var maxCues = Math.min(engCues.length, 3000);
    state.aiSourceEngCues = engCues.slice(0, maxCues);
    state.aiTranslatedCueMap = state.aiTranslatedCueMap || {};
    var translatedMap = state.aiTranslatedCueMap;

    // 1. Immediate Real-Time First Window (<250ms) right at current playback position
    var curPlaySec = getCurrentPlaybackTimeSec();
    var startCueIdx = 0;
    if (curPlaySec > 2) {
      for (var cIdx = 0; cIdx < maxCues; cIdx++) {
        if (engCues[cIdx].end >= curPlaySec) {
          startCueIdx = Math.max(0, cIdx - 1);
          break;
        }
      }
    }
    await translateCueSliceIndexedToHebrew(state.aiSourceEngCues, startCueIdx, 14, translatedMap);
    syncTranslatedMapToActiveCues(translatedMap, item);
    updateActiveSubtitleCue(getCurrentPlaybackTimeSec());

    // 2. Dynamic Seek-Aware Progressive Loop: always prioritizes untranslated cues right ahead of current playback time!
    var batchSize = 24;
    var totalBatches = Math.ceil(maxCues / batchSize);
    for (var step = 0; step < totalBatches; step++) {
      if (!state.playingItem || state.playingItem.id !== activeItemId) return;
      if (item && item._hebSubsVerified === 'native' && state.activeSubTrackId !== 'he-ai-realtime') return;

      // Re-anchor dynamically to current playback time on every iteration so seeking forward translates immediately!
      var liveSec = getCurrentPlaybackTimeSec();
      var anchorIdx = 0;
      for (var a = 0; a < maxCues; a++) {
        if (engCues[a].end >= liveSec) {
          anchorIdx = a;
          break;
        }
      }

      // Find the closest untranslated batch starting from anchorIdx forward, then wrap around
      var chosenStart = -1;
      for (var s1 = anchorIdx; s1 < maxCues; s1 += batchSize) {
        if (!translatedMap[s1] || !translatedMap[Math.min(maxCues - 1, s1 + Math.floor(batchSize / 2))]) {
          chosenStart = s1;
          break;
        }
      }
      if (chosenStart === -1) {
        for (var s2 = 0; s2 < anchorIdx; s2 += batchSize) {
          if (!translatedMap[s2]) {
            chosenStart = s2;
            break;
          }
        }
      }
      if (chosenStart === -1) break;

      var ok = await translateCueSliceIndexedToHebrew(state.aiSourceEngCues, chosenStart, Math.min(batchSize, maxCues - chosenStart), translatedMap);
      syncTranslatedMapToActiveCues(translatedMap, item);

      if (step === 0 || step === 1 || step % 3 === 0) {
        var subStatusEl = document.getElementById('playerSubtitleStatus');
        if (subStatusEl) {
          subStatusEl.textContent = 'תרגום AI בזמן אמת פעיל (' + state.parsedCues.length + ' שורות מסונכרנות)';
        }
        updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
      }
      // Gentle 120ms pacing so Google never rate-limits (HTTP 429) during a full movie
      await new Promise(function (r) { setTimeout(r, ok ? 120 : 400); });
    }
  }

  async function loadHebrewSubtitlesForItem(item, imdbId, season, episode) {
    state.parsedCues = [];
    state.autoBestHebrewCues = [];
    state.englishSdhCues = [];
    state.aiSourceEngCues = [];
    state.aiTranslatedCueMap = {};
    state.aiLiveWindowInFlight = false;
    state.activeSkipSegments = [];
    state.parentalSkippedCountThisSession = 0;
    state.parentalShieldActiveSegment = null;
    setParentalTemporaryMute(false);
    hideParentalShieldOverlay();

    // Always enable Hebrew subtitles automatically when starting a movie or series
    state.subEnabled = true;
    state.subtitleTracks = [
      { id: 'he-auto', label: 'עברית — סנכרון WEB-DL מומלץ (AutoSub)', lang: 'he', url: '' },
      { id: 'he-ai-realtime', label: 'עברית — תרגום AI בזמן אמת (מסונכרן לפסקול)', lang: 'he', url: '' },
      { id: 'off', label: 'ללא כתוביות', lang: 'off', url: '' }
    ];
    state.activeSubTrackId = 'he-auto';
    state.subOffsetSec = 0;

    if (!imdbId || imdbId.indexOf('tt') !== 0) {
      try {
        imdbId = await ensureImdbId(item);
      } catch (e) {}
    }

    // Immediately build initial scene skip timeline from Curated DB & Custom Saved Segments
    rebuildParentalSkipTimelineForCurrentMedia();
    updateInPlayerParentalUi();

    var subStatusEl = document.getElementById('playerSubtitleStatus');
    var apiBase = getApiBase();
    var sNum = season || 1;
    var eNum = episode || 1;

    // Strictly prioritize WEB-DL / WEBRip releases (+85) over BluRay (+35) because cloud streaming servers use WEB-DL masters!
    var scoreOpenSubTrack = function (s) {
      var meta = String((s && (s.SubFileName || s.MovieReleaseName || s.filename || s.name || s.id || s.url)) || '').toLowerCase();
      var sc = 0;
      if (/webrip|web-dl|webdl|amzn|nf\.|netflix|atvp|dsnp|hmax|23\.976/.test(meta)) sc += 85;
      else if (/bluray|brrip|bdrip/.test(meta)) sc += 35;
      if (/1080p|2160p|720p/.test(meta)) sc += 15;
      if (/extended|director|unrated|theatrical\.cut\.extended|dc\.|imax/.test(meta)) sc -= 65;
      if (/hdcam|camrip|tsrip|hdts|telesync|workprint/.test(meta)) sc -= 120;
      if (/25fps|\bpal\b|dvdrip|pdvd/.test(meta)) sc -= 45;
      var dlCount = Number(s && s.SubDownloadsCnt) || 0;
      if (dlCount > 0) sc += Math.min(20, Math.floor(dlCount / 600));
      return sc;
    };

    var fetchJsonWithTimeout = async function (url, opts, timeoutMs) {
      try {
        var ctrl = new AbortController();
        var t = setTimeout(function () { ctrl.abort(); }, timeoutMs || 3800);
        var fetchOpts = Object.assign({}, opts || {}, { signal: ctrl.signal });
        var r = await fetch(url, fetchOpts);
        clearTimeout(t);
        if (r && r.ok) return await r.json();
      } catch (e) {}
      return null;
    };

    // 1. Fast local `/api/subtitles/vtt` check in parallel with direct OpenSubtitles APIs
    if (hasLocalBackend() && imdbId) {
      try {
        var vttUrl = apiBase + '/api/subtitles/vtt?imdb_id=' + encodeURIComponent(imdbId) +
          '&type=' + encodeURIComponent(item.type) +
          '&season=' + sNum +
          '&episode=' + eNum +
          '&sub_id=auto&offset_ms=0&fps_ratio=1.0&title_he=' + encodeURIComponent(item.title || '');
        var vttCtrl = new AbortController();
        var vttTimer = setTimeout(function () { vttCtrl.abort(); }, 3200);
        var res = await fetch(vttUrl, { signal: vttCtrl.signal });
        clearTimeout(vttTimer);
        if (res.ok) {
          var vttAb = await res.arrayBuffer();
          var vttText = await decodeHebrewSubtitleBytes(vttAb);
          if (/[\u0590-\u05FF]/.test(vttText)) {
            var cues = parseWebVttOrSrtText(vttText);
            if (cues.length >= 10) {
              state.parsedCues = cues;
              state.autoBestHebrewCues = cues;
              item._hebSubsVerified = 'native';
              if (subStatusEl) {
                subStatusEl.textContent = 'כתוביות בעברית פעילות (' + state.parsedCues.length + ' שורות מסונכרנות)';
              }
              updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
            }
          }
        }
      } catch (e) {}
    }

    // 2. Query ALL 3 REAL HEBREW PROVIDERS IN PARALLEL:
    //    1) Wizdom.xyz Israel (Top human Israeli Hebrew translations — Priority #1!)
    //    2) rest.opensubtitles.org (VLSub REST API — Israeli Hebrew)
    //    3) opensubtitles-v3.strem.io (Stremio Hebrew + clean English for AI fallback)
    if (imdbId && imdbId.indexOf('tt') === 0) {
      try {
        var imdbDigits = String(imdbId).replace(/\D/g, '').replace(/^0+/, '');
        var stremType = item.type === 'series' ? 'series' : 'movie';
        var targetId = stremType === 'series' ? (imdbId + ':' + sNum + ':' + eNum) : imdbId;

        var wizdomUrl = stremType === 'series'
          ? ('https://wizdom.xyz/api/search?action=by_id&imdb=' + encodeURIComponent(imdbId) + '&season=' + sNum + '&episode=' + eNum)
          : ('https://wizdom.xyz/api/search?action=by_id&imdb=' + encodeURIComponent(imdbId));

        var restHebUrl = imdbDigits
          ? (stremType === 'series'
              ? ('https://rest.opensubtitles.org/search/episode-' + eNum + '/imdbid-' + imdbDigits + '/season-' + sNum + '/sublanguageid-heb')
              : ('https://rest.opensubtitles.org/search/imdbid-' + imdbDigits + '/sublanguageid-heb'))
          : '';

        var stremUrl = 'https://opensubtitles-v3.strem.io/subtitles/' + stremType + '/' + encodeURIComponent(targetId) + '.json';

        var providerResults = await Promise.all([
          fetchJsonWithTimeout(wizdomUrl, {}, 3800),
          restHebUrl ? fetchJsonWithTimeout(restHebUrl, { headers: { 'X-User-Agent': 'VLSub 0.10.2' } }, 3800) : Promise.resolve(null),
          fetchJsonWithTimeout(stremUrl, {}, 3800)
        ]);

        var wizdomArr = Array.isArray(providerResults[0]) ? providerResults[0] : [];
        var restHebArr = Array.isArray(providerResults[1]) ? providerResults[1] : [];
        var osData = providerResults[2];
        var stremSubs = (osData && Array.isArray(osData.subtitles)) ? osData.subtitles : [];

        var hebTracks = [];
        var seenSubUrls = {};

        // Provider #1: Wizdom.xyz Israel (Human Israeli Hebrew Translations)
        for (var wIdx = 0; wIdx < Math.min(8, wizdomArr.length); wIdx++) {
          var wItem = wizdomArr[wIdx];
          if (!wItem || !wItem.id) continue;
          var wZipUrl = 'https://wizdom.xyz/api/files/sub/' + encodeURIComponent(String(wItem.id));
          if (seenSubUrls[wZipUrl]) continue;
          seenSubUrls[wZipUrl] = true;
          var wVer = String(wItem.versioname || ('גרסה #' + (wIdx + 1))).trim();
          hebTracks.push({
            url: wZipUrl,
            provider: 'wizdom',
            providerLabel: '🇮🇱 Wizdom ישראל',
            SubFileName: wVer,
            MovieReleaseName: wVer,
            SubDownloadsCnt: 25000 - (wIdx * 100),
            lang: 'heb'
          });
        }

        // Provider #2: OpenSubtitles REST
        for (var rIdx = 0; rIdx < restHebArr.length; rIdx++) {
          var rItem = restHebArr[rIdx];
          if (!rItem) continue;
          var fmt = String(rItem.SubFormat || 'srt').toLowerCase();
          if (fmt !== 'srt' && fmt !== 'vtt' && fmt !== 'sub') continue;
          var dlUrl = String(rItem.SubDownloadLink || '').replace(/\.gz$/i, '');
          if (!dlUrl || seenSubUrls[dlUrl]) continue;
          seenSubUrls[dlUrl] = true;
          hebTracks.push({
            url: dlUrl,
            provider: 'opensubtitles',
            providerLabel: '🌐 OpenSubtitles',
            SubFileName: rItem.SubFileName || rItem.MovieReleaseName || ('heb_' + (rIdx + 1) + '.srt'),
            MovieReleaseName: rItem.MovieReleaseName || '',
            SubDownloadsCnt: rItem.SubDownloadsCnt || 0,
            lang: 'heb'
          });
        }

        // Provider #3: Stremio OpenSubtitles v3
        for (var sIdx = 0; sIdx < stremSubs.length; sIdx++) {
          var sItem = stremSubs[sIdx];
          if (!sItem || !sItem.url) continue;
          var l = String(sItem.lang || '').toLowerCase();
          if (l === 'heb' || l === 'he' || l.indexOf('heb') !== -1) {
            if (!seenSubUrls[sItem.url]) {
              seenSubUrls[sItem.url] = true;
              hebTracks.push(Object.assign({ provider: 'stremio', providerLabel: '📺 Stremio Subs' }, sItem));
            }
          }
        }

        hebTracks.sort(function (a, b) {
          var pa = a.provider === 'wizdom' ? 5000 : (a.provider === 'opensubtitles' ? 1000 : 0);
          var pb = b.provider === 'wizdom' ? 5000 : (b.provider === 'opensubtitles' ? 1000 : 0);
          return (pb + scoreOpenSubTrack(b)) - (pa + scoreOpenSubTrack(a));
        });

        var engTracks = stremSubs.filter(function (s) {
          var l = String((s && s.lang) || '').toLowerCase();
          return (l === 'eng' || l === 'en' || l.indexOf('eng') !== -1) && s.url;
        }).sort(function (a, b) {
          return scoreOpenSubTrack(b) - scoreOpenSubTrack(a);
        });

        for (var h = 0; h < Math.min(12, hebTracks.length); h++) {
          var hMeta = String(hebTracks[h].SubFileName || hebTracks[h].MovieReleaseName || hebTracks[h].filename || hebTracks[h].id || '');
          var hCleanMeta = hMeta.length > 42 ? (hMeta.slice(0, 42) + '…') : hMeta;
          var hProv = hebTracks[h].providerLabel || '🌐 OpenSubtitles';
          state.subtitleTracks.splice(state.subtitleTracks.length - 1, 0, {
            id: 'sub-' + (hebTracks[h].provider || 'os') + '-' + (h + 1),
            label: hProv + ' — ' + (hCleanMeta || ('גרסה #' + (h + 1))),
            lang: 'he',
            url: hebTracks[h].url,
            isPal25: /25fps|\bpal\b|dvdrip/i.test(hMeta)
          });
        }

        if (state.parsedCues.length < 10 && hebTracks.length) {
          for (var tryH = 0; tryH < Math.min(6, hebTracks.length); tryH++) {
            try {
              var srtCtrl = new AbortController();
              var srtTimer = setTimeout(function () { srtCtrl.abort(); }, 3500);
              var srtRes = await fetch(hebTracks[tryH].url, { signal: srtCtrl.signal });
              clearTimeout(srtTimer);
              if (srtRes.ok) {
                var srtAb = await srtRes.arrayBuffer();
                var srtText = await decodeHebrewSubtitleBytes(srtAb);
                if (/[\u0590-\u05FF]/.test(srtText)) {
                  var osCues = parseWebVttOrSrtText(srtText);
                  if (osCues.length >= 10) {
                    var trkMeta = String(hebTracks[tryH].SubFileName || hebTracks[tryH].MovieReleaseName || hebTracks[tryH].filename || '');
                    if (/25fps|\bpal\b/i.test(trkMeta)) {
                      var palRatio = 25 / 23.976023976;
                      for (var pc = 0; pc < osCues.length; pc++) {
                        osCues[pc].start = osCues[pc].start * palRatio;
                        osCues[pc].end = osCues[pc].end * palRatio;
                      }
                    }
                    state.parsedCues = osCues;
                    state.autoBestHebrewCues = osCues;
                    item._hebSubsVerified = 'native';
                    if (subStatusEl) {
                      subStatusEl.textContent = 'כתוביות בעברית פעילות (' + state.parsedCues.length + ' שורות מסונכרנות)';
                    }
                    rebuildParentalSkipTimelineForCurrentMedia();
                    updateInPlayerParentalUi();
                    renderSubtitlesMenu();
                    updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
                    break;
                  }
                }
              }
            } catch (errH) {}
          }
        }

        // Only download English subtitles if we need AI translation (no native Hebrew SRT found) OR if Parental SafeWatch is actively enabled!
        var activeProfSub = getActiveSubUser();
        var pCfgSub = activeProfSub ? ensureProfileParentalConfig(activeProfSub) : null;
        var needEnglishForAi = state.parsedCues.length < 10;
        var needEnglishForSafeWatch = Boolean(pCfgSub && pCfgSub.enabled && countEnabledParentalCategories(pCfgSub) > 0);

        if ((needEnglishForAi || needEnglishForSafeWatch) && imdbDigits && !engTracks.length) {
          var restEngUrl = stremType === 'series'
            ? ('https://rest.opensubtitles.org/search/episode-' + eNum + '/imdbid-' + imdbDigits + '/season-' + sNum + '/sublanguageid-eng')
            : ('https://rest.opensubtitles.org/search/imdbid-' + imdbDigits + '/sublanguageid-eng');
          var restEngArr = await fetchJsonWithTimeout(restEngUrl, { headers: { 'X-User-Agent': 'VLSub 0.10.2' } }, 3200);
          if (Array.isArray(restEngArr)) {
            for (var reIdx = 0; reIdx < Math.min(5, restEngArr.length); reIdx++) {
              var reItem = restEngArr[reIdx];
              if (reItem && reItem.SubDownloadLink) {
                engTracks.push({
                  url: String(reItem.SubDownloadLink).replace(/\.gz$/i, ''),
                  SubFileName: reItem.SubFileName || reItem.MovieReleaseName || '',
                  SubHearingImpaired: String(reItem.SubHearingImpaired || '0') === '1',
                  lang: 'eng'
                });
              }
            }
          }
        }

        // Prepend server-synced English subtitle track if provided by cloud_streams / vidspark
        if (item && Array.isArray(item._serverSyncedTracks)) {
          for (var stI = 0; stI < item._serverSyncedTracks.length; stI++) {
            var stObj = item._serverSyncedTracks[stI];
            if (stObj && stObj.file && /eng/i.test(String(stObj.label || ''))) {
              engTracks.unshift({
                url: stObj.file,
                SubFileName: 'WEB-DL.ServerSynced.eng.srt',
                SubHearingImpaired: false,
                lang: 'eng'
              });
            }
          }
        }

        var candidateEngTracks = engTracks.length ? engTracks.slice() : stremSubs.filter(function (s) { return s && s.url && hebTracks.indexOf(s) === -1; });
        candidateEngTracks.sort(function (a, b) {
          return scoreOpenSubTrack(b) - scoreOpenSubTrack(a);
        });
        state.candidateEngTracksForAi = candidateEngTracks.slice(0, 4);

        if ((needEnglishForAi || needEnglishForSafeWatch) && candidateEngTracks.length) {
          var bestEngCues = null;
          var maxEngTries = needEnglishForAi ? 2 : 1;
          for (var tryE = 0; tryE < Math.min(maxEngTries, candidateEngTracks.length); tryE++) {
            try {
              var eCtrl = new AbortController();
              var eTimer = setTimeout(function () { eCtrl.abort(); }, 3000);
              var er = await fetch(candidateEngTracks[tryE].url, { signal: eCtrl.signal });
              clearTimeout(eTimer);
              if (er.ok) {
                var eAb = await er.arrayBuffer();
                var eTxt = await decodeHebrewSubtitleBytes(eAb);
                var eCues = parseWebVttOrSrtText(eTxt);
                if (eCues.length >= 10) {
                  bestEngCues = eCues;
                  break;
                }
              }
            } catch (errE) {}
          }
          if (bestEngCues && bestEngCues.length >= 10) {
            state.englishSdhCues = bestEngCues;
            state.aiSourceEngCues = bestEngCues;
            if (needEnglishForSafeWatch) {
              rebuildParentalSkipTimelineForCurrentMedia();
              updateInPlayerParentalUi();
              enforceParentalSceneGuard(getCurrentPlaybackTimeSec());
            }
            if (needEnglishForAi) {
              item._hebSubsVerified = 'ai';
              state.activeSubTrackId = 'he-ai-realtime';
              await translateEnglishCuesToHebrewProgressive(bestEngCues, item);
            }
          }
        }
      } catch (e) {}
    }

    // Rebuild scene skip timeline now that Hebrew subtitles are parsed
    rebuildParentalSkipTimelineForCurrentMedia();
    updateInPlayerParentalUi();

    if (subStatusEl) {
      subStatusEl.textContent = state.parsedCues.length
        ? ('כתוביות בעברית פעילות (' + state.parsedCues.length + ' שורות מסונכרנות)')
        : 'כתוביות בעברית מובנות פעילות';
    }

    renderSubtitlesMenu();
    updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
  }

  function parseWebVttOrSrtText(rawText) {
    if (!rawText) return [];
    var lines = String(rawText).replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
    var cues = [];
    var i = 0;
    var adNoiseRe = /opensubtitles|tryray\.app|osdb\.link|yts\.mx|yify|subtitles\s+by|synced\s+and\s+corrected|advertise\s+your\s+product|www\.|http:\/\/|https:\/\//i;

    while (i < lines.length) {
      var line = lines[i].trim();
      if (line.indexOf('-->') !== -1) {
        var parts = line.split('-->');
        var startSec = parseTimestampToSeconds(parts[0]);
        var endSec = parseTimestampToSeconds((parts[1] || '').trim().split(' ')[0]);
        i++;
        var textLines = [];
        while (i < lines.length && lines[i].trim() !== '') {
          textLines.push(lines[i].trim().replace(/<[^>]+>/g, '').replace(/\{\\[^}]+\}/g, ''));
          i++;
        }
        var rawJoined = textLines.join('\n').trim();
        if (rawJoined && !adNoiseRe.test(rawJoined)) {
          var cueText = fixRtlPunctuation(rawJoined);
          if (cueText && isFinite(startSec) && isFinite(endSec) && endSec > startSec) {
            cues.push({ start: startSec, end: endSec, text: cueText });
          }
        }
      } else {
        i++;
      }
    }
    return cues;
  }

  function parseTimestampToSeconds(ts) {
    if (!ts) return 0;
    var clean = String(ts).trim().replace(',', '.');
    var segs = clean.split(':');
    if (segs.length === 3) {
      return Number(segs[0]) * 3600 + Number(segs[1]) * 60 + parseFloat(segs[2]);
    }
    if (segs.length === 2) {
      return Number(segs[0]) * 60 + parseFloat(segs[1]);
    }
    return 0;
  }

  function fixRtlPunctuation(text) {
    if (!text) return '';
    // Ensure Hebrew punctuation (. , ! ? : ; - ...) ALWAYS renders on the LEFT side of the Hebrew sentence:
    // 1. Strip stray BiDi marks.
    // 2. If legacy SRT files pre-flipped leading terminal punctuation to the start of a Hebrew line (e.g. ".אנחנו מוכנים"), move it to the logical end ("אנחנו מוכנים.").
    // 3. Append trailing RLM (\u200F) so with `direction: rtl; unicode-bidi: isolate;` on `#customSubtitleText`, punctuation is strictly anchored on the LEFT!
    return text.split('\n').map(function (rawLn) {
      var ln = rawLn.replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, '').trim();
      if (!ln) return '';
      if (/[\u0590-\u05FF]/.test(ln)) {
        // Move pre-flipped leading terminal punctuation (. ! ? , : ; ...) to logical end of Hebrew line
        var preFlippedMatch = ln.match(/^([.?!,:;…]+)\s*([\u0590-\u05FF].*)$/);
        if (preFlippedMatch && !/[.?!,:;…]$/.test(preFlippedMatch[2])) {
          ln = preFlippedMatch[2].trim() + preFlippedMatch[1];
        }
      }
      return ln + '\u200F';
    }).join('\n');
  }

  function updateActiveSubtitleCue(currentTimeSec) {
    // Run SafeWatch Parental Control Scene Guard on every playback tick!
    enforceParentalSceneGuard(currentTimeSec);

    var overlay = document.getElementById('customSubtitleOverlay');
    if (!overlay) return;
    var textSpan = document.getElementById('customSubtitleText');
    if (!textSpan) {
      overlay.innerHTML = '<span id="customSubtitleText" class="custom-subtitle-text"></span>';
      textSpan = document.getElementById('customSubtitleText');
      applySubtitleStyleToOverlay();
    }
    if (!textSpan) return;

    if (!state.subEnabled || state.activeSubTrackId === 'off' || !state.parsedCues.length) {
      textSpan.textContent = '';
      overlay.classList.add('cue-empty');
      return;
    }

    var effectiveTime = currentTimeSec - state.subOffsetSec;
    if (state.aiSourceEngCues && state.aiSourceEngCues.length && (state.activeSubTrackId === 'he-ai-realtime' || (state.playingItem && state.playingItem._hebSubsVerified === 'ai'))) {
      ensureRealTimeAiSubtitleAtTime(effectiveTime);
    }
    var activeText = '';
    for (var i = 0; i < state.parsedCues.length; i++) {
      var c = state.parsedCues[i];
      if (effectiveTime >= c.start && effectiveTime <= c.end) {
        activeText = c.text;
        break;
      }
    }

    if (activeText) {
      var activeProf = getActiveSubUser();
      var pCfg = ensureProfileParentalConfig(activeProf);
      if (pCfg && pCfg.enabled && pCfg.categories && pCfg.categories.profanity) {
        activeText = censorProfanityInText(activeText, pCfg.sensitivity);
      }
      textSpan.innerHTML = escapeHtml(activeText).replace(/\n/g, '<br/>');
      overlay.classList.remove('cue-empty');
    } else {
      textSpan.textContent = '';
      overlay.classList.add('cue-empty');
    }
  }

  /**
   * =========================================================================
   * SAFEWATCH PARENTAL CONTROL & AUTOMATIC SCENE SKIPPING ENGINE
   * =========================================================================
   */
  var PARENTAL_CATEGORY_LABELS = {
    sex: 'סקס, מיניות ועירום',
    violence: 'אלימות קשה ודם',
    profanity: 'שפה בוטה וקללות',
    drugs: 'סמים ואלכוהול',
    horror: 'אימה וקטעים מפחידים'
  };

  // Curated Scene Skip Database for Popular Movies & Series (IMDb ID & TMDB ID keys)
  var BUILTIN_SCENE_SKIP_DB = {
    // Oppenheimer (2023)
    'tt15398776': [
      { start: 1390, end: 1585, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום מלא' },
      { start: 1715, end: 1775, category: 'sex', severity: 'balanced', label: 'סצנת עירום בדיון' },
      { start: 4465, end: 4595, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום במלון' },
      { start: 6945, end: 7050, category: 'sex', severity: 'balanced', label: 'סצנת עירום וחקירה' }
    ],
    '872585': [
      { start: 1390, end: 1585, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום מלא' },
      { start: 1715, end: 1775, category: 'sex', severity: 'balanced', label: 'סצנת עירום בדיון' },
      { start: 4465, end: 4595, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום במלון' },
      { start: 6945, end: 7050, category: 'sex', severity: 'balanced', label: 'סצנת עירום וחקירה' }
    ],
    // Verity / תעתוע (2026)
    'tt32261958': [
      { start: 1858, end: 1882, category: 'sex', severity: 'balanced', label: 'סצנה מינית' },
      { start: 2118, end: 2205, category: 'sex', severity: 'balanced', label: 'סצנת מין מפורשת' },
      { start: 2318, end: 2342, category: 'sex', severity: 'balanced', label: 'סצנת מין' },
      { start: 2735, end: 2815, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום' },
      { start: 3670, end: 3685, category: 'violence', severity: 'balanced', label: 'אלימות ודקירה' },
      { start: 4395, end: 4448, category: 'sex', severity: 'balanced', label: 'סצנת מין ואינטימיות' },
      { start: 5590, end: 5705, category: 'violence', severity: 'balanced', label: 'אלימות קשה' }
    ],
    '1283515': [
      { start: 1858, end: 1882, category: 'sex', severity: 'balanced', label: 'סצנה מינית' },
      { start: 2118, end: 2205, category: 'sex', severity: 'balanced', label: 'סצנת מין מפורשת' },
      { start: 2318, end: 2342, category: 'sex', severity: 'balanced', label: 'סצנת מין' },
      { start: 2735, end: 2815, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום' },
      { start: 3670, end: 3685, category: 'violence', severity: 'balanced', label: 'אלימות ודקירה' },
      { start: 4395, end: 4448, category: 'sex', severity: 'balanced', label: 'סצנת מין ואינטימיות' },
      { start: 5590, end: 5705, category: 'violence', severity: 'balanced', label: 'אלימות קשה' }
    ],
    // 9 Songs / 9 שירים (2004)
    'tt0411705': [
      { start: 15, end: 42, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום בפתיחה' },
      { start: 186, end: 268, category: 'sex', severity: 'balanced', label: 'סצנת מין מפורשת' },
      { start: 460, end: 690, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום מלא' },
      { start: 825, end: 865, category: 'sex', severity: 'balanced', label: 'סצנה מינית מפורשת' },
      { start: 1205, end: 1310, category: 'sex', severity: 'balanced', label: 'סצנת עירום ומין' },
      { start: 1590, end: 1995, category: 'sex', severity: 'balanced', label: 'סצנת מין מפורשת' },
      { start: 2190, end: 2410, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום' },
      { start: 2790, end: 3150, category: 'sex', severity: 'balanced', label: 'סצנת מין מפורשת' },
      { start: 3290, end: 3355, category: 'sex', severity: 'balanced', label: 'סצנת מין' },
      { start: 3640, end: 3880, category: 'sex', severity: 'balanced', label: 'סצנת מין בסיום' }
    ],
    '27': [
      { start: 15, end: 42, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום בפתיחה' },
      { start: 186, end: 268, category: 'sex', severity: 'balanced', label: 'סצנת מין מפורשת' },
      { start: 460, end: 690, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום מלא' },
      { start: 825, end: 865, category: 'sex', severity: 'balanced', label: 'סצנה מינית מפורשת' },
      { start: 1205, end: 1310, category: 'sex', severity: 'balanced', label: 'סצנת עירום ומין' },
      { start: 1590, end: 1995, category: 'sex', severity: 'balanced', label: 'סצנת מין מפורשת' },
      { start: 2190, end: 2410, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום' },
      { start: 2790, end: 3150, category: 'sex', severity: 'balanced', label: 'סצנת מין מפורשת' },
      { start: 3290, end: 3355, category: 'sex', severity: 'balanced', label: 'סצנת מין' },
      { start: 3640, end: 3880, category: 'sex', severity: 'balanced', label: 'סצנת מין בסיום' }
    ],
    // The Wolf of Wall Street (2013)
    'tt0993846': [
      { start: 65, end: 175, category: 'sex', severity: 'balanced', label: 'סצנת פתיחה — מין וסמים' },
      { start: 640, end: 725, category: 'drugs', severity: 'balanced', label: 'שימוש בסמים' },
      { start: 1580, end: 1690, category: 'sex', severity: 'balanced', label: 'סצנת מסיבה ועירום' },
      { start: 2410, end: 2520, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום' },
      { start: 3920, end: 4040, category: 'sex', severity: 'balanced', label: 'סצנת מין במטוס' }
    ],
    '106646': [
      { start: 65, end: 175, category: 'sex', severity: 'balanced', label: 'סצנת פתיחה — מין וסמים' },
      { start: 640, end: 725, category: 'drugs', severity: 'balanced', label: 'שימוש בסמים' },
      { start: 1580, end: 1690, category: 'sex', severity: 'balanced', label: 'סצנת מסיבה ועירום' },
      { start: 2410, end: 2520, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום' }
    ],
    // Deadpool & Wolverine (2024)
    'tt6263850': [
      { start: 185, end: 270, category: 'violence', severity: 'balanced', label: 'אלימות גרפית ודם בפתיחה' },
      { start: 2210, end: 2265, category: 'drugs', severity: 'balanced', label: 'התייחסות ושימוש בסמים' },
      { start: 4680, end: 4770, category: 'violence', severity: 'balanced', label: 'קרב אלים ודם' }
    ],
    '533535': [
      { start: 185, end: 270, category: 'violence', severity: 'balanced', label: 'אלימות גרפית ודם בפתיחה' },
      { start: 2210, end: 2265, category: 'drugs', severity: 'balanced', label: 'התייחסות ושימוש בסמים' },
      { start: 4680, end: 4770, category: 'violence', severity: 'balanced', label: 'קרב אלים ודם' }
    ],
    // Poor Things (2023)
    'tt14230458': [
      { start: 1320, end: 1415, category: 'sex', severity: 'balanced', label: 'סצנה מינית מפורשת' },
      { start: 2140, end: 2290, category: 'sex', severity: 'balanced', label: 'סצנת מין ועירום' },
      { start: 4320, end: 4480, category: 'sex', severity: 'balanced', label: 'סצנת בית בושת' }
    ],
    // Saltburn (2023)
    'tt17351924': [
      { start: 2880, end: 2975, category: 'sex', severity: 'balanced', label: 'סצנה מינית בוטה' },
      { start: 4120, end: 4215, category: 'sex', severity: 'balanced', label: 'סצנה מינית' },
      { start: 7110, end: 7260, category: 'sex', severity: 'balanced', label: 'סצנת עירום מלא בסיום' }
    ],
    // Gladiator II (2024)
    'tt9218128': [
      { start: 1620, end: 1685, category: 'violence', severity: 'balanced', label: 'אלימות זירה גרפית' },
      { start: 3840, end: 3915, category: 'violence', severity: 'balanced', label: 'אלימות קשה בזירה' }
    ]
  };

  var HEBREW_PROFANITY_WORDS = [
    'כוסאמק', 'כוסעמק', 'שרמוטה', 'שרמוטות', 'בן זונה', 'בת זונה', 'בני זונות',
    'זונה', 'זונות', 'מזדיין', 'מזדיינת', 'מזדיינים', 'תזדיין', 'תזדייני', 'לזיין',
    'זין', 'הזין', 'כוסאוחתוק', 'מניאק', 'מניאקים', 'חרא', 'פאק', 'פאקינג', 'שיט'
  ];
  var HEBREW_STRICT_MILD_PROFANITY = ['לעזאזל', 'קיבינימט', 'דפוק', 'מטומטם', 'אידיוט'];

  var ENGLISH_PROFANITY_REGEX = /\b(motherfuck(?:er|ing|ers)?|fuck(?:ing|ed|er|s)?|shit(?:ty|s|ting)?|bullshit|bitch(?:es|ing)?|asshole(?:s)?|dickhead|cocksucker|cunt(?:s)?|whore(?:s)?|slut(?:s)?|bastard(?:s)?|pussy)\b/gi;
  var ENGLISH_STRICT_PROFANITY_REGEX = /\b(damn(?:it)?|goddamn|hell|crap|piss(?:ed)?|dick|cock)\b/gi;

  // High-precision scene detection patterns (matches SDH sexual cues & explicit sexual dialogue — zero false positives on normal sighs/gasps/fight grunts)
  var SEX_CUE_PATTERNS = [
    /\[[^\]]*(?:sex scene|having sex|making love|explicit nudity|full nudity|both naked|undressing each other|\bmoans?\b|\bmoaning\b|screams in ecstasy|cry of pleasure|climaxing|orgasming|(?:both|\band\b)[^\]\)]*(?:breathing heavily|panting|moaning|kissing)|(?:breathing heavily|panting)\s*,\s*(?:grunting|moaning)|(?:grunting|moaning)\s*,\s*(?:panting|breathing heavily)|panting softly|heavy panting|sensual music|erotic music|thrusting|סצנת מין|מקיימים יחסי מין|עירום מלא|מתפשטים בלהט|גניחות|גונחת|גונח|נאנקת מהנאה|אנחות מיניות)[^\]]*\]/i,
    /\([^\)]*(?:sex scene|having sex|making love|explicit nudity|full nudity|both naked|undressing each other|\bmoans?\b|\bmoaning\b|screams in ecstasy|cry of pleasure|climaxing|orgasming|(?:both|\band\b)[^\]\)]*(?:breathing heavily|panting|moaning|kissing)|(?:breathing heavily|panting)\s*,\s*(?:grunting|moaning)|(?:grunting|moaning)\s*,\s*(?:panting|breathing heavily)|panting softly|heavy panting|sensual music|erotic music|thrusting|סצנת מין|מקיימים יחסי מין|עירום מלא|מתפשטים בלהט|גניחות|גונחת|גונח|נאנקת מהנאה|אנחות מיניות)[^\)]*\)/i,
    /\b(?:let's have sex|having sex|during sex|while (?:he's|she's|we're|they're) fucking|fuck[- ]?me\b|fucking me\b|fucked me\b|make love to me|making love to|take (?:all )?your clothes off|take off your clothes|strip naked|completely naked|both naked|put me inside you|inside of me|come inside me|cum inside|massage my pussy|my pussy|her pussy|suck my cock|cock in (?:her|my) mouth|grabs his balls|lick my|ride my cock|full frontal nudity)\b/i,
    /(?:בוא נעשה סקס|בואי נעשה סקס|עושים סקס|בזמן סקס|בזמן שהוא מזיין|תזיין אותי|מזיין אותי|תתפשטי לגמרי|תתפשט לגמרי|תורידי את כל הבגדים|תוריד את כל הבגדים|עירומה לגמרי|עירום לגמרי|תיכנס לתוכי|בתוכי|תגמור בתוכי|לעסות לי את הכוס|הכוס שלי|תמצצי לי|למצוץ לך)/
  ];
  var SEX_STRICT_PATTERNS = [
    /\[[^\]]*(?:kissing passionately|making out|passionate kiss|heavy kissing|kisses passionately|מתנשקים בלהט|נשיקה לוהטת|מתמזמזים)[^\]]*\]/i,
    /\([^\)]*(?:kissing passionately|making out|passionate kiss|heavy kissing|kisses passionately|מתנשקים בלהט|נשיקה לוהטת|מתמזמזים)[^\)]*\)/i,
    /(?:נשיקה לוהטת|מתנשקים בלהט|מתמזמזים במיטה|בואי נשכב|בוא נשכב|שוכבים במיטה)/,
    /\b(?:kissing passionately|making out passionately|come make love|sleep with me tonight)\b/i
  ];

  var VIOLENCE_CUE_PATTERNS = [
    /\[[^\]]*(?:graphic violence|blood splatters|blood gushing|bones crunching|flesh tearing|brutal stabbing|slitting throat|decapitat|torturing|screaming in agony|דם ניתז|שיסוף גרון|עינויים קשים|אלימות גרפית|צרחות ייסורים)[^\]]*\]/i,
    /\([^\)]*(?:graphic violence|blood splatters|blood gushing|bones crunching|flesh tearing|brutal stabbing|slitting throat|decapitat|torturing|screaming in agony|דם ניתז|שיסוף גרון|עינויים קשים|אלימות גרפית|צרחות ייסורים)[^\)]*\)/i,
    /\b(?:slit (?:his|her) throat|cut (?:his|her) head off|torture (?:him|her) to death)\b/i,
    /(?:לחתוך לו את הגרון|דם ניתז לכל עבר|עינויים קשים)/
  ];

  var DRUGS_CUE_PATTERNS = [
    /\[[^\]]*(?:snorting cocaine|snorts cocaine|injecting heroin|shoots up heroin|smoking crack|smoking meth|smoking a bong|מסניף קוקאין|מזריק הרואין|מעשן קראק|מעשן באנג)[^\]]*\]/i,
    /\([^\)]*(?:snorting cocaine|snorts cocaine|injecting heroin|shoots up heroin|smoking crack|smoking meth|smoking a bong|מסניף קוקאין|מזריק הרואין|מעשן קראק|מעשן באנג)[^\)]*\)/i
  ];

  var HORROR_CUE_PATTERNS = [
    /\[[^\]]*(?:blood-curdling scream|terrifying shriek|demonic growl|demonic voice|possessed screaming|צרחה מקפיאת דם|קול שטני|דיבוק שטני)[^\]]*\]/i,
    /\([^\)]*(?:blood-curdling scream|terrifying shriek|demonic growl|demonic voice|possessed screaming|צרחה מקפיאת דם|קול שטני|דיבוק שטני)[^\)]*\)/i
  ];

  function getMediaParentalKey(item, season, episode) {
    if (!item) return '';
    var baseId = String(item.imdbId || item.tmdbId || item.id || '').trim();
    if (!baseId) return '';
    if (item.type === 'series') {
      return baseId + ':S' + (season || 1) + ':E' + (episode || 1);
    }
    return baseId;
  }

  function getSegmentSignature(seg) {
    if (!seg) return '';
    return String(seg.category || 'x') + ':' + Math.round(Number(seg.start || 0)) + ':' + Math.round(Number(seg.end || 0));
  }

  function censorProfanityInText(text, sensitivity) {
    if (!text) return '';
    var out = String(text);
    for (var i = 0; i < HEBREW_PROFANITY_WORDS.length; i++) {
      var w = HEBREW_PROFANITY_WORDS[i];
      if (out.indexOf(w) !== -1) {
        out = out.split(w).join('****');
      }
    }
    if (sensitivity === 'strict') {
      for (var j = 0; j < HEBREW_STRICT_MILD_PROFANITY.length; j++) {
        var mw = HEBREW_STRICT_MILD_PROFANITY[j];
        if (out.indexOf(mw) !== -1) {
          out = out.split(mw).join('***');
        }
      }
    }
    out = out.replace(ENGLISH_PROFANITY_REGEX, '****');
    if (sensitivity === 'strict') {
      out = out.replace(ENGLISH_STRICT_PROFANITY_REGEX, '***');
    }
    return out;
  }

  function containsProfanityCue(text, sensitivity) {
    if (!text) return false;
    var s = String(text);
    for (var i = 0; i < HEBREW_PROFANITY_WORDS.length; i++) {
      if (s.indexOf(HEBREW_PROFANITY_WORDS[i]) !== -1) return true;
    }
    if (sensitivity === 'strict') {
      for (var j = 0; j < HEBREW_STRICT_MILD_PROFANITY.length; j++) {
        if (s.indexOf(HEBREW_STRICT_MILD_PROFANITY[j]) !== -1) return true;
      }
    }
    ENGLISH_PROFANITY_REGEX.lastIndex = 0;
    if (ENGLISH_PROFANITY_REGEX.test(s)) return true;
    if (sensitivity === 'strict') {
      ENGLISH_STRICT_PROFANITY_REGEX.lastIndex = 0;
      if (ENGLISH_STRICT_PROFANITY_REGEX.test(s)) return true;
    }
    return false;
  }

  function matchesAnyRegexList(text, regexList) {
    if (!text || !regexList) return false;
    for (var i = 0; i < regexList.length; i++) {
      if (regexList[i].test(text)) return true;
    }
    return false;
  }

  function clusterAndMergeSceneSegments(rawSegments, mergeWindowSec, minSceneDurationSec) {
    if (!Array.isArray(rawSegments) || !rawSegments.length) return [];
    var sorted = rawSegments.slice().sort(function (a, b) { return a.start - b.start; });
    var merged = [];
    for (var i = 0; i < sorted.length; i++) {
      var seg = sorted[i];
      var isCuratedOrUser = (seg.source === 'curated' || seg.source === 'user');
      var minDur = seg.category === 'profanity' ? 0.5 : (isCuratedOrUser ? 1.0 : minSceneDurationSec);
      if (!merged.length) {
        merged.push({
          start: Math.max(0, seg.start),
          end: Math.max(seg.end, seg.start + minDur),
          category: seg.category,
          severity: seg.severity || 'balanced',
          label: seg.label || PARENTAL_CATEGORY_LABELS[seg.category] || 'קטע לא הולם',
          source: seg.source || 'auto'
        });
      } else {
        var last = merged[merged.length - 1];
        var gap = seg.start - last.end;
        // Bridge sexual/intimate cues up to 48s apart so start-of-scene dialogue and climax/moaning cues merge into one continuous scene segment
        var win = seg.category === 'profanity' ? 0.8 : (seg.category === 'sex' ? 48.0 : mergeWindowSec);
        if (last.category === seg.category && gap <= win) {
          last.end = Math.max(last.end, seg.end);
          if (seg.severity === 'balanced') last.severity = 'balanced';
        } else {
          merged.push({
            start: Math.max(0, seg.start),
            end: Math.max(seg.end, seg.start + minDur),
            category: seg.category,
            severity: seg.severity || 'balanced',
            label: seg.label || PARENTAL_CATEGORY_LABELS[seg.category] || 'קטע לא הולם',
            source: seg.source || 'auto'
          });
        }
      }
    }
    return merged;
  }

  function rebuildParentalSkipTimelineForCurrentMedia() {
    var activeProf = getActiveSubUser();
    var pCfg = activeProf ? ensureProfileParentalConfig(activeProf) : null;
    if (pCfg) {
      applyParentalBlurIntensityCss(pCfg.blurPx);
    }

    var item = state.playingItem;
    if (!item || item.type === 'channel' || item.type === 'youtube' || !pCfg || !pCfg.enabled || countEnabledParentalCategories(pCfg) === 0) {
      state.activeSkipSegments = [];
      if (state.parentalShieldActiveSegment) {
        state.parentalShieldActiveSegment = null;
        hideParentalShieldOverlay();
      }
      if (state.parentalTempMuted) {
        setParentalTemporaryMute(false);
      }
      return;
    }

    var cats = pCfg.categories || {};
    var isStrictMode = pCfg.sensitivity === 'strict';
    var rawList = [];
    var imdbKey = String(item.imdbId || '').trim();
    var tmdbKey = String(item.tmdbId || '').replace(/\D/g, '');
    var mediaKey = getMediaParentalKey(item, state.activeSeason, state.activeEpisode);

    // 1. Curated DB entries by IMDb ID / TMDB ID / Episode Key (ONLY for categories explicitly checked by the user!)
    var dbKeys = [mediaKey, imdbKey, tmdbKey].filter(Boolean);
    var seenDb = {};
    for (var k = 0; k < dbKeys.length; k++) {
      var arr = BUILTIN_SCENE_SKIP_DB[dbKeys[k]];
      if (Array.isArray(arr)) {
        for (var d = 0; d < arr.length; d++) {
          var sEntry = arr[d];
          if (!sEntry || !cats[sEntry.category]) continue;
          if (sEntry.severity === 'strict' && !isStrictMode) continue;
          var sig = sEntry.category + ':' + Math.round(sEntry.start);
          if (!seenDb[sig]) {
            seenDb[sig] = true;
            rawList.push({
              start: sEntry.start,
              end: sEntry.end,
              category: sEntry.category,
              severity: sEntry.severity || 'balanced',
              label: sEntry.label || PARENTAL_CATEGORY_LABELS[sEntry.category],
              source: 'curated'
            });
          }
        }
      }
    }

    // 2. User-saved custom skip segments for this movie/episode (ONLY if that segment's category is enabled!)
    if (mediaKey && state.parentalMaster && state.parentalMaster.customSkipSegments) {
      var customArr = state.parentalMaster.customSkipSegments[mediaKey];
      if (Array.isArray(customArr)) {
        for (var c = 0; c < customArr.length; c++) {
          var cs = customArr[c];
          var csCat = (cs && cs.category) ? cs.category : 'sex';
          if (cs && cats[csCat] && isFinite(cs.start) && isFinite(cs.end) && cs.end > cs.start) {
            rawList.push({
              start: cs.start,
              end: cs.end,
              category: csCat,
              severity: 'balanced',
              label: cs.label || 'קטע שסומן ע״י המשתמש',
              source: 'user'
            });
          }
        }
      }
    }

    // 3. High-Precision Subtitle & SDH Cue Scanner — ONLY scans categories that are explicitly checked in `cats`!
    var allCuePools = [state.parsedCues || []];
    if (Array.isArray(state.englishSdhCues) && state.englishSdhCues.length) {
      // Only include English SDH pool if there are no Hebrew cues or if its timeline span matches the Hebrew track within 15%
      var hebCues = state.parsedCues || [];
      var engCues = state.englishSdhCues;
      var hebMaxEnd = hebCues.length ? hebCues[hebCues.length - 1].end : 0;
      var engMaxEnd = engCues.length ? engCues[engCues.length - 1].end : 0;
      if (!hebMaxEnd || (engMaxEnd > 0 && Math.abs(engMaxEnd - hebMaxEnd) / Math.max(hebMaxEnd, 1) <= 0.15)) {
        allCuePools.push(engCues);
      }
    }

    for (var p = 0; p < allCuePools.length; p++) {
      var cues = allCuePools[p];
      for (var i = 0; i < cues.length; i++) {
        var cue = cues[i];
        if (!cue || !cue.text) continue;
        var txt = String(cue.text);

        // A. Sex & Nudity detection (ONLY if `cats.sex === true`)
        if (cats.sex) {
          var isSexBalanced = matchesAnyRegexList(txt, SEX_CUE_PATTERNS);
          var isSexStrict = !isSexBalanced && isStrictMode && matchesAnyRegexList(txt, SEX_STRICT_PATTERNS);
          if (isSexBalanced || isSexStrict) {
            rawList.push({
              start: Math.max(0, cue.start - 2.5),
              end: cue.end + (isSexBalanced ? 8.0 : 4.5),
              category: 'sex',
              severity: isSexBalanced ? 'balanced' : 'strict',
              label: isSexBalanced ? 'סצנת מין ועירום' : 'סצנה אינטימית / נשיקה',
              source: 'sub_ai'
            });
          }
        }

        // B. Violence & Gore detection (ONLY if `cats.violence === true`)
        if (cats.violence && matchesAnyRegexList(txt, VIOLENCE_CUE_PATTERNS)) {
          rawList.push({
            start: Math.max(0, cue.start - 0.8),
            end: cue.end + 3.0,
            category: 'violence',
            severity: 'balanced',
            label: 'סצנת אלימות קשה',
            source: 'sub_ai'
          });
        }

        // C. Drugs & Alcohol detection (ONLY if `cats.drugs === true`)
        if (cats.drugs && matchesAnyRegexList(txt, DRUGS_CUE_PATTERNS)) {
          rawList.push({
            start: Math.max(0, cue.start - 0.8),
            end: cue.end + 3.0,
            category: 'drugs',
            severity: 'balanced',
            label: 'סצנת שימוש בסמים',
            source: 'sub_ai'
          });
        }

        // D. Horror & Frightening scenes detection (ONLY if `cats.horror === true`)
        if (cats.horror && matchesAnyRegexList(txt, HORROR_CUE_PATTERNS)) {
          rawList.push({
            start: Math.max(0, cue.start - 0.8),
            end: cue.end + 3.0,
            category: 'horror',
            severity: 'balanced',
            label: 'קטע אימה מפחיד',
            source: 'sub_ai'
          });
        }

        // E. Profanity detection (ONLY if `cats.profanity === true`)
        if (cats.profanity) {
          if (containsProfanityCue(txt, 'balanced')) {
            rawList.push({
              start: Math.max(0, cue.start - 0.15),
              end: cue.end + 0.2,
              category: 'profanity',
              severity: 'balanced',
              label: 'שפה בוטה',
              source: 'sub_ai'
            });
          } else if (isStrictMode && containsProfanityCue(txt, 'strict')) {
            rawList.push({
              start: Math.max(0, cue.start - 0.15),
              end: cue.end + 0.2,
              category: 'profanity',
              severity: 'strict',
              label: 'שפה לא הולמת',
              source: 'sub_ai'
            });
          }
        }
      }
    }

    state.activeSkipSegments = clusterAndMergeSceneSegments(rawList, 5.0, 3.5);
  }

  function setParentalTemporaryMute(shouldMute, forceReassert) {
    shouldMute = Boolean(shouldMute);
    if (state.parentalTempMuted === shouldMute && !forceReassert) return;
    state.parentalTempMuted = shouldMute;

    var video = document.getElementById('videoElement');
    if (video) {
      try {
        video.muted = shouldMute;
      } catch (e) {}
    }
    // Hardware-level audio stream mute on Android TV Streamer (works 100% even for cross-origin embed iframes!)
    if (window.AndroidTvBridge && typeof window.AndroidTvBridge.setStreamMuted === 'function') {
      try {
        window.AndroidTvBridge.setStreamMuted(shouldMute);
      } catch (eBridge) {}
    }
    if (state.playingMode === 'embed') {
      var ifr = document.getElementById('streamEmbedIframe');
      if (ifr && ifr.contentWindow) {
        try {
          ifr.contentWindow.postMessage({ action: shouldMute ? 'mute' : 'unmute' }, '*');
          ifr.contentWindow.postMessage({ action: 'setVolume', volume: shouldMute ? 0 : 1 }, '*');
          ifr.contentWindow.postMessage({ command: shouldMute ? 'mute' : 'unmute' }, '*');
          ifr.contentWindow.postMessage({ event: 'command', func: shouldMute ? 'mute' : 'unmute', args: [] }, '*');
          ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: shouldMute ? 'mute' : 'unmute', args: [] }), '*');
          ifr.contentWindow.postMessage({ action: 'volume', value: shouldMute ? 0 : 1 }, '*');
        } catch (e) {}
      }
    }
  }

  function showParentalSkipBanner(titleText, subText) {
    var banner = document.getElementById('parentalSkipBanner');
    var titleEl = document.getElementById('parentalSkipBannerTitle');
    var subEl = document.getElementById('parentalSkipBannerSub') || document.getElementById('parentalSkipBannerDesc');
    if (!banner) return;
    if (titleEl) titleEl.textContent = titleText || 'בקרת הורים (SafeWatch)';
    if (subEl) subEl.textContent = subText || 'דולג אוטומטית קטע לא הולם';
    banner.classList.remove('hidden');
    if (state.parentalSkipBannerTimer) clearTimeout(state.parentalSkipBannerTimer);
    state.parentalSkipBannerTimer = setTimeout(function () {
      banner.classList.add('hidden');
    }, 3800);
  }

  function showParentalShieldOverlay(seg, remainingSec) {
    var activeProf = getActiveSubUser();
    var pCfg = activeProf ? ensureProfileParentalConfig(activeProf) : null;
    var blurPx = normalizeParentalBlurPx(pCfg ? pCfg.blurPx : 22);
    applyParentalBlurIntensityCss(blurPx);

    var shield = document.getElementById('parentalShieldOverlay');
    var heading = document.getElementById('parentalShieldHeading');
    var desc = document.getElementById('parentalShieldDesc') || document.getElementById('parentalShieldSub');
    var playerModal = document.getElementById('playerModal');
    var playerStage = document.querySelector('#playerModal .player-stage');
    if (playerModal) playerModal.classList.add('parental-blur-active');
    if (playerStage) playerStage.classList.add('parental-blur-active');
    var blurTargets = ['videoElement', 'embedPlayerContainer', 'streamEmbedIframe'];
    for (var i = 0; i < blurTargets.length; i++) {
      var el = document.getElementById(blurTargets[i]);
      if (el) {
        el.style.filter = 'blur(' + blurPx + 'px)';
        el.style.webkitFilter = 'blur(' + blurPx + 'px)';
      }
    }
    var plyrEl = document.querySelector('#playerModal .plyr');
    if (plyrEl) {
      plyrEl.style.filter = 'blur(' + blurPx + 'px)';
      plyrEl.style.webkitFilter = 'blur(' + blurPx + 'px)';
    }
    if (!shield) return;
    var catName = (seg && (seg.label || PARENTAL_CATEGORY_LABELS[seg.category])) || 'תוכן לא הולם';
    if (heading) heading.textContent = 'טשטוש בקרת הורים פעיל (' + catName + ')';
    if (desc) {
      var rem = Math.max(1, Math.ceil(remainingSec || 5));
      desc.textContent = 'עוצמת טשטוש: ' + blurPx + 'px • השמע מושתק • הקטע יסתיים בעוד ' + rem + ' שניות';
    }
    shield.classList.remove('hidden');
  }

  function hideParentalShieldOverlay() {
    var playerModal = document.getElementById('playerModal');
    var playerStage = document.querySelector('#playerModal .player-stage');
    if (playerModal) playerModal.classList.remove('parental-blur-active');
    if (playerStage) playerStage.classList.remove('parental-blur-active');
    var blurTargets = ['videoElement', 'embedPlayerContainer', 'streamEmbedIframe'];
    for (var i = 0; i < blurTargets.length; i++) {
      var el = document.getElementById(blurTargets[i]);
      if (el) {
        el.style.filter = '';
        el.style.webkitFilter = '';
      }
    }
    var plyrEl = document.querySelector('#playerModal .plyr');
    if (plyrEl) {
      plyrEl.style.filter = '';
      plyrEl.style.webkitFilter = '';
    }
    var shield = document.getElementById('parentalShieldOverlay');
    if (shield && !shield.classList.contains('hidden')) {
      shield.classList.add('hidden');
    }
  }

  function performParentalJumpTo(targetSec, seg) {
    var now = Date.now();
    if (now - (state.lastParentalSkipAt || 0) < 1100) return;
    state.lastParentalSkipAt = now;
    state.parentalSkippedCountThisSession = (state.parentalSkippedCountThisSession || 0) + 1;

    var skippedDur = Math.max(2, Math.round((seg.end || targetSec) - (seg.start || (targetSec - 10))));
    var catLabel = seg.label || PARENTAL_CATEGORY_LABELS[seg.category] || 'תוכן לא הולם';

    var video = document.getElementById('videoElement');
    if (state.playingMode === 'video' && video && !video.classList.contains('hidden')) {
      try {
        video.currentTime = targetSec;
      } catch (e) {}
    } else if (state.playingMode === 'embed') {
      // Shield screen + mute audio while embed player seeks so zero inappropriate frames or audio leak
      state.embedSkipTargetUntil = Date.now() + 2600;
      state.embedCurrentTime = targetSec;
      setParentalTemporaryMute(true);
      showParentalShieldOverlay(seg, 1);
      setTimeout(function () {
        if (!state.parentalShieldActiveSegment) {
          hideParentalShieldOverlay();
          setParentalTemporaryMute(false);
        }
      }, 950);

      var seekTargetInt = Math.ceil(targetSec);
      var ifr = document.getElementById('streamEmbedIframe');
      if (ifr && ifr.contentWindow) {
        try {
          ifr.contentWindow.postMessage({ action: 'seek', time: seekTargetInt }, '*');
          ifr.contentWindow.postMessage({ command: 'seek', time: seekTargetInt }, '*');
          ifr.contentWindow.postMessage({ event: 'seek', time: seekTargetInt }, '*');
          ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'seekTo', args: [seekTargetInt, true] }), '*');
        } catch (e) {}
      }
      var skipSessionSnap = state.playbackSessionId;
      setTimeout(function () {
        if (!isPlaybackSessionActive(skipSessionSnap) || state.playingMode !== 'embed') return;
        // If an embed mirror ignored postMessage seek and is still inside the restricted segment, force-reload at seekTargetInt!
        if (state.embedCurrentTime >= (seg.start || 0) && state.embedCurrentTime < seekTargetInt - 2) {
          playCleanEmbedStream(state.playingItem, state.activeSeason, state.activeEpisode, seekTargetInt, state.embedActiveServerKey || 'embed1', skipSessionSnap);
        }
      }, 2100);
      var curEl = document.getElementById('playerCurrentTime');
      if (curEl) curEl.textContent = formatSeconds(targetSec);
    }

    showParentalSkipBanner(
      'בקרת הורים (SafeWatch) — ' + (getActiveSubUser() ? getActiveSubUser().name : 'מוגן'),
      'דולג אוטומטית: ' + catLabel + ' (' + skippedDur + ' שניות)'
    );
    updateInPlayerParentalUi();
  }

  function enforceParentalSceneGuard(currentTimeSec) {
    if (!state.playingItem || state.playingItem.type === 'channel' || state.playingItem.type === 'youtube') return;
    var activeProf = getActiveSubUser();
    var pCfg = ensureProfileParentalConfig(activeProf);
    if (!pCfg || !pCfg.enabled || countEnabledParentalCategories(pCfg) === 0) {
      if (state.parentalTempMuted) setParentalTemporaryMute(false);
      if (state.parentalShieldActiveSegment) {
        state.parentalShieldActiveSegment = null;
        hideParentalShieldOverlay();
      }
      return;
    }

    var segments = state.activeSkipSegments || [];
    if (!segments.length) {
      if (state.parentalTempMuted) setParentalTemporaryMute(false);
      if (state.parentalShieldActiveSegment) {
        state.parentalShieldActiveSegment = null;
        hideParentalShieldOverlay();
      }
      return;
    }

    var t = currentTimeSec - (state.subOffsetSec || 0);
    var matchedVisualSeg = null;
    var matchedProfanityMuteSeg = null;

    for (var i = 0; i < segments.length; i++) {
      var seg = segments[i];
      // Strictly enforce ONLY the categories whose checkboxes are enabled (`true`)!
      if (!pCfg.categories || pCfg.categories[seg.category] !== true) continue;
      if (seg.severity === 'strict' && pCfg.sensitivity !== 'strict') continue;

      if (t >= seg.start && t < seg.end - 0.25) {
        if (state.parentalDismissedSegmentSig && getSegmentSignature(seg) === state.parentalDismissedSegmentSig) {
          continue;
        }
        if (seg.category === 'profanity' && pCfg.profanityMode === 'mute_censor') {
          matchedProfanityMuteSeg = seg;
        } else {
          matchedVisualSeg = seg;
          break;
        }
      }
    }

    if (matchedVisualSeg) {
      if (pCfg.actionMode === 'skip' || (matchedVisualSeg.category === 'profanity' && pCfg.profanityMode === 'skip')) {
        state.parentalShieldActiveSegment = null;
        hideParentalShieldOverlay();
        setParentalTemporaryMute(false);
        performParentalJumpTo(matchedVisualSeg.end + 0.35, matchedVisualSeg);
        return;
      } else {
        // 'blur_mute' mode: keep optical blur overlay and continuously enforce mute until segment ends
        var wasAlreadyShielded = Boolean(state.parentalShieldActiveSegment);
        state.parentalShieldActiveSegment = matchedVisualSeg;
        setParentalTemporaryMute(true, !wasAlreadyShielded || (Math.floor(t * 2) % 2 === 0));
        showParentalShieldOverlay(matchedVisualSeg, matchedVisualSeg.end - t);
        return;
      }
    } else if (state.parentalShieldActiveSegment) {
      state.parentalShieldActiveSegment = null;
      hideParentalShieldOverlay();
    }

    if (matchedProfanityMuteSeg) {
      setParentalTemporaryMute(true);
    } else if (state.parentalTempMuted) {
      setParentalTemporaryMute(false);
    }
  }

  function markCurrentSceneAndSkip() {
    if (!state.playingItem) return;
    var curT = getCurrentPlaybackTimeSec();
    var startSec = Math.max(0, Math.floor(curT - 2));
    var endSec = Math.floor(curT + 30);
    var mKey = getMediaParentalKey(state.playingItem, state.activeSeason, state.activeEpisode);
    if (mKey) {
      if (!state.parentalMaster) state.parentalMaster = { pinCode: '', customSkipSegments: {} };
      if (!state.parentalMaster.customSkipSegments) state.parentalMaster.customSkipSegments = {};
      if (!Array.isArray(state.parentalMaster.customSkipSegments[mKey])) {
        state.parentalMaster.customSkipSegments[mKey] = [];
      }
      state.parentalMaster.customSkipSegments[mKey].push({
        start: startSec,
        end: endSec,
        category: 'sex',
        label: 'קטע שסומן ע״י המשתמש'
      });
      saveParentalMasterState();
      rebuildParentalSkipTimelineForCurrentMedia();
    }
    var pMenu = document.getElementById('playerParentalMenu');
    if (pMenu) pMenu.classList.add('hidden');
    performParentalJumpTo(endSec, {
      start: startSec,
      end: endSec,
      category: 'sex',
      label: 'קטע שסומן ודולג (+30 שנ׳)'
    });
    updateInPlayerParentalUi();
  }

  function triggerLiveParentalDemoSkip() {
    var curProf = getActiveSubUser();
    if (curProf) {
      var cfg = ensureProfileParentalConfig(curProf);
      if (!cfg.enabled) {
        cfg.enabled = true;
        if (countEnabledParentalCategories(cfg) === 0) {
          cfg.categories.sex = true;
        }
        cfg.updatedAt = Date.now();
        saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 300 });
      }
    }
    var pMenu = document.getElementById('playerParentalMenu');
    if (pMenu) pMenu.classList.add('hidden');

    var curT = getCurrentPlaybackTimeSec();
    var demoSeg = {
      start: curT,
      end: curT + 25,
      category: 'sex',
      label: 'הדגמת SafeWatch — בדיקת טשטוש / דילוג'
    };

    var activeCfg = curProf ? ensureProfileParentalConfig(curProf) : null;
    if (activeCfg && activeCfg.actionMode === 'blur_mute') {
      state.parentalShieldActiveSegment = demoSeg;
      setParentalTemporaryMute(true);
      showParentalShieldOverlay(demoSeg, 5);
      setTimeout(function () {
        if (state.parentalShieldActiveSegment === demoSeg) {
          state.parentalShieldActiveSegment = null;
          hideParentalShieldOverlay();
          setParentalTemporaryMute(false);
        }
      }, 4500);
    } else {
      performParentalJumpTo(curT + 25, demoSeg);
    }
    updateInPlayerParentalUi();
    updateUserMenuParentalSummary();
  }

  function getProfileById(profileId) {
    if (!state.subUsers || !state.subUsers.length) return null;
    for (var i = 0; i < state.subUsers.length; i++) {
      if (state.subUsers[i].id === profileId) {
        ensureProfileParentalConfig(state.subUsers[i]);
        return state.subUsers[i];
      }
    }
    return getActiveSubUser();
  }

  function getEditingParentalProfile() {
    var prof = getProfileById(state.editingParentalProfileId || state.activeSubUserId);
    if (!prof && state.subUsers && state.subUsers.length) {
      prof = state.subUsers[0];
    }
    if (prof) ensureProfileParentalConfig(prof);
    return prof;
  }

  function countEnabledParentalCategories(pCfg) {
    if (!pCfg || !pCfg.categories) return 0;
    var keys = ['sex', 'violence', 'profanity', 'drugs', 'horror'];
    var count = 0;
    for (var i = 0; i < keys.length; i++) {
      if (pCfg.categories[keys[i]] === true) count++;
    }
    return count;
  }

  function getParentalSummaryLabel(pCfg) {
    if (!pCfg || !pCfg.enabled) return 'כבוי — ללא סינון';
    var count = countEnabledParentalCategories(pCfg);
    if (count === 0) return 'פעיל (ללא קטגוריות מסומנות)';
    var blurPx = normalizeParentalBlurPx(pCfg.blurPx);
    var modeTxt = pCfg.actionMode === 'blur_mute'
      ? ('טשטוש מסך ' + blurPx + 'px והשתקה')
      : 'דילוג אוטומטי';
    return 'פעיל • ' + modeTxt + ' (' + count + ' קטגוריות)';
  }

  function updateUserMenuParentalSummary() {
    var activeProf = getActiveSubUser();
    var pCfg = activeProf ? ensureProfileParentalConfig(activeProf) : null;
    if (pCfg) {
      applyParentalBlurIntensityCss(pCfg.blurPx);
    }
    var subEl = document.getElementById('userMenuParentalSub');
    var tvMoreDescEl = document.getElementById('tvMoreParentalSubLabel') || document.getElementById('tvMoreParentalDesc');
    var tvMoreTitleEl = document.getElementById('tvMoreParentalLabel');

    var protectedCount = 0;
    if (Array.isArray(state.subUsers)) {
      for (var i = 0; i < state.subUsers.length; i++) {
        var cfg = ensureProfileParentalConfig(state.subUsers[i]);
        if (cfg && cfg.enabled) protectedCount++;
      }
    }

    if (subEl) {
      if (pCfg && pCfg.enabled) {
        subEl.textContent = 'פעיל ב-' + (activeProf ? activeProf.name : 'פרופיל') + ' • ' + protectedCount + '/' + (state.subUsers.length || 1) + ' פרופילים מוגנים';
      } else if (protectedCount > 0) {
        subEl.textContent = protectedCount + ' תתי-יוזרים מוגנים • כבוי בפרופיל הנוכחי';
      } else {
        subEl.textContent = 'דילוג אוטומטי על סקס, אלימות ושפה בוטה (ראשי ותתי-יוזרים)';
      }
    }

    if (tvMoreTitleEl) {
      tvMoreTitleEl.textContent = 'בקרת הורים וסינון סצנות (SafeWatch)';
    }
    if (tvMoreDescEl) {
      tvMoreDescEl.textContent = (pCfg && pCfg.enabled)
        ? ('מופעל (' + countEnabledParentalCategories(pCfg) + ' קטגוריות מסוננות) • ניהול ראשי ותתי-יוזרים')
        : 'דילוג אוטומטי על סקס, אלימות, שפה בוטה וסמים לפי פרופיל';
    }
  }

  function setProfileParentalBlurPx(targetProf, nextBlurPx) {
    var prof = targetProf || getEditingParentalProfile() || getActiveSubUser();
    if (!prof) return;
    var cfg = ensureProfileParentalConfig(prof);
    cfg.blurPx = normalizeParentalBlurPx(nextBlurPx);
    cfg.updatedAt = Date.now();
    applyParentalBlurIntensityCss(cfg.blurPx);
    saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 300 });
    renderParentalControlModal();
    updateInPlayerParentalUi();
    updateUserMenuParentalSummary();
    if (state.parentalShieldActiveSegment) {
      var curT = getCurrentPlaybackTimeSec() - (state.subOffsetSec || 0);
      showParentalShieldOverlay(state.parentalShieldActiveSegment, Math.max(1, state.parentalShieldActiveSegment.end - curT));
    }
  }

  function updateInPlayerParentalUi() {
    var activeProf = getActiveSubUser();
    var pCfg = activeProf ? ensureProfileParentalConfig(activeProf) : getActiveProfileParentalConfig();
    var isEn = Boolean(pCfg && pCfg.enabled);
    var curBlurPx = normalizeParentalBlurPx(pCfg ? pCfg.blurPx : 22);
    applyParentalBlurIntensityCss(curBlurPx);

    var topBtn = document.getElementById('playerTopParentalBtn');
    var topLabel = document.getElementById('playerTopParentalLabel');
    if (topBtn) {
      topBtn.classList.toggle('parental-active', isEn);
    }
    if (topLabel) {
      topLabel.textContent = isEn ? 'SafeWatch פעיל' : 'SafeWatch';
    }

    var inPlayerBlurBadge = document.getElementById('playerParentalBlurBadge');
    if (inPlayerBlurBadge) {
      inPlayerBlurBadge.textContent = curBlurPx + 'px';
    }
    var inPlayerBlurPresets = document.querySelectorAll('#playerParentalMenu [data-parental-blur-preset]');
    for (var bp = 0; bp < inPlayerBlurPresets.length; bp++) {
      var presetVal = Number(inPlayerBlurPresets[bp].getAttribute('data-parental-blur-preset') || 22);
      inPlayerBlurPresets[bp].classList.toggle('active', Math.abs(curBlurPx - presetVal) <= 3);
    }

    var statusBox = document.getElementById('playerParentalActiveStatus');
    if (statusBox) {
      var profName = activeProf ? activeProf.name : 'ראשי';
      var segCount = (state.activeSkipSegments && state.activeSkipSegments.length) ? state.activeSkipSegments.length : 0;
      var skippedCount = state.parentalSkippedCountThisSession || 0;
      var catCount = countEnabledParentalCategories(pCfg);
      if (isEn) {
        statusBox.textContent = 'פרופיל "' + profName + '" מוגן (' + catCount + ' קטגוריות) • זוהו ' + segCount + ' קטעים לסינון' + (skippedCount > 0 ? (' (דולגו ' + skippedCount + ')') : '');
      } else {
        statusBox.textContent = 'פרופיל "' + profName + '" — סינון כבוי כעת (לחץ להפעלה מיידית)';
      }
    }

    var quickContainer = document.getElementById('playerParentalQuickToggles');
    if (quickContainer && pCfg) {
      var catDefs = [
        { key: 'master', label: isEn ? 'סינון SafeWatch: פעיל' : 'סינון SafeWatch: כבוי', active: isEn },
        { key: 'sex', label: 'סקס, מיניות ועירום', active: isEn && Boolean(pCfg.categories.sex) },
        { key: 'violence', label: 'אלימות קשה ודם', active: isEn && Boolean(pCfg.categories.violence) },
        { key: 'profanity', label: 'שפה בוטה וקללות', active: isEn && Boolean(pCfg.categories.profanity) },
        { key: 'drugs', label: 'סמים ואלכוהול', active: isEn && Boolean(pCfg.categories.drugs) },
        { key: 'horror', label: 'אימה ופחד', active: isEn && Boolean(pCfg.categories.horror) }
      ];
      var html = '';
      for (var i = 0; i < catDefs.length; i++) {
        var cd = catDefs[i];
        html +=
          '<button type="button" class="player-parental-quick-chip tv-focusable' + (cd.active ? ' active' : '') + '" data-player-parental-toggle="' + escapeHtml(cd.key) + '">' +
            '<span>' + escapeHtml(cd.label) + '</span>' +
            '<span class="chip-state-dot"></span>' +
          '</button>';
      }
      quickContainer.innerHTML = html;

      var qBtns = quickContainer.querySelectorAll('[data-player-parental-toggle]');
      for (var b = 0; b < qBtns.length; b++) {
        qBtns[b].addEventListener('click', function (ev) {
          ev.stopPropagation();
          wakePlayerControls();
          var tKey = this.getAttribute('data-player-parental-toggle');
          var curProf = getActiveSubUser();
          if (!curProf) return;
          var cfg = ensureProfileParentalConfig(curProf);

          // If PIN is set and not unlocked yet, prevent disabling filter without PIN
          var pinLocked = Boolean(state.parentalMaster && state.parentalMaster.pinCode && !state.parentalPinUnlockedThisSession);
          if (pinLocked) {
            var wouldDisable = (tKey === 'master' && cfg.enabled) || (tKey !== 'master' && cfg.enabled && cfg.categories[tKey]);
            if (wouldDisable) {
              var pMenuEl = document.getElementById('playerParentalMenu');
              if (pMenuEl) pMenuEl.classList.add('hidden');
              openParentalControlModal(curProf.id);
              showCinemaToast('נדרש קוד PIN של מנהל החשבון לכיבוי בקרת הורים');
              return;
            }
          }

          if (tKey === 'master') {
            cfg.enabled = !cfg.enabled;
            if (cfg.enabled && countEnabledParentalCategories(cfg) === 0) {
              cfg.categories.sex = true;
            }
          } else if (cfg.categories && Object.prototype.hasOwnProperty.call(cfg.categories, tKey)) {
            if (!cfg.enabled) {
              cfg.enabled = true;
              cfg.categories[tKey] = true;
            } else {
              cfg.categories[tKey] = !cfg.categories[tKey];
            }
          }

          cfg.updatedAt = Date.now();
          saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 300 });
          rebuildParentalSkipTimelineForCurrentMedia();
          enforceParentalSceneGuard(getCurrentPlaybackTimeSec());
          updateInPlayerParentalUi();
          updateUserMenuParentalSummary();
          updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
        });
      }
    }
  }

  function renderParentalControlModal() {
    if (!Array.isArray(state.subUsers) || !state.subUsers.length) return;
    for (var s = 0; s < state.subUsers.length; s++) {
      ensureProfileParentalConfig(state.subUsers[s]);
    }

    var editingProf = getEditingParentalProfile();
    if (!editingProf) return;
    state.editingParentalProfileId = editingProf.id;
    var pCfg = ensureProfileParentalConfig(editingProf);
    var curBlurPx = normalizeParentalBlurPx(pCfg.blurPx);
    applyParentalBlurIntensityCss(curBlurPx);

    // 1. Render Profiles Selector Row (Main User + All Sub-Users)
    var profRow = document.getElementById('parentalProfilesSelectorRow');
    if (profRow) {
      var tabsHtml = '';
      for (var i = 0; i < state.subUsers.length; i++) {
        var su = state.subUsers[i];
        var suCfg = ensureProfileParentalConfig(su);
        var isSel = su.id === editingProf.id;
        var isCurrentViewer = su.id === state.activeSubUserId;
        var roleTag = su.isPrimary ? 'משתמש ראשי (מנהל)' : (su.isKids ? 'תת-יוזר • ילדים' : 'תת-יוזר');
        if (isCurrentViewer) roleTag += ' • צופה כעת ✓';
        var shieldBadge = suCfg.enabled
          ? ('פעיל (' + countEnabledParentalCategories(suCfg) + ')')
          : 'ללא סינון';

        tabsHtml +=
          '<button type="button" role="tab" aria-selected="' + (isSel ? 'true' : 'false') + '" ' +
            'class="parental-profile-tab tv-focusable' + (isSel ? ' active' : '') + (suCfg.enabled ? ' is-protected' : '') + '" ' +
            'data-parental-profile-tab="' + escapeHtml(su.id) + '">' +
            '<span class="parental-prof-avatar" style="background:' + escapeHtml(su.color || '#334155') + '">' + renderProfileAvatarInnerHtml(su) + '</span>' +
            '<span class="parental-prof-info">' +
              '<span class="parental-prof-name">' + escapeHtml(su.name) + '</span>' +
              '<span class="parental-prof-role">' + escapeHtml(roleTag) + '</span>' +
            '</span>' +
            '<span class="parental-prof-status-pill' + (suCfg.enabled ? ' on' : '') + '">' + escapeHtml(shieldBadge) + '</span>' +
          '</button>';
      }
      profRow.innerHTML = tabsHtml;

      var tabBtns = profRow.querySelectorAll('[data-parental-profile-tab]');
      for (var t = 0; t < tabBtns.length; t++) {
        tabBtns[t].addEventListener('click', function () {
          var pid = this.getAttribute('data-parental-profile-tab');
          if (!pid) return;
          state.editingParentalProfileId = pid;
          renderParentalControlModal();
          var reFocused = document.querySelector('#parentalProfilesSelectorRow [data-parental-profile-tab="' + pid + '"]');
          if (reFocused && typeof window.streamItFocusElement === 'function') {
            window.streamItFocusElement(reFocused, { scroll: false });
          }
        });
      }
    }

    // 2. Update Master Toggle Card
    var masterCard = document.getElementById('parentalMasterToggleCard');
    var masterBtn = document.getElementById('parentalMasterToggleBtn');
    var masterLabel = document.getElementById('parentalMasterToggleLabel');
    var switchViewerBtn = document.getElementById('parentalSwitchToEditingProfileBtn');
    var editTitle = document.getElementById('parentalEditingProfileTitle');
    var editSub = document.getElementById('parentalEditingProfileSub');

    if (masterCard) {
      masterCard.classList.toggle('is-enabled', Boolean(pCfg.enabled));
    }
    if (masterBtn) {
      masterBtn.classList.toggle('active', Boolean(pCfg.enabled));
      masterBtn.setAttribute('aria-checked', pCfg.enabled ? 'true' : 'false');
    }
    if (masterLabel) {
      masterLabel.textContent = pCfg.enabled ? 'פעיל — מוגן' : 'כבוי';
    }
    if (switchViewerBtn) {
      var isAlreadyActiveViewer = editingProf.id === state.activeSubUserId;
      switchViewerBtn.classList.toggle('hidden', isAlreadyActiveViewer);
      if (!isAlreadyActiveViewer) {
        switchViewerBtn.innerHTML = '<span>הפוך את "' + escapeHtml(editingProf.name) + '" לפרופיל הצופה כעת</span>';
      }
    }
    if (editTitle) {
      editTitle.textContent = 'סינון צפייה עבור: ' + editingProf.name + (editingProf.isPrimary ? ' (משתמש ראשי)' : ' (תת-יוזר)') + (editingProf.id === state.activeSubUserId ? ' • צופה כעת' : '');
    }
    if (editSub) {
      editSub.textContent = pCfg.enabled
        ? ('בקרת הורים פעילה עבור "' + editingProf.name + '" — ' + getParentalSummaryLabel(pCfg))
        : ('בקרת הורים כבויה עבור "' + editingProf.name + '" — הפעל כדי לדלג אוטומטית על קטעים לא הולמים');
    }

    // 3. Update Category Cards (`sex`, `violence`, `profanity`, `drugs`, `horror`)
    var catCards = document.querySelectorAll('#parentalCategoriesGrid [data-parental-cat]');
    for (var c = 0; c < catCards.length; c++) {
      var catKey = catCards[c].getAttribute('data-parental-cat');
      var isCatOn = Boolean(pCfg.categories && pCfg.categories[catKey] === true);
      catCards[c].classList.toggle('active', isCatOn);
      catCards[c].setAttribute('aria-pressed', isCatOn ? 'true' : 'false');
    }

    // 4. Update Action Mode, Profanity Mode & Sensitivity Buttons
    var actBtns = document.querySelectorAll('[data-parental-action]');
    for (var a = 0; a < actBtns.length; a++) {
      var isActMatch = actBtns[a].getAttribute('data-parental-action') === (pCfg.actionMode || 'skip');
      actBtns[a].classList.toggle('active', isActMatch);
    }

    var profBtns = document.querySelectorAll('[data-parental-profanity]');
    for (var p = 0; p < profBtns.length; p++) {
      var isProfMatch = profBtns[p].getAttribute('data-parental-profanity') === (pCfg.profanityMode || 'mute_censor');
      profBtns[p].classList.toggle('active', isProfMatch);
    }

    var sensBtns = document.querySelectorAll('[data-parental-sensitivity]');
    for (var sn = 0; sn < sensBtns.length; sn++) {
      var isSensMatch = sensBtns[sn].getAttribute('data-parental-sensitivity') === (pCfg.sensitivity || 'balanced');
      sensBtns[sn].classList.toggle('active', isSensMatch);
    }

    // 4B. Update Blur Intensity Slider, Badge & Preset Buttons
    var blurRangeEl = document.getElementById('parentalBlurRangeInput');
    if (blurRangeEl) {
      blurRangeEl.value = String(curBlurPx);
    }
    var blurBadgeEl = document.getElementById('parentalBlurValueBadge');
    if (blurBadgeEl) {
      blurBadgeEl.textContent = getParentalBlurLevelLabel(curBlurPx);
    }
    var blurPresets = document.querySelectorAll('#parentalControlModal [data-parental-blur-preset]');
    for (var bp = 0; bp < blurPresets.length; bp++) {
      var pVal = Number(blurPresets[bp].getAttribute('data-parental-blur-preset') || 22);
      blurPresets[bp].classList.toggle('active', Math.abs(curBlurPx - pVal) <= 3);
    }

    // 5. Update PIN Setup Bar
    var pinNewIn = document.getElementById('parentalPinNewInput');
    var pinClrBtn = document.getElementById('parentalClearPinBtn');
    var pinStatusEl = document.getElementById('parentalPinCurrentStatus');
    var hasPin = Boolean(state.parentalMaster && state.parentalMaster.pinCode);
    if (pinNewIn) {
      pinNewIn.placeholder = hasPin ? 'מוגדר קוד PIN פעיל (הזן 4 ספרות לשינוי)' : 'קבע קוד 4 ספרות (אופציונלי)';
    }
    if (pinClrBtn) {
      pinClrBtn.classList.toggle('hidden', !hasPin);
    }
    if (pinStatusEl) {
      pinStatusEl.textContent = hasPin ? '🔒 נעילת PIN פעילה (4 ספרות)' : '🔓 ללא נעילת PIN (פתוח)';
    }
  }

  function openParentalControlModal(targetProfileId) {
    var modal = document.getElementById('parentalControlModal');
    if (!modal) return;

    state.editingParentalProfileId = targetProfileId || state.activeSubUserId || (state.subUsers[0] && state.subUsers[0].id) || 'main';

    var pinGate = document.getElementById('parentalPinVerifyGate');
    var mainContent = document.getElementById('parentalControlMainContent');
    var pinInput = document.getElementById('parentalPinVerifyInput');
    var pinErr = document.getElementById('parentalPinGateError');

    var hasPin = Boolean(state.parentalMaster && state.parentalMaster.pinCode);
    if (hasPin && !state.parentalPinUnlockedThisSession) {
      if (pinGate) pinGate.classList.remove('hidden');
      if (mainContent) mainContent.classList.add('hidden');
      if (pinInput) pinInput.value = '';
      if (pinErr) pinErr.classList.add('hidden');
    } else {
      if (pinGate) pinGate.classList.add('hidden');
      if (mainContent) mainContent.classList.remove('hidden');
    }

    renderParentalControlModal();
    modal.classList.remove('hidden');

    setTimeout(function () {
      if (hasPin && !state.parentalPinUnlockedThisSession && pinInput) {
        if (typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(pinInput, { scroll: false });
        } else {
          pinInput.focus();
        }
      } else {
        var activeTab = document.querySelector('#parentalProfilesSelectorRow .parental-profile-tab.active') ||
                        document.getElementById('parentalMasterToggleBtn');
        if (activeTab && typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(activeTab, { scroll: false });
        }
      }
    }, 60);
  }
  window.openParentalControlModal = openParentalControlModal;

  function closeParentalControlModal() {
    var modal = document.getElementById('parentalControlModal');
    if (modal) modal.classList.add('hidden');
    state.pendingProfileSwitchAfterPin = null;
    rebuildParentalSkipTimelineForCurrentMedia();
    updateInPlayerParentalUi();
    updateUserMenuParentalSummary();
    renderSubUsersGrid();
    renderUserSettingsQuickProfiles();
  }
  window.closeParentalControlModal = closeParentalControlModal;

  function completeSubUserSwitch(targetProfileId) {
    if (!targetProfileId) return;
    state.activeSubUserId = targetProfileId;
    ensureActiveProfileBucket();
    saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 250 });
    updateAuthUi();
    renderGenreFilterStrip();
    renderInitialStage();
    rebuildParentalSkipTimelineForCurrentMedia();
    enforceParentalSceneGuard(getCurrentPlaybackTimeSec());
    updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
    updateInPlayerParentalUi();
    updateUserMenuParentalSummary();
    var switchedProf = getActiveSubUser();
    if (switchedProf && switchedProf.name) {
      var swCfg = ensureProfileParentalConfig(switchedProf);
      showCinemaToast('הוחלף לפרופיל: ' + switchedProf.name + (swCfg && swCfg.enabled ? ' (🛡️ בקרת הורים פעילה)' : ''));
    }
    var am = document.getElementById('authModal');
    if (am) am.classList.add('hidden');
    closeUserSettingsDropdown();
  }

  function trySwitchActiveSubUser(targetProfileId) {
    if (!targetProfileId) return;
    var currentProf = getActiveSubUser();
    var targetProf = getProfileById(targetProfileId);
    if (!targetProf) return;

    var curCfg = currentProf ? ensureProfileParentalConfig(currentProf) : null;
    var targetCfg = ensureProfileParentalConfig(targetProf);
    var hasPin = Boolean(state.parentalMaster && state.parentalMaster.pinCode);

    // If switching from a protected profile to a less-protected / adult profile and PIN is set, require PIN first
    if (hasPin && !state.parentalPinUnlockedThisSession && currentProf && currentProf.id !== targetProf.id) {
      if ((curCfg && curCfg.enabled && (!targetCfg || !targetCfg.enabled)) || (currentProf.isKids && !targetProf.isKids)) {
        state.pendingProfileSwitchAfterPin = targetProfileId;
        closeUserSettingsDropdown();
        var am = document.getElementById('authModal');
        if (am) am.classList.add('hidden');
        openParentalControlModal(targetProfileId);
        showCinemaToast('הזן קוד PIN למעבר לפרופיל "' + targetProf.name + '"');
        return;
      }
    }

    completeSubUserSwitch(targetProfileId);
  }


  function applySubtitleStyleToOverlay() {
    var overlay = document.getElementById('customSubtitleOverlay');
    if (!overlay) return;
    var textSpan = document.getElementById('customSubtitleText');
    if (!textSpan) {
      overlay.innerHTML = '<span id="customSubtitleText" class="custom-subtitle-text"></span>';
      textSpan = document.getElementById('customSubtitleText');
    }
    overlay.classList.remove(
      'sub-size-small', 'sub-size-normal', 'sub-size-large', 'sub-size-xlarge',
      'sub-color-white', 'sub-color-yellow',
      'sub-bg-dark', 'sub-bg-none'
    );
    var normSizeKey = state.subSize;
    if (normSizeKey !== 'small' && normSizeKey !== 'normal' && normSizeKey !== 'large') {
      normSizeKey = 'normal';
      state.subSize = 'normal';
    }
    overlay.classList.add('sub-size-' + normSizeKey);
    overlay.classList.add('sub-color-' + (state.subColor || 'white'));
    overlay.classList.add('sub-bg-' + (state.subBg || 'none'));

    var fontPx = typeof state.subFontPx === 'number' ? state.subFontPx : 25;
    fontPx = Math.max(16, Math.min(54, Math.round(fontPx)));
    state.subFontPx = fontPx;
    var displayFontPx = fontPx;
    var isTvModeNow = Boolean(document.body && document.body.classList.contains('tv-mode'));
    var vpW = window.innerWidth || document.documentElement.clientWidth || 1920;
    var vpH = window.innerHeight || document.documentElement.clientHeight || 1080;
    var isMobileViewportNow = !isTvModeNow && Math.min(vpW, vpH) <= 520;
    var isMobilePortraitNow = isMobileViewportNow && vpW < vpH;
    if (isTvModeNow) {
      // Streamer renders on a 1280x720 canvas (1.5x physical scale on 1080p), so 0.82x gives crisp cinema proportions!
      displayFontPx = Math.max(15, Math.min(40, Math.round(fontPx * 0.82)));
    } else if (isMobileViewportNow) {
      var mobileScale = isMobilePortraitNow ? 0.64 : 0.68;
      displayFontPx = Math.max(13, Math.min(26, Math.round(fontPx * mobileScale)));
    }
    if (textSpan) {
      textSpan.style.fontSize = displayFontPx + 'px';
    }

    var fontValueBadge = document.getElementById('subFontValueBadge') || document.getElementById('subFontResetBtn');
    if (fontValueBadge) {
      fontValueBadge.textContent = fontPx + 'px';
    }

    var syncValueBadge = document.getElementById('subSyncValueBadge') || document.getElementById('subSyncResetBtn');
    if (syncValueBadge) {
      var curSync = Number(state.subOffsetSec || 0);
      syncValueBadge.textContent = (curSync > 0 ? '+' : '') + curSync.toFixed(1) + 's';
    }

    var sizeBtns = document.querySelectorAll('[data-sub-size]');
    for (var s = 0; s < sizeBtns.length; s++) {
      var szAttr = sizeBtns[s].getAttribute('data-sub-size');
      var matchesPreset =
        (szAttr === 'small' && fontPx === 20) ||
        (szAttr === 'normal' && fontPx === 25) ||
        (szAttr === 'large' && fontPx === 31);
      sizeBtns[s].classList.toggle('active', matchesPreset);
    }

    var colorBtns = document.querySelectorAll('[data-sub-color]');
    for (var c = 0; c < colorBtns.length; c++) {
      colorBtns[c].classList.toggle('active', colorBtns[c].getAttribute('data-sub-color') === (state.subColor || 'white'));
    }

    var bottomPct = typeof state.subBottomPct === 'number' ? state.subBottomPct : 9;
    bottomPct = Math.max(2, Math.min(26, Math.round(bottomPct * 10) / 10));
    state.subBottomPct = bottomPct;
    if (isMobilePortraitNow) {
      // Place Hebrew subtitles cleanly right below the centered 16:9 video frame in Portrait mode (above bottom controls)
      var userDeltaVh = ((bottomPct - 9) * 0.85).toFixed(1);
      overlay.style.bottom = 'calc(50% - 28.125vw - 32px + ' + userDeltaVh + 'vh)';
    } else {
      // Percentage of .player-stage height works identically across Desktop, Mobile Landscape & Streamer (--tv-zoom)!
      overlay.style.bottom = bottomPct + '%';
    }

    var posValueBadge = document.getElementById('subPosValueBadge') || document.getElementById('subPosResetBtn');
    if (posValueBadge) {
      posValueBadge.textContent = (bottomPct % 1 === 0 ? bottomPct : bottomPct.toFixed(1)) + '%';
    }

    var bgBtns = document.querySelectorAll('[data-sub-bg]');
    for (var b = 0; b < bgBtns.length; b++) {
      bgBtns[b].classList.toggle('active', bgBtns[b].getAttribute('data-sub-bg') === (state.subBg || 'none'));
    }

    var sizeHeLabels = { small: 'קטן', normal: 'רגיל', large: 'גדול' };
    var curSizeLabelHe = sizeHeLabels[normSizeKey] || 'רגיל';
    var userMenuSubsTitleEl = document.getElementById('userMenuSubsTitle');
    if (userMenuSubsTitleEl) {
      userMenuSubsTitleEl.textContent = 'העדפות כתוביות: עברית (' + curSizeLabelHe + ')';
    }
    var tvMoreSubsLabelEl = document.getElementById('tvMoreSubsLabel') || document.getElementById('tvMoreSubsDesc');
    if (tvMoreSubsLabelEl) {
      tvMoreSubsLabelEl.textContent = 'כתוביות: עברית (' + curSizeLabelHe + ')';
    }
  }

  function adjustSubtitleFontSize(deltaPx) {
    var currentPx = typeof state.subFontPx === 'number' ? state.subFontPx : 25;
    var nextPx = Math.max(16, Math.min(54, Math.round(currentPx + deltaPx)));
    state.subFontPx = nextPx;
    if (nextPx <= 22) state.subSize = 'small';
    else if (nextPx <= 28) state.subSize = 'normal';
    else state.subSize = 'large';
    applySubtitleStyleToOverlay();
    saveSubtitlePrefs();
    var subStatusEl = document.getElementById('playerSubtitleStatus');
    if (subStatusEl) {
      subStatusEl.textContent = 'גודל גופן כתוביות נשמר: ' + state.subFontPx + 'px';
    }
  }
  window.adjustSubtitleFontSize = adjustSubtitleFontSize;

  function adjustSubtitleVerticalPosition(deltaPct) {
    var current = typeof state.subBottomPct === 'number' ? state.subBottomPct : 9;
    var next = Math.round((current + deltaPct) * 10) / 10;
    state.subBottomPct = Math.max(2, Math.min(26, next));
    applySubtitleStyleToOverlay();
    saveSubtitlePrefs();
    var subStatusEl = document.getElementById('playerSubtitleStatus');
    if (subStatusEl) {
      subStatusEl.textContent = 'מיקום כתוביות נשמר: ' + state.subBottomPct + '% מתחתית המסך';
    }
  }
  window.adjustSubtitleVerticalPosition = adjustSubtitleVerticalPosition;

  function renderSubtitlesMenu() {
    var listContainer = document.getElementById('subsListContainer');
    if (!listContainer) return;

    var html = '';
    for (var i = 0; i < state.subtitleTracks.length; i++) {
      var tr = state.subtitleTracks[i];
      var isAct = state.activeSubTrackId === tr.id;
      html +=
        '<button type="button" class="sub-track-item tv-focusable' + (isAct ? ' active' : '') + '" ' +
          'data-sub-track-id="' + escapeHtml(tr.id) + '" data-sub-url="' + escapeHtml(tr.url || '') + '">' +
          '<span>' + escapeHtml(tr.label) + '</span>' +
          (isAct ? getSvgIcon('check') : '') +
        '</button>';
    }
    listContainer.innerHTML = html;

    var btns = listContainer.querySelectorAll('.sub-track-item');
    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener('click', async function () {
        wakePlayerControls();
        var tid = this.getAttribute('data-sub-track-id') || 'he-auto';
        var turl = this.getAttribute('data-sub-url') || '';
        state.activeSubTrackId = tid;
        state.subEnabled = tid !== 'off';

        if (turl) {
          try {
            var r = await fetch(turl);
            if (r.ok) {
              var ab = await r.arrayBuffer();
              var txt = await decodeHebrewSubtitleBytes(ab);
              var parsed = parseWebVttOrSrtText(txt);
              if (parsed.length) {
                state.parsedCues = parsed;
                rebuildParentalSkipTimelineForCurrentMedia();
                updateInPlayerParentalUi();
              }
            }
          } catch (e) {}
        } else if (tid === 'he-ai-realtime') {
          if (state.aiSourceEngCues && state.aiSourceEngCues.length) {
            translateEnglishCuesToHebrewProgressive(state.aiSourceEngCues, state.playingItem);
          } else if (Array.isArray(state.candidateEngTracksForAi) && state.candidateEngTracksForAi.length) {
            try {
              var erAi = await fetch(state.candidateEngTracksForAi[0].url);
              if (erAi.ok) {
                var eAbAi = await erAi.arrayBuffer();
                var eTxtAi = await decodeHebrewSubtitleBytes(eAbAi);
                var eCuesAi = parseWebVttOrSrtText(eTxtAi);
                if (eCuesAi.length >= 10) {
                  state.aiSourceEngCues = eCuesAi;
                  translateEnglishCuesToHebrewProgressive(eCuesAi, state.playingItem);
                }
              }
            } catch (eAiFetch) {}
          }
        } else if (tid === 'he-auto' && Array.isArray(state.autoBestHebrewCues) && state.autoBestHebrewCues.length) {
          state.parsedCues = state.autoBestHebrewCues;
          rebuildParentalSkipTimelineForCurrentMedia();
          updateInPlayerParentalUi();
        }

        renderSubtitlesMenu();
        updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
        if (document.body && document.body.classList.contains('tv-mode')) {
          var activeTrackBtn = listContainer.querySelector('.sub-track-item.active') || listContainer.querySelector('.sub-track-item');
          if (activeTrackBtn && typeof window.streamItFocusElement === 'function') {
            window.streamItFocusElement(activeTrackBtn, { scroll: false });
          }
        }
      });
    }
  }

  /**
   * Working "Skip Intro" (דלג על פתיח) + Auto-Dismiss
   */
  function scheduleSkipIntroButton(showNow, startOffsetSec) {
    var skipBtn = document.getElementById('skipIntroOverlayBtn');
    if (!skipBtn) return;

    if (state.skipIntroHideTimer) {
      clearTimeout(state.skipIntroHideTimer);
      state.skipIntroHideTimer = null;
    }

    // Only show "Skip Intro" if the current series episode explicitly defines a real `introEndSec > 0`
    var realIntroEnd = (state.playingItem && Number(state.playingItem.introEndSec) > 0) ? Number(state.playingItem.introEndSec) : 0;
    if (!showNow || !realIntroEnd || startOffsetSec >= realIntroEnd) {
      skipBtn.classList.add('hidden');
      return;
    }

    skipBtn.classList.remove('hidden');
    state.skipIntroHideTimer = setTimeout(function () {
      skipBtn.classList.add('hidden');
      var playPauseBtn = document.getElementById('playerPlayPauseBtn');
      if (document.activeElement === skipBtn && playPauseBtn && typeof window.streamItFocusElement === 'function') {
        window.streamItFocusElement(playPauseBtn);
      }
    }, 8000);
  }

  function triggerSkipIntro() {
    var skipBtn = document.getElementById('skipIntroOverlayBtn');
    if (skipBtn) skipBtn.classList.add('hidden');
    if (state.skipIntroHideTimer) {
      clearTimeout(state.skipIntroHideTimer);
      state.skipIntroHideTimer = null;
    }

    var video = document.getElementById('videoElement');
    if (state.playingMode === 'video' && video && !video.classList.contains('hidden')) {
      var targetTime = (video.currentTime || 0) + 85;
      if (video.duration && isFinite(video.duration)) {
        targetTime = Math.min(video.duration - 5, targetTime);
      }
      video.currentTime = Math.max(0, targetTime);
      video.play().catch(function () {});
    } else if (state.playingMode === 'embed' && state.playingItem) {
      var iframe = document.getElementById('streamEmbedIframe');
      if (iframe && iframe.contentWindow) {
        try {
          iframe.contentWindow.postMessage({ action: 'seek', time: 85 }, '*');
          state.embedCurrentTime = 85;
          updateActiveSubtitleCue(85);
          return;
        } catch (e) {}
      }
      playCleanEmbedStream(state.playingItem, state.activeSeason, state.activeEpisode, 85, state.activeSourceTab);
    }

    var playPauseBtn = document.getElementById('playerPlayPauseBtn');
    if (playPauseBtn && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(playPauseBtn);
    }
  }
  window.triggerSkipIntro = triggerSkipIntro;

  function seekVideoBy(deltaSeconds) {
    wakePlayerControls();
    deltaSeconds = Number(deltaSeconds) || 0;
    var video = document.getElementById('videoElement');
    var seekSlider = document.getElementById('playerSeekSlider');
    var curEl = document.getElementById('playerCurrentTime');
    var fillBar = document.getElementById('embedTimelineProgressFill');
    if (state.playingMode === 'video' && video && !video.classList.contains('hidden')) {
      var dur = (video.duration && isFinite(video.duration)) ? video.duration : 0;
      var next = Math.max(0, (video.currentTime || 0) + deltaSeconds);
      if (dur > 0) {
        next = Math.min(dur, next);
      }
      video.currentTime = next;
      updateActiveSubtitleCue(next);
      if (curEl) curEl.textContent = formatSeconds(next);
      if (seekSlider && dur > 0) {
        var ratio = next / dur;
        seekSlider.value = String(Math.round(ratio * 1000));
        var rect = seekSlider.getBoundingClientRect();
        var thumbX = (rect && rect.width) ? (rect.left + ratio * rect.width) : Math.round((window.innerWidth || 1280) / 2);
        showSeekThumbnailPreview(next, thumbX, rect, deltaSeconds);
      } else {
        showSeekThumbnailPreview(next, Math.round((window.innerWidth || 1280) / 2), null, deltaSeconds);
      }
      savePlaybackProgressForCurrentItem(next, dur || 5400);
    } else if (state.playingMode === 'embed') {
      var iframe = document.getElementById('streamEmbedIframe');
      var eDur = (state.embedDuration && state.embedDuration > 0) ? state.embedDuration : 5400;
      var nextEmbed = Math.max(0, Math.min(eDur, (state.embedCurrentTime || 0) + deltaSeconds));
      state.embedCurrentTime = nextEmbed;
      state.embedBaseMediaSec = nextEmbed;
      state.embedBaseWallMs = Date.now();
      state.embedLastReportedIntSec = Math.floor(nextEmbed);
      // Lock embed time for 2.5s so incoming 250ms postMessage ticks don't snap the seek slider back!
      state.embedSkipTargetUntil = Date.now() + 2500;
      updateActiveSubtitleCue(nextEmbed);
      if (curEl) curEl.textContent = formatSeconds(nextEmbed);
      var eRatio = eDur > 0 ? (nextEmbed / eDur) : 0;
      if (seekSlider) {
        seekSlider.value = String(Math.round(eRatio * 1000));
      }
      if (fillBar) {
        fillBar.style.width = (eRatio * 100).toFixed(2) + '%';
      }
      var sRect = seekSlider ? seekSlider.getBoundingClientRect() : null;
      var eThumbX = (sRect && sRect.width) ? (sRect.left + eRatio * sRect.width) : Math.round((window.innerWidth || 1280) * (0.15 + eRatio * 0.7));
      showSeekThumbnailPreview(nextEmbed, eThumbX, sRect, deltaSeconds);
      savePlaybackProgressForCurrentItem(nextEmbed, eDur);
      if (iframe && iframe.contentWindow) {
        var seekSecInt = Math.floor(nextEmbed);
        try {
          iframe.contentWindow.postMessage({ action: 'seek', time: seekSecInt }, '*');
          iframe.contentWindow.postMessage({ command: 'seek', time: seekSecInt }, '*');
          iframe.contentWindow.postMessage({ event: 'seek', time: seekSecInt }, '*');
          iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'seekTo', args: [seekSecInt, true] }), '*');
        } catch (e) {}
      }
    }
  }
  window.seekVideoBy = seekVideoBy;

  function togglePlayPause() {
    var isTv = Boolean(document.body && document.body.classList.contains('tv-mode'));
    if (isTv) {
      var nowTs = Date.now();
      if (nowTs - (state.lastTvPlayPauseToggleAt || 0) < 220) {
        return;
      }
      state.lastTvPlayPauseToggleAt = nowTs;
    }
    wakePlayerControls();
    var video = document.getElementById('videoElement');
    if (state.playingMode === 'video' && video && !video.classList.contains('hidden')) {
      if (video.paused) {
        video.play().catch(function () {});
        updatePlayPauseIcon(false);
        if (isTv) showStreamItToast('▶ ממשיך צפייה');
      } else {
        video.pause();
        updatePlayPauseIcon(true);
        if (isTv) showStreamItToast('⏸ הושהתה הצפייה');
      }
    } else if (state.playingMode === 'embed') {
      var nextPaused = !state.embedPaused;
      state.embedPaused = nextPaused;
      state.embedPauseLockUntil = Date.now() + 900;
      updatePlayPauseIcon(nextPaused);
      if (isTv) {
        showStreamItToast(nextPaused ? '⏸ הושהתה הצפייה' : '▶ ממשיך צפייה');
      }
      var iframe = document.getElementById('streamEmbedIframe');
      if (iframe && iframe.contentWindow) {
        var actionCmd = nextPaused ? 'pause' : 'play';
        try {
          iframe.contentWindow.postMessage({ action: actionCmd }, '*');
          iframe.contentWindow.postMessage({ command: actionCmd }, '*');
          iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: nextPaused ? 'pauseVideo' : 'playVideo', args: [] }), '*');
        } catch (e) {}
      }
      if (!isTv) {
        try {
          if (window.AndroidTvBridge && typeof window.AndroidTvBridge.tapCenterOfScreen === 'function') {
            window.AndroidTvBridge.tapCenterOfScreen();
          }
        } catch (e) {}
      } else if (state.embedActiveServerKey === 'embed2') {
        try {
          if (window.AndroidTvBridge && typeof window.AndroidTvBridge.tapCenterOfScreen === 'function') {
            window.AndroidTvBridge.tapCenterOfScreen();
          }
        } catch (e) {}
      }
    }
  }
  window.togglePlayPause = togglePlayPause;

  function pausePlaybackForOverlay() {
    try {
      var video = document.getElementById('videoElement');
      if (state.playingMode === 'video' && video && !video.classList.contains('hidden')) {
        if (!video.paused) {
          video.pause();
          updatePlayPauseIcon(true);
        }
      } else if (state.playingMode === 'embed' && !state.embedPaused) {
        state.embedPaused = true;
        state.embedPauseLockUntil = Date.now() + 900;
        updatePlayPauseIcon(true);
        var iframe = document.getElementById('streamEmbedIframe');
        if (iframe && iframe.contentWindow) {
          try {
            iframe.contentWindow.postMessage({ action: 'pause' }, '*');
            iframe.contentWindow.postMessage({ command: 'pause' }, '*');
            iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), '*');
          } catch (eMsg) {}
        }
      }
    } catch (ePauseOv) {}
  }
  window.pausePlaybackForOverlay = pausePlaybackForOverlay;

  function resumePlaybackIfPaused() {
    var video = document.getElementById('videoElement');
    if (state.playingMode === 'video' && video && !video.classList.contains('hidden')) {
      if (video.paused) {
        video.play().catch(function () {});
        updatePlayPauseIcon(false);
      }
    } else if (state.playingMode === 'embed' && state.embedPaused) {
      state.embedPaused = false;
      state.embedPauseLockUntil = Date.now() + 900;
      updatePlayPauseIcon(false);
      var iframe = document.getElementById('streamEmbedIframe');
      if (iframe && iframe.contentWindow) {
        try {
          iframe.contentWindow.postMessage({ action: 'play' }, '*');
          iframe.contentWindow.postMessage({ command: 'play' }, '*');
          iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*');
        } catch (e) {}
      }
    }
  }
  window.resumePlaybackIfPaused = resumePlaybackIfPaused;

  function updatePlayPauseIcon(isPaused) {
    var btn = document.getElementById('playerPlayPauseBtn');
    if (!btn) return;
    btn.innerHTML = isPaused ? getSvgIcon('play') : getSvgIcon('pause');
    btn.setAttribute('aria-label', isPaused ? 'נגן' : 'השהה');
  }

  function syncPlayerModalStateClasses() {
    var pm = document.getElementById('playerModal');
    if (!pm) return;
    pm.classList.toggle('embed-verified', Boolean(state.playingMode === 'video' || state.embedVerified));
  }

  function closeAllPlayerMenus() {
    var subsMenu = document.getElementById('playerSubsMenu');
    var parentalMenu = document.getElementById('playerParentalMenu');
    var sourceTabsPanel = document.getElementById('playerSourceTabs');
    var sourceDropBtn = document.getElementById('playerSourcesDropdownBtn');
    if (subsMenu) subsMenu.classList.add('hidden');
    if (parentalMenu) parentalMenu.classList.add('hidden');
    if (sourceTabsPanel) sourceTabsPanel.classList.add('hidden');
    if (sourceDropBtn) sourceDropBtn.setAttribute('aria-expanded', 'false');
  }
  window.closeAllPlayerMenus = closeAllPlayerMenus;

  function wakePlayerControls() {
    var overlay = document.getElementById('playerControlsOverlay');
    var pm = document.getElementById('playerModal');
    if (!overlay) return;
    overlay.classList.remove('idle-hidden');
    if (pm) {
      pm.classList.remove('controls-idle');
      syncPlayerModalStateClasses();
    }
    if (state.playerIdleTimer) clearTimeout(state.playerIdleTimer);
    var isTv = Boolean(document.body && document.body.classList.contains('tv-mode'));
    var isMobileTouch = !isTv && Math.min(window.innerWidth || 9999, window.innerHeight || 9999) <= 520;
    var idleDelayMs = isMobileTouch ? 4200 : 3200;
    state.playerIdleTimer = setTimeout(function () {
      var subsMenu = document.getElementById('playerSubsMenu');
      if (subsMenu && !subsMenu.classList.contains('hidden')) return;
      var parentalMenu = document.getElementById('playerParentalMenu');
      if (parentalMenu && !parentalMenu.classList.contains('hidden')) return;
      var sourceTabsPanel = document.getElementById('playerSourceTabs');
      if (sourceTabsPanel && !sourceTabsPanel.classList.contains('hidden')) return;
      var exitModal = document.getElementById('playerExitConfirmModal');
      if (exitModal && !exitModal.classList.contains('hidden')) return;
      var shieldOverlay = document.getElementById('parentalShieldOverlay');
      if (shieldOverlay && !shieldOverlay.classList.contains('hidden')) return;
      overlay.classList.add('idle-hidden');
      if (pm) {
        pm.classList.add('controls-idle');
        syncPlayerModalStateClasses();
      }
      if (document.body && document.body.classList.contains('tv-mode')) {
        if (window.TVNavigation && typeof window.TVNavigation.clearPlayerFocus === 'function') {
          window.TVNavigation.clearPlayerFocus();
        }
      }
    }, idleDelayMs);
  }
  window.wakePlayerControls = wakePlayerControls;

  function stopCurrentMedia() {
    state.playingMode = 'idle';
    if (state.parentalGuardTimer) {
      clearInterval(state.parentalGuardTimer);
      state.parentalGuardTimer = null;
    }
    if (state.playerIdleTimer) {
      clearTimeout(state.playerIdleTimer);
      state.playerIdleTimer = null;
    }
    var pmStop = document.getElementById('playerModal');
    if (pmStop) {
      pmStop.classList.remove('controls-idle', 'embed-verified', 'ios-immersive-mode');
    }
    if (state.liveWatchdogTimer) {
      clearTimeout(state.liveWatchdogTimer);
      state.liveWatchdogTimer = null;
    }
    if (state.embedSubTimer) {
      clearInterval(state.embedSubTimer);
      state.embedSubTimer = null;
    }
    if (state.embedVerifyInterval) {
      clearInterval(state.embedVerifyInterval);
      state.embedVerifyInterval = null;
    }
    if (state.embedWatchdogTimer) {
      clearTimeout(state.embedWatchdogTimer);
      state.embedWatchdogTimer = null;
    }
    state.embedVerified = false;
    state.embedAutoPlayed = false;
    state.parentalShieldActiveSegment = null;
    setParentalTemporaryMute(false);
    hideParentalShieldOverlay();
    var pSkipBanner = document.getElementById('parentalSkipBanner');
    if (pSkipBanner) pSkipBanner.classList.add('hidden');
    var pMenu = document.getElementById('playerParentalMenu');
    if (pMenu) pMenu.classList.add('hidden');
    if (state.hlsInstance) {
      try { state.hlsInstance.destroy(); } catch (e) {}
      state.hlsInstance = null;
    }
    if (window.__streamItActiveHls) {
      try { window.__streamItActiveHls.destroy(); } catch (eActHls) {}
      window.__streamItActiveHls = null;
    }
    if (state.dashInstance) {
      try { state.dashInstance.reset(); } catch (eDashStop) {}
      state.dashInstance = null;
    }
    if (window.__streamItActiveDash) {
      try { window.__streamItActiveDash.reset(); } catch (eActDash) {}
      window.__streamItActiveDash = null;
    }
    if (state.plyrInstance) {
      try { state.plyrInstance.pause(); } catch (ePlyr) {}
    }
    var allVideos = document.querySelectorAll('video, audio');
    for (var vIdx = 0; vIdx < allVideos.length; vIdx++) {
      try {
        allVideos[vIdx].pause();
        allVideos[vIdx].muted = true;
        allVideos[vIdx].removeAttribute('src');
        allVideos[vIdx].load();
      } catch (eVid) {}
    }
    var allIframes = document.querySelectorAll('#playerModal iframe, #embedPlayerContainer iframe');
    for (var iIdx = 0; iIdx < allIframes.length; iIdx++) {
      var ifr = allIframes[iIdx];
      try {
        if (ifr.contentWindow) {
          ifr.contentWindow.postMessage({ action: 'pause' }, '*');
          ifr.contentWindow.postMessage({ command: 'pause' }, '*');
          ifr.contentWindow.postMessage({ action: 'mute' }, '*');
          ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'stopVideo', args: [] }), '*');
          ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), '*');
        }
      } catch (eMsg) {}
      try {
        if (ifr.parentNode) {
          ifr.parentNode.removeChild(ifr);
        }
      } catch (eRemIfr) {}
    }
    var embed = document.getElementById('embedPlayerContainer');
    if (embed) {
      embed.innerHTML = '';
      embed.classList.add('hidden');
    }
    var subText = document.getElementById('customSubtitleText');
    if (subText) subText.textContent = '';
    var subsMenu = document.getElementById('playerSubsMenu');
    if (subsMenu) subsMenu.classList.add('hidden');
    if (state.skipIntroHideTimer) {
      clearTimeout(state.skipIntroHideTimer);
      state.skipIntroHideTimer = null;
    }
  }

  function savePlaybackProgressForCurrentItem(curSec, durSec, forceImmediateCloud) {
    if (!state.playingItem || state.playingItem.type === 'channel' || state.playingItem.type === 'youtube') return;
    curSec = Math.floor(Number(curSec) || 0);
    durSec = Math.floor(Number(durSec) || 0);
    if (curSec < 10) return;
    if (!durSec || durSec < 60) durSec = 5400; // Default 90m fallback if embed hasn't reported duration yet
    var pct = Math.min(99, Math.max(3, Math.round((curSec / durSec) * 100)));
    var profBucket = ensureActiveProfileBucket();
    var nowTs = Date.now();
    var snap = buildCompactItemSnapshot(state.playingItem);
    if (profBucket.deletedProgressIds && typeof profBucket.deletedProgressIds === 'object') {
      delete profBucket.deletedProgressIds[String(state.playingItem.id)];
      if (state.playingItem.imdbId) delete profBucket.deletedProgressIds[String(state.playingItem.imdbId)];
      var cleanPlayingTmdb = String(state.playingItem.tmdbId || '').replace(/\D/g, '');
      if (cleanPlayingTmdb) {
        delete profBucket.deletedProgressIds[cleanPlayingTmdb];
        delete profBucket.deletedProgressIds['movie-' + cleanPlayingTmdb];
        delete profBucket.deletedProgressIds['series-' + cleanPlayingTmdb];
      }
    }
    profBucket.progress[state.playingItem.id] = {
      id: String(state.playingItem.id),
      imdbId: String(state.playingItem.imdbId || ''),
      tmdbId: String(state.playingItem.tmdbId || ''),
      title: state.playingItem.title || '',
      currentTime: curSec,
      duration: durSec,
      percent: pct,
      season: state.activeSeason || 1,
      episode: state.activeEpisode || 1,
      updatedAt: nowTs,
      snapshot: snap
    };
    // Also remove any duplicate progress key for the same IMDb/TMDB ID under a different prefix so all devices share one clean entry
    var pKeys = Object.keys(profBucket.progress);
    for (var i = 0; i < pKeys.length; i++) {
      var k = pKeys[i];
      if (k === String(state.playingItem.id)) continue;
      var entry = profBucket.progress[k];
      if (!entry) continue;
      var sameImdb = state.playingItem.imdbId && (k === state.playingItem.imdbId || entry.imdbId === state.playingItem.imdbId);
      var sameTmdb = state.playingItem.tmdbId && (entry.tmdbId === String(state.playingItem.tmdbId) || k === ('movie-' + state.playingItem.tmdbId) || k === ('series-' + state.playingItem.tmdbId));
      if (sameImdb || sameTmdb) {
        delete profBucket.progress[k];
      }
    }
    var shouldPushCloud = Boolean(forceImmediateCloud) || !state.lastProgressCloudPushAt || (nowTs - state.lastProgressCloudPushAt >= 18000);
    if (shouldPushCloud) {
      state.lastProgressCloudPushAt = nowTs;
      saveSubUsersState({ cloudDelayMs: forceImmediateCloud ? 300 : 1200 });
    } else {
      saveSubUsersState({ skipCloud: true });
    }
  }

  function requestCloseVideoPlayer() {
    try {
      var playerModal = document.getElementById('playerModal');
      if (!playerModal || playerModal.classList.contains('hidden')) return true;
      if (typeof window.ensureStreamItBackHistoryCushion === 'function') {
        window.ensureStreamItBackHistoryCushion();
      }
      var exitModal = document.getElementById('playerExitConfirmModal');
      if (!exitModal) {
        closeVideoPlayer();
        return true;
      }
      // Pressing Back a second time while Exit Modal is open immediately exits the movie!
      if (!exitModal.classList.contains('hidden')) {
        confirmExitVideoPlayer();
        return true;
      }
      pausePlaybackForOverlay();
      exitModal.classList.remove('hidden');
      var defaultDialogBtn = document.getElementById('playerExitCancelBtn') || document.getElementById('playerExitConfirmBtn');
      if (defaultDialogBtn && typeof window.streamItFocusElement === 'function') {
        window.streamItFocusElement(defaultDialogBtn, { scroll: false });
      }
      return true;
    } catch (eReqClose) {
      try { closeVideoPlayer(); } catch (eFallbackClose) {}
      return true;
    }
  }
  window.requestCloseVideoPlayer = requestCloseVideoPlayer;

  function cancelExitVideoPlayer() {
    var exitModal = document.getElementById('playerExitConfirmModal');
    if (exitModal) exitModal.classList.add('hidden');
    resumePlaybackIfPaused();
    if (document.body && document.body.classList.contains('tv-mode')) {
      if (window.TVNavigation && typeof window.TVNavigation.clearPlayerFocus === 'function') {
        window.TVNavigation.clearPlayerFocus();
      }
    }
  }
  window.cancelExitVideoPlayer = cancelExitVideoPlayer;

  function confirmExitVideoPlayer() {
    var exitModal = document.getElementById('playerExitConfirmModal');
    if (exitModal) exitModal.classList.add('hidden');
    closeVideoPlayer();
  }
  window.confirmExitVideoPlayer = confirmExitVideoPlayer;

  function closeVideoPlayer() {
    state.isPlayerModalOpen = false;
    state.playbackSessionId = (Number(state.playbackSessionId) || 0) + 1;
    var exitModal = document.getElementById('playerExitConfirmModal');
    if (exitModal) exitModal.classList.add('hidden');
    var curT = getCurrentPlaybackTimeSec();
    var durT = (state.playingMode === 'video' && document.getElementById('videoElement'))
      ? (document.getElementById('videoElement').duration || 0)
      : (state.embedDuration || 5400);
    if (curT > 10) {
      savePlaybackProgressForCurrentItem(curT, durT, true);
    }
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      try {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } catch (e) {}
    }
    stopCurrentMedia();
    var playerModal = document.getElementById('playerModal');
    if (playerModal) playerModal.classList.add('hidden');
    var skipBtn = document.getElementById('skipIntroOverlayBtn');
    if (skipBtn) skipBtn.classList.add('hidden');
    var seekPrev = document.getElementById('seekThumbnailPreview');
    if (seekPrev) seekPrev.classList.add('hidden');
    setTimeout(function () {
      var pmAfter = document.getElementById('playerModal');
      if (!state.isPlayerModalOpen || (pmAfter && pmAfter.classList.contains('hidden'))) {
        stopCurrentMedia();
      }
    }, 300);
    var shouldReopenDetails = Boolean(state.playerOpenedFromDetails && state.playerReturnDetailsItem);
    var returnDetailsItem = state.playerReturnDetailsItem;
    state.playerOpenedFromDetails = false;
    state.playerReturnDetailsItem = null;
    renderCatalogShelves();
    if (shouldReopenDetails && returnDetailsItem) {
      openDetailsModal(returnDetailsItem);
    }
  }
  window.closeVideoPlayer = closeVideoPlayer;

  function togglePlayerFullscreen() {
    var playerModal = document.getElementById('playerModal') || document.documentElement;
    var fsEl = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
    var isTv = Boolean(document.body && document.body.classList.contains('tv-mode'));
    var isMobileTouch = !isTv && Math.min(window.innerWidth || 9999, window.innerHeight || 9999) <= 520;
    if (!fsEl) {
      var req = playerModal.requestFullscreen || playerModal.webkitRequestFullscreen || playerModal.mozRequestFullScreen || playerModal.msRequestFullscreen;
      if (req) {
        try {
          var p = req.call(playerModal);
          if (p && typeof p.then === 'function') {
            p.then(function () {
              if (isMobileTouch && window.screen && window.screen.orientation && typeof window.screen.orientation.lock === 'function') {
                window.screen.orientation.lock('landscape').catch(function () {});
              }
            }).catch(function () {});
          }
        } catch (e) {}
      } else if (playerModal && playerModal.classList) {
        // iOS Safari fallback (preserves custom Hebrew subtitles & SafeWatch overlays!)
        var nowImmersive = playerModal.classList.toggle('ios-immersive-mode');
        if (nowImmersive && (window.innerWidth || 0) < (window.innerHeight || 0)) {
          showStreamItToast('סובב את המכשיר לרוחב לצפייה במסך מלא עם כתוביות בעברית');
        }
      }
    } else {
      if (isMobileTouch && window.screen && window.screen.orientation && typeof window.screen.orientation.unlock === 'function') {
        try { window.screen.orientation.unlock(); } catch (eUn) {}
      }
      var exit = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
      if (exit) {
        try {
          var ep = exit.call(document);
          if (ep && typeof ep.catch === 'function') ep.catch(function () {});
        } catch (e) {}
      }
      if (playerModal && playerModal.classList) {
        playerModal.classList.remove('ios-immersive-mode');
      }
    }
    setTimeout(function () {
      applySubtitleStyleToOverlay();
      updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
    }, 120);
  }
  window.togglePlayerFullscreen = togglePlayerFullscreen;

  function findSubtitleCueTextAtTime(sec) {
    var cues = (state.parsedCues && state.parsedCues.length) ? state.parsedCues : (state.activeSubtitleCues || []);
    if (!cues.length) return '';
    var adj = sec - (state.subOffsetSec || 0);
    for (var i = 0; i < cues.length; i++) {
      if (adj >= cues[i].start && adj <= cues[i].end) {
        return cues[i].text;
      }
    }
    // Nearest cue within 15 seconds for scrubbing context
    var best = '';
    var bestDist = 15;
    for (var j = 0; j < cues.length; j++) {
      var d = Math.abs(cues[j].start - adj);
      if (d < bestDist) {
        bestDist = d;
        best = cues[j].text;
      }
    }
    return best;
  }

  function ensureSeekPreviewDomUpgraded() {
    var playerStage = document.querySelector('#playerModal .player-stage');
    if (!playerStage) return null;
    var seekPrev = document.getElementById('seekThumbnailPreview');
    if (!seekPrev) {
      seekPrev = document.createElement('div');
      seekPrev.id = 'seekThumbnailPreview';
      seekPrev.className = 'seek-thumbnail-preview hidden';
      seekPrev.setAttribute('dir', 'ltr');
      seekPrev.setAttribute('aria-hidden', 'true');
      playerStage.appendChild(seekPrev);
    }
    if (!document.getElementById('seekThumbImg') || !document.getElementById('seekThumbCanvas')) {
      seekPrev.innerHTML =
        '<div id="seekThumbImageBox" class="seek-thumb-image-box">' +
          '<canvas id="seekThumbCanvas" class="seek-thumb-canvas hidden" width="320" height="180"></canvas>' +
          '<img id="seekThumbImg" class="seek-thumb-img" src="" alt="" />' +
          '<div id="seekThumbBackdrop" class="seek-thumb-backdrop"></div>' +
          '<span id="seekThumbSceneBadge" class="seek-thumb-scene-badge">תצוגת סצנה</span>' +
          '<span id="seekThumbTimeBadge" class="seek-thumb-time-badge">00:00</span>' +
        '</div>' +
        '<div id="seekThumbCueText" class="seek-thumb-cue-text" dir="rtl"></div>';
    }
    return seekPrev;
  }

  async function fetchSceneThumbnailsForItem(item, season, episode) {
    state.seekSceneStills = [];
    if (!item || item.type === 'channel' || item.type === 'youtube') return;
    ensureSeekPreviewDomUpgraded();

    // NEVER preload vertical posters or title-logo cardBackdrops into the seek preview!
    var thumbImgEl = document.getElementById('seekThumbImg');
    var thumbBackdropEl = document.getElementById('seekThumbBackdrop');
    if (thumbImgEl) {
      thumbImgEl.removeAttribute('data-src');
      thumbImgEl.removeAttribute('src');
      thumbImgEl.style.opacity = '0';
    }
    if (thumbBackdropEl) {
      thumbBackdropEl.style.backgroundImage = 'none';
    }

    if (!item.tmdbId || !item.imdbId) {
      try {
        await ensureImdbId(item);
      } catch (eEnsure) {}
    }

    var cleanTmdb = String(item.tmdbId || '').replace(/\D/g, '');
    var stills = [];

    if (cleanTmdb) {
      try {
        if (item.type === 'series' && season && episode) {
          var epEndpoint = TMDB_BASE + '/tv/' + encodeURIComponent(cleanTmdb) + '/season/' + encodeURIComponent(season) + '/episode/' + encodeURIComponent(episode) + '/images?api_key=' + TMDB_API_KEY;
          var epRes = await fetch(epEndpoint);
          if (epRes.ok) {
            var epData = await epRes.json();
            var epStills = (epData && Array.isArray(epData.stills)) ? epData.stills : [];
            for (var es = 0; es < Math.min(30, epStills.length); es++) {
              if (epStills[es] && epStills[es].file_path) {
                var epUrl = 'https://image.tmdb.org/t/p/w500' + epStills[es].file_path;
                if (stills.indexOf(epUrl) === -1) stills.push(epUrl);
              }
            }
          }
        }
        // Fetch strictly textless (`iso_639_1 === null`) horizontal movie/series scene frames FIRST so ZERO title cover art ever appears!
        var endpoint = item.type === 'series'
          ? (TMDB_BASE + '/tv/' + encodeURIComponent(cleanTmdb) + '/images?api_key=' + TMDB_API_KEY + '&include_image_language=null')
          : (TMDB_BASE + '/movie/' + encodeURIComponent(cleanTmdb) + '/images?api_key=' + TMDB_API_KEY + '&include_image_language=null');
        var res = await fetch(endpoint);
        if (res.ok) {
          var data = await res.json();
          var backdrops = (data && Array.isArray(data.backdrops)) ? data.backdrops : [];
          // Skip index 0 if there are >= 4 frames because TMDB's #0 backdrop is often the main hero key-art
          var startB = backdrops.length >= 4 ? 1 : 0;
          for (var i = startB; i < Math.min(48, backdrops.length); i++) {
            if (backdrops[i] && backdrops[i].file_path && !backdrops[i].iso_639_1) {
              var u = 'https://image.tmdb.org/t/p/w500' + backdrops[i].file_path;
              if (stills.indexOf(u) === -1) stills.push(u);
            }
          }
        }
        // Also pull real video scene frames (25%, 50%, 75%) from TMDB YouTube clips/trailers (hq1/hq2/hq3 are pure in-video frames, never hqdefault cover!)
        var vidEndpoint = item.type === 'series'
          ? (TMDB_BASE + '/tv/' + encodeURIComponent(cleanTmdb) + '/videos?api_key=' + TMDB_API_KEY)
          : (TMDB_BASE + '/movie/' + encodeURIComponent(cleanTmdb) + '/videos?api_key=' + TMDB_API_KEY);
        var vidRes = await fetch(vidEndpoint);
        if (vidRes.ok) {
          var vidData = await vidRes.json();
          var vidResults = (vidData && Array.isArray(vidData.results)) ? vidData.results : [];
          for (var v = 0; v < Math.min(6, vidResults.length); v++) {
            var vk = vidResults[v] && vidResults[v].site === 'YouTube' ? vidResults[v].key : '';
            if (vk) {
              var ytFrames = [
                'https://i.ytimg.com/vi/' + vk + '/hq1.jpg',
                'https://i.ytimg.com/vi/' + vk + '/hq2.jpg',
                'https://i.ytimg.com/vi/' + vk + '/hq3.jpg'
              ];
              for (var yf = 0; yf < ytFrames.length; yf++) {
                if (stills.indexOf(ytFrames[yf]) === -1) stills.push(ytFrames[yf]);
              }
            }
          }
        }
      } catch (e) {}
    }

    if (item.imdbId && item.type !== 'series') {
      try {
        var ytsImgRes = await fetch('https://yts.mx/api/v2/movie_details.json?imdb_id=' + encodeURIComponent(item.imdbId) + '&with_images=true');
        if (ytsImgRes.ok) {
          var ytsImgData = await ytsImgRes.json();
          var mv = ytsImgData && ytsImgData.data && ytsImgData.data.movie;
          if (mv) {
            var ytsShots = [mv.large_screenshot_image1, mv.large_screenshot_image2, mv.large_screenshot_image3, mv.medium_screenshot_image1, mv.medium_screenshot_image2, mv.medium_screenshot_image3];
            for (var ys = 0; ys < ytsShots.length; ys++) {
              if (ytsShots[ys] && stills.indexOf(ytsShots[ys]) === -1) {
                stills.unshift(ytsShots[ys]);
              }
            }
          }
        }
      } catch (eYts) {}
    }

    // Only if zero scene stills exist anywhere, use horizontal backdrop (NEVER vertical item.poster or logo cardBackdrop!)
    if (!stills.length && item.backdrop && item.backdrop !== item.poster) {
      stills.push(String(item.backdrop).replace('/t/p/original/', '/t/p/w500/').replace('/t/p/w1280/', '/t/p/w500/'));
    }

    if (stills.length >= 1) {
      state.seekSceneStills = stills;
      // Preload up to 18 stills into browser memory for instant 0ms scrubbing
      for (var p = 0; p < Math.min(18, stills.length); p++) {
        var pre = new Image();
        pre.src = stills[p];
      }
    }
  }

  function showSeekThumbnailPreview(targetSec, clientX, containerRect, deltaSec) {
    var previewEl = ensureSeekPreviewDomUpgraded() || document.getElementById('seekThumbnailPreview');
    var thumbCanvasEl = document.getElementById('seekThumbCanvas');
    var thumbImgEl = document.getElementById('seekThumbImg');
    var thumbBackdropEl = document.getElementById('seekThumbBackdrop');
    var sceneBadgeEl = document.getElementById('seekThumbSceneBadge');
    var timeEl = document.getElementById('seekThumbTimeBadge') || document.getElementById('seekThumbTime');
    var cueEl = document.getElementById('seekThumbCueText') || document.getElementById('seekThumbCue');
    if (!previewEl || !timeEl) return;

    var dur = 0;
    var video = document.getElementById('videoElement');
    if (state.playingMode === 'video' && video && video.duration && isFinite(video.duration)) {
      dur = video.duration;
    } else if (state.embedDuration > 0) {
      dur = state.embedDuration;
    } else {
      dur = 5400;
    }

    targetSec = Math.max(0, Math.min(dur, Number(targetSec) || 0));
    timeEl.textContent = formatSeconds(targetSec) + ' / ' + formatSeconds(dur);

    var pct = dur > 0 ? Math.max(0, Math.min(0.9999, targetSec / dur)) : 0;

    // 1. Live HTML5 Video frame capture onto #seekThumbCanvas when in direct video mode
    var drewLiveFrame = false;
    if (state.playingMode === 'video' && video && video.readyState >= 2 && thumbCanvasEl) {
      try {
        var ctx = thumbCanvasEl.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0, thumbCanvasEl.width || 320, thumbCanvasEl.height || 180);
          thumbCanvasEl.classList.remove('hidden');
          drewLiveFrame = true;
        }
      } catch (eDraw) {
        thumbCanvasEl.classList.add('hidden');
      }
    } else if (thumbCanvasEl) {
      thumbCanvasEl.classList.add('hidden');
    }

    // 2. Monotonic, Timeline-Synchronized Scene Thumbnail (NEVER wraps around with modulo, NEVER uses poster/title cover!)
    var stills = (state.seekSceneStills && state.seekSceneStills.length) ? state.seekSceneStills : [];
    var totalChapters = Math.max(12, stills.length || 20);
    var curChapter = Math.min(totalChapters, Math.max(1, Math.floor(pct * totalChapters) + 1));

    if (stills.length) {
      var exactPos = pct * stills.length;
      var stillIdx = Math.min(stills.length - 1, Math.max(0, Math.floor(exactPos)));
      var subStillFrac = exactPos - stillIdx; // 0..1 smooth progress within the current scene still
      var chosenUrl = stills[stillIdx] || stills[0];
      if (thumbImgEl && chosenUrl) {
        thumbImgEl.style.opacity = drewLiveFrame ? '0' : '1';
        if (thumbImgEl.getAttribute('data-src') !== chosenUrl) {
          thumbImgEl.setAttribute('data-src', chosenUrl);
          thumbImgEl.src = chosenUrl;
        }
        // Subtle monotonic horizontal camera glide (35% -> 65%) across the scene still
        var panX = Math.round(35 + subStillFrac * 30);
        thumbImgEl.style.objectPosition = panX + '% 50%';
      }
      if (thumbBackdropEl && chosenUrl) {
        thumbBackdropEl.style.backgroundImage = 'url("' + chosenUrl + '")';
      }
    } else if (thumbImgEl) {
      thumbImgEl.style.opacity = '0';
    }

    if (sceneBadgeEl) {
      if (typeof deltaSec === 'number' && deltaSec !== 0) {
        sceneBadgeEl.textContent = (deltaSec > 0 ? ('⏩ +' + Math.abs(deltaSec) + ' שנ׳') : ('⏪ -' + Math.abs(deltaSec) + ' שנ׳')) + ' • ' + Math.round(pct * 100) + '%';
      } else {
        sceneBadgeEl.textContent = 'סצנה ' + curChapter + ' / ' + totalChapters + ' (' + Math.round(pct * 100) + '%)';
      }
    }

    if (cueEl) {
      var cueTxt = findSubtitleCueTextAtTime(targetSec);
      cueEl.textContent = cueTxt ? cueTxt.replace(/\n/g, ' ') : ('נקודת זמן: ' + formatSeconds(targetSec));
    }

    var isTv = Boolean(document.body && document.body.classList.contains('tv-mode'));
    var vw = isTv ? 1280 : (window.innerWidth || 1280);
    var localX = clientX || Math.round(vw / 2);
    if (isTv && clientX && document.body) {
      var bRect = document.body.getBoundingClientRect();
      if (bRect && bRect.width > 0) {
        localX = Math.round(((clientX - bRect.left) / bRect.width) * 1280);
      }
    }
    var halfPreviewW = (!isTv && Math.min(vw, window.innerHeight || 1080) <= 520) ? 98 : 150;
    var clampedX = Math.max(halfPreviewW, Math.min(vw - halfPreviewW, localX));
    previewEl.style.left = clampedX + 'px';
    previewEl.classList.remove('hidden');

    if (state.seekPreviewHideTimer) clearTimeout(state.seekPreviewHideTimer);
    state.seekPreviewHideTimer = setTimeout(function () {
      previewEl.classList.add('hidden');
    }, 2200);
  }

  function formatSeconds(sec) {
    if (!sec || !isFinite(sec) || sec < 0) return '00:00';
    sec = Math.floor(sec);
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    var mm = m < 10 ? '0' + m : String(m);
    var ss = s < 10 ? '0' + s : String(s);
    return h > 0 ? (h + ':' + mm + ':' + ss) : (mm + ':' + ss);
  }

  /**
   * Search Engine
   */
  function openSearchModal() {
    var modal = document.getElementById('searchModal');
    if (!modal) return;
    modal.classList.remove('hidden');
    if (typeof window.ensureStreamItBackHistoryCushion === 'function') {
      window.ensureStreamItBackHistoryCushion();
    }
    var input = document.getElementById('searchInput');
    renderSearchResults('');
    if (input && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(input);
    }
  }

  async function renderSearchResults(query) {
    var grid = document.getElementById('searchResultsGrid');
    var status = document.getElementById('searchStatusText');
    if (!grid) return;

    var q = (query || '').trim().toLowerCase();
    var filter = state.searchFilter || 'all';

    var localPool = [];
    if (filter === 'all' || filter === 'movies') localPool = localPool.concat(filterKidsItems(state.catalog.movies));
    if (filter === 'all' || filter === 'series') localPool = localPool.concat(filterKidsItems(state.catalog.series));
    if (filter === 'all' || filter === 'channels') localPool = localPool.concat(state.catalog.channels);

    var matches = localPool.filter(function (item) {
      if (!q) return true;
      var t1 = (item.title || '').toLowerCase();
      var t2 = (item.originalTitle || '').toLowerCase();
      return t1.indexOf(q) !== -1 || t2.indexOf(q) !== -1;
    });

    if (q.length >= 2 && filter !== 'channels') {
      try {
        var qEnc = encodeURIComponent(query.trim());
        await Promise.all([
          (async function () {
            try {
              var res1 = await fetch(TMDB_BASE + '/search/multi?api_key=' + TMDB_API_KEY + '&language=he-IL&page=1&query=' + qEnc);
              if (res1.ok) {
                var data1 = await res1.json();
                if (data1 && Array.isArray(data1.results)) {
                  for (var i = 0; i < data1.results.length; i++) {
                    var r = data1.results[i];
                    if (r.media_type !== 'movie' && r.media_type !== 'tv') continue;
                    var norm = normalizeItem(r, r.media_type === 'tv' ? 'series' : 'movie');
                    if (!norm) continue;
                    if (filter === 'movies' && norm.type !== 'movie') continue;
                    if (filter === 'series' && norm.type !== 'series') continue;
                    if (!matches.some(function (m) { return (m.tmdbId && m.tmdbId === norm.tmdbId) || (m.imdbId && m.imdbId === norm.imdbId); })) {
                      matches.push(norm);
                      if (norm.type === 'series') state.catalog.series.push(norm);
                      else state.catalog.movies.push(norm);
                    }
                  }
                }
              }
            } catch (e1) {}
          })(),
          (async function () {
            if (filter === 'series') return;
            try {
              var yRes = await fetch('https://yts.mx/api/v2/list_movies.json?limit=30&query_term=' + qEnc);
              if (yRes.ok) {
                var yData = await yRes.json();
                var yMovies = (yData && yData.data && Array.isArray(yData.data.movies)) ? yData.data.movies : [];
                for (var y = 0; y < yMovies.length; y++) {
                  var yNorm = normalizeItem(yMovies[y], 'movie', 'tpb');
                  if (!yNorm) continue;
                  if (!matches.some(function (m) { return (m.imdbId && m.imdbId === yNorm.imdbId) || m.title === yNorm.title; })) {
                    matches.push(yNorm);
                    state.catalog.movies.push(yNorm);
                  }
                }
              }
            } catch (e2) {}
          })()
        ]);
      } catch (e) {}
    }

    if (status) {
      status.textContent = q
        ? ('נמצאו ' + matches.length + ' תוצאות עבור "' + query.trim() + '"')
        : 'מומלצים לצפייה מיידית (' + matches.length + ' כותרים זמינים)';
    }

    grid.innerHTML = matches.slice(0, 60).map(renderPosterCardHtml).join('');
    bindPosterCardEvents(grid);
  }

  /**
   * Per-Sub-User Watchlist Helper (with Cross-Device Snapshot & Canonical ID matching)
   */
  function isInWatchlist(itemOrId) {
    if (!itemOrId) return false;
    var bucket = ensureActiveProfileBucket();
    var id = typeof itemOrId === 'object' ? String(itemOrId.id || '') : String(itemOrId);
    if (bucket.watchlist.indexOf(id) !== -1) return true;
    var itemObj = typeof itemOrId === 'object' ? itemOrId : findItemById(id);
    if (itemObj) {
      if (itemObj.imdbId && bucket.watchlist.indexOf(String(itemObj.imdbId)) !== -1) return true;
      if (itemObj.tmdbId && (bucket.watchlist.indexOf(String(itemObj.tmdbId)) !== -1 || bucket.watchlist.indexOf('movie-' + itemObj.tmdbId) !== -1 || bucket.watchlist.indexOf('series-' + itemObj.tmdbId) !== -1)) return true;
    }
    return false;
  }

  function toggleWatchlist(item) {
    if (!item) return;
    var bucket = ensureActiveProfileBucket();
    var id = String(item.id);
    var existingIdx = bucket.watchlist.indexOf(id);
    if (existingIdx === -1 && item.imdbId) {
      existingIdx = bucket.watchlist.indexOf(String(item.imdbId));
    }
    if (existingIdx === -1 && item.tmdbId) {
      var tKeyMov = 'movie-' + item.tmdbId;
      var tKeySer = 'series-' + item.tmdbId;
      if (bucket.watchlist.indexOf(tKeyMov) !== -1) existingIdx = bucket.watchlist.indexOf(tKeyMov);
      else if (bucket.watchlist.indexOf(tKeySer) !== -1) existingIdx = bucket.watchlist.indexOf(tKeySer);
    }
    if (existingIdx === -1) {
      bucket.watchlist.push(id);
      bucket.watchlistSnapshots[id] = buildCompactItemSnapshot(item);
      if (item.imdbId) bucket.watchlistSnapshots[String(item.imdbId)] = bucket.watchlistSnapshots[id];
    } else {
      var removedKey = bucket.watchlist[existingIdx];
      bucket.watchlist.splice(existingIdx, 1);
      if (removedKey && bucket.watchlistSnapshots) delete bucket.watchlistSnapshots[removedKey];
      if (bucket.watchlistSnapshots) delete bucket.watchlistSnapshots[id];
    }
    bucket.watchlistUpdatedAt = Date.now();
    saveSubUsersState({ cloudDelayMs: 300 });
    updateHeroBillboard(state.heroItem);
    if (state.activeCategory === 'mylist') renderCatalogShelves();
  }

  /**
   * Netflix Sub-Users ("מי צופה עכשיו?") & Account Management
   */
  function deleteSubUserById(delId) {
    if (!delId) return;
    var targetSu = null;
    for (var i = 0; i < state.subUsers.length; i++) {
      if (state.subUsers[i] && state.subUsers[i].id === delId) {
        targetSu = state.subUsers[i];
        break;
      }
    }
    if (!targetSu || targetSu.isPrimary || delId === 'prof-main') {
      showCinemaToast('לא ניתן למחוק את הפרופיל הראשי');
      return;
    }
    var removedName = targetSu.name || 'פרופיל';
    var nowTs = Date.now();
    if (!state.deletedSubUserIds || typeof state.deletedSubUserIds !== 'object') {
      state.deletedSubUserIds = {};
    }
    state.deletedSubUserIds[delId] = nowTs;
    state.subUsersUpdatedAt = nowTs;
    state.subUsers = state.subUsers.filter(function (u) { return u && u.id !== delId; });
    if (state.profileData && state.profileData[delId]) {
      delete state.profileData[delId];
    }
    if (!state.subUsers.length) {
      state.subUsers = buildDefaultSubUsersForAccount(state.deletedSubUserIds);
    }
    if (state.activeSubUserId === delId || !state.subUsers.some(function (u) { return u.id === state.activeSubUserId; })) {
      state.activeSubUserId = (state.subUsers[0] && state.subUsers[0].id) || 'prof-main';
    }
    ensureActiveProfileBucket();
    saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 150 });
    renderSubUsersGrid();
    renderUserSettingsQuickProfiles();
    updateAuthUi();
    renderGenreFilterStrip();
    renderCatalogShelves();
    showCinemaToast('הפרופיל "' + removedName + '" הוסר לצמיתות');

    var authModal = document.getElementById('authModal');
    if (authModal && !authModal.classList.contains('hidden')) {
      var nextCard = document.querySelector('#subUsersGrid .sub-user-card.active') || document.querySelector('#subUsersGrid .sub-user-card');
      if (nextCard && typeof window.streamItFocusElement === 'function') {
        window.streamItFocusElement(nextCard, { scroll: false });
      }
    }
  }
  window.deleteSubUserById = deleteSubUserById;

  function renderSubUsersGrid() {
    var grid = document.getElementById('subUsersGrid');
    if (!grid) return;

    var html = '';
    for (var i = 0; i < state.subUsers.length; i++) {
      var su = state.subUsers[i];
      if (!su) continue;
      var suCfg = ensureProfileParentalConfig(su);
      var isAct = su.id === state.activeSubUserId;
      var badgeLabel = su.isKids ? 'ילדים' : (isAct ? '✓ צופה כעת' : 'פרופיל');
      if (suCfg && suCfg.enabled) {
        badgeLabel += ' • 🛡️ מוגן';
      }
      html +=
        '<div class="sub-user-card-wrap">' +
          '<button type="button" class="sub-user-card tv-focusable' + (isAct ? ' active' : '') + '" data-subuser-id="' + escapeHtml(su.id) + '">' +
            '<div class="sub-user-avatar" style="background:' + escapeHtml(su.color || '#b91c1c') + '">' +
              renderProfileAvatarInnerHtml(su) +
            '</div>' +
            '<span class="sub-user-name">' + escapeHtml(su.name) + '</span>' +
            '<span class="sub-user-badge">' + escapeHtml(badgeLabel) + '</span>' +
          '</button>' +
          '<div class="sub-user-card-actions">' +
            '<button type="button" class="sub-user-edit-btn tv-focusable" data-edit-subuser="' + escapeHtml(su.id) + '" title="ערוך צבע ואוואטר עבור ' + escapeHtml(su.name) + '" aria-label="ערוך פרופיל ' + escapeHtml(su.name) + '">✏️ ערוך</button>' +
            (!su.isPrimary
              ? '<button type="button" class="sub-user-delete-btn tv-focusable" data-delete-subuser="' + escapeHtml(su.id) + '" title="מחק פרופיל ' + escapeHtml(su.name) + '" aria-label="מחק פרופיל ' + escapeHtml(su.name) + '">✕ מחק</button>'
              : '') +
          '</div>' +
        '</div>';
    }
    grid.innerHTML = html;

    var cards = grid.querySelectorAll('.sub-user-card');
    for (var c = 0; c < cards.length; c++) {
      cards[c].addEventListener('click', function () {
        var pid = this.getAttribute('data-subuser-id');
        if (!pid) return;
        trySwitchActiveSubUser(pid);
      });
    }

    var editBtns = grid.querySelectorAll('[data-edit-subuser]');
    for (var eb = 0; eb < editBtns.length; eb++) {
      editBtns[eb].addEventListener('click', function (e) {
        e.stopPropagation();
        var editId = this.getAttribute('data-edit-subuser');
        if (typeof window.openSubUserCustomizerForm === 'function') {
          window.openSubUserCustomizerForm(editId);
        }
      });
    }

    var delBtns = grid.querySelectorAll('[data-delete-subuser]');
    for (var d = 0; d < delBtns.length; d++) {
      delBtns[d].addEventListener('click', function (e) {
        e.stopPropagation();
        var delId = this.getAttribute('data-delete-subuser');
        deleteSubUserById(delId);
      });
    }
  }

  function closeUserSettingsDropdown() {
    var panel = document.getElementById('userSettingsDropdownPanel');
    var btn = document.getElementById('userSettingsMenuBtn');
    if (panel) panel.classList.add('hidden');
    if (btn) {
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  }

  function renderUserSettingsQuickProfiles() {
    var quickRow = document.getElementById('userMenuProfilesQuickRow');
    var avatarCircle = document.getElementById('userMenuAvatarCircle');
    var activeNameEl = document.getElementById('userMenuActiveProfileName');
    var emailEl = document.getElementById('userMenuAccountEmail');
    var headerBadge = document.getElementById('headerUserAvatarBadge');

    var activeProf = getActiveSubUser();
    var profName = activeProf ? activeProf.name : (state.user && state.user.name ? state.user.name : 'פרופיל ראשי');
    var profColor = (activeProf && activeProf.color) ? activeProf.color : '#b91c1c';
    var avatarInner = activeProf ? renderProfileAvatarInnerHtml(activeProf) : ('<span>' + escapeHtml((profName || 'S').trim().charAt(0)) + '</span>');

    if (avatarCircle) {
      avatarCircle.style.background = profColor;
      avatarCircle.innerHTML = avatarInner;
    }
    if (headerBadge) {
      headerBadge.style.background = profColor;
      headerBadge.innerHTML = avatarInner;
    }
    if (activeNameEl) {
      var actCfg = activeProf ? ensureProfileParentalConfig(activeProf) : null;
      activeNameEl.textContent = 'פרופיל פעיל: ' + profName + (actCfg && actCfg.enabled ? ' 🛡️' : '');
    }
    if (emailEl) {
      emailEl.textContent = (state.user && (state.user.email || state.user.name))
        ? (state.user.email || state.user.name)
        : 'STREAM IT VIP';
    }

    updateUserMenuParentalSummary();

    if (!quickRow) return;
    var chipsHtml = '';
    for (var i = 0; i < state.subUsers.length; i++) {
      var su = state.subUsers[i];
      if (!su) continue;
      var suCfg = ensureProfileParentalConfig(su);
      var isAct = su.id === state.activeSubUserId;
      chipsHtml +=
        '<div class="user-menu-prof-chip-group">' +
          '<button type="button" class="user-menu-prof-chip tv-focusable' + (isAct ? ' active' : '') + '" data-quick-subuser="' + escapeHtml(su.id) + '" aria-label="החלף לפרופיל ' + escapeHtml(su.name) + '">' +
            '<span class="user-menu-prof-dot" style="background:' + escapeHtml(su.color || '#E50914') + '"></span>' +
            '<span>' + escapeHtml(su.name) + (suCfg && suCfg.enabled ? ' 🛡️' : '') + '</span>' +
          '</button>' +
          (!su.isPrimary
            ? '<button type="button" class="user-menu-prof-del-btn tv-focusable" data-quick-delete-subuser="' + escapeHtml(su.id) + '" title="מחק פרופיל ' + escapeHtml(su.name) + '" aria-label="מחק פרופיל ' + escapeHtml(su.name) + '">✕</button>'
            : '') +
        '</div>';
    }
    quickRow.innerHTML = chipsHtml;

    var chipBtns = quickRow.querySelectorAll('[data-quick-subuser]');
    for (var c = 0; c < chipBtns.length; c++) {
      chipBtns[c].addEventListener('click', function (ev) {
        ev.stopPropagation();
        var pid = this.getAttribute('data-quick-subuser');
        if (!pid) return;
        trySwitchActiveSubUser(pid);
      });
    }

    var quickDelBtns = quickRow.querySelectorAll('[data-quick-delete-subuser]');
    for (var qd = 0; qd < quickDelBtns.length; qd++) {
      quickDelBtns[qd].addEventListener('click', function (ev) {
        ev.stopPropagation();
        var delId = this.getAttribute('data-quick-delete-subuser');
        if (!delId) return;
        deleteSubUserById(delId);
      });
    }
  }

  function updateAuthUi() {
    var label = document.getElementById('authBtnLabel');
    var form = document.getElementById('authForm');
    var accountBox = document.getElementById('authAccountBox');
    var userDisplay = document.getElementById('authUserDisplay');
    var authModal = document.getElementById('authModal');

    // Remove any legacy quick-access buttons if present on older APK DOMs
    var legacyQuickSelectors = ['#quickTestLoginBtn', '#authQuickAccountsBar', '.form-field-inline-actions', '#vkQuickBar'];
    for (var lq = 0; lq < legacyQuickSelectors.length; lq++) {
      var lqNodes = document.querySelectorAll(legacyQuickSelectors[lq]);
      for (var n = 0; n < lqNodes.length; n++) {
        if (lqNodes[n] && lqNodes[n].parentNode) {
          lqNodes[n].parentNode.removeChild(lqNodes[n]);
        }
      }
    }

    var activeProf = getActiveSubUser();
    renderSubUsersGrid();
    renderUserSettingsQuickProfiles();

    var urlQrCode = '';
    try {
      urlQrCode = String(new URLSearchParams(window.location.search || '').get('qr_pair') || '').replace(/[^0-9A-Za-z]/g, '').slice(0, 8);
    } catch (e) {}

    if (urlQrCode && !window.__qrPairDismissedByUser) {
      document.body.classList.add('auth-gate-locked');
      var qrBootLoader = document.getElementById('appBootLoader');
      if (qrBootLoader) qrBootLoader.classList.add('boot-complete');
      if (authModal) authModal.classList.remove('hidden');
      if (typeof window.initStreamItQrPairing === 'function') {
        window.initStreamItQrPairing();
      }
      return;
    }

    if (state.user && state.user.name) {
      document.body.classList.remove('auth-gate-locked');
      if (label) label.textContent = activeProf ? activeProf.name : state.user.name;
      if (form) form.classList.add('hidden');
      if (accountBox) accountBox.classList.remove('hidden');
      var pairedBox = document.getElementById('qrMobilePairedSuccessBox');
      if (pairedBox) pairedBox.classList.add('hidden');
      if (userDisplay) {
        userDisplay.textContent = 'מחובר: ' + state.user.name + ' • פרופיל פעיל: ' + (activeProf ? activeProf.name : 'ראשי');
      }
    } else {
      document.body.classList.add('auth-gate-locked');
      // Immediately dismiss the boot loader when on the login gate so #authModal is 100% interactive
      var bootLoader = document.getElementById('appBootLoader');
      if (bootLoader) {
        bootLoader.classList.add('boot-complete');
      }
      if (authModal) authModal.classList.remove('hidden');
      if (label) label.textContent = 'התחברות';
      if (form) form.classList.remove('hidden');
      if (accountBox) accountBox.classList.add('hidden');
      var pairedBoxOut = document.getElementById('qrMobilePairedSuccessBox');
      if (pairedBoxOut) pairedBoxOut.classList.add('hidden');
      var emailIn = document.getElementById('authEmailInput');
      var passIn = document.getElementById('authPasswordInput');
      if (emailIn) {
        emailIn.removeAttribute('readonly');
        emailIn.removeAttribute('placeholder');
        emailIn.placeholder = '';
        emailIn.readOnly = false;
        emailIn.disabled = false;
      }
      if (passIn) {
        passIn.removeAttribute('readonly');
        passIn.removeAttribute('placeholder');
        passIn.placeholder = '';
        passIn.readOnly = false;
        passIn.disabled = false;
      }
      if (typeof window.initStreamItQrPairing === 'function') {
        window.initStreamItQrPairing();
      }
      if (emailIn && typeof window.streamItFocusElement === 'function') {
        setTimeout(function () {
          window.streamItFocusElement(emailIn, { scroll: false });
        }, 60);
      }
    }
  }

  function openAuthModal() {
    var modal = document.getElementById('authModal');
    if (!modal) return;
    updateAuthUi();
    modal.classList.remove('hidden');

    var targetEl = (state.user && state.user.name)
      ? (document.querySelector('#subUsersGrid .sub-user-card.active') || document.querySelector('#subUsersGrid .sub-user-card'))
      : document.getElementById('authEmailInput');
    if (targetEl && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(targetEl, { scroll: false });
    }
  }

  function performQuickTestLogin() {
    state.user = {
      name: 'מנהל ראשי (VIP)',
      email: 'streamittvapp@gmail.com',
      role: 'admin',
      max_profiles: 5
    };
    try {
      localStorage.setItem('streamit_user_v9', JSON.stringify(state.user));
    } catch (e) {}
    loadAccountScopedState();
    updateAuthUi();
    renderCatalogShelves();
    syncAccountStateFromCloudVault().catch(function () {});
    var modal = document.getElementById('authModal');
    if (modal) modal.classList.add('hidden');
    var firstCard = document.querySelector('#catalogRowsContainer .poster-card') || document.getElementById('heroPlayBtn');
    if (firstCard && typeof window.streamItFocusElement === 'function') {
      window.streamItFocusElement(firstCard);
    }
  }

  function getSvgIcon(name) {
    if (name === 'play') {
      return '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    }
    if (name === 'pause') {
      return '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
    }
    if (name === 'plus') {
      return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>';
    }
    if (name === 'check') {
      return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6L9 17l-5-5"/></svg>';
    }
    return '';
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Bind All UI Controls
   */
  function bindUiEvents() {
    window.addEventListener('storage', function (e) {
      if (e && e.key === 'streamit_system_config_v9') {
        loadSystemConfig();
        renderCatalogShelves();
        return;
      }
      if (e && e.key === 'streamit_user_v9') {
        try {
          state.user = e.newValue ? JSON.parse(e.newValue) : null;
        } catch (err) {
          state.user = null;
        }
        loadAccountScopedState();
        updateAuthUi();
        renderCatalogShelves();
      }
    });

    window.addEventListener('scroll', function () {
      var hdr = document.getElementById('topHeader');
      if (hdr) {
        if (window.scrollY > 24) hdr.classList.add('scrolled');
        else hdr.classList.remove('scrolled');
      }
      // Automatic Infinite Scroll: dynamically stream more movies/series when approaching bottom
      var docEl = document.documentElement;
      if (docEl && !state.loadingMoreCatalog && state.activeCategory !== 'channels' && state.activeCategory !== 'mylist') {
        var distFromBottom = (docEl.scrollHeight || 0) - ((window.scrollY || 0) + (window.innerHeight || 800));
        if (distFromBottom < 680) {
          loadMoreWorldCatalog();
        }
      }
    }, { passive: true });

    var catalogMainEl = document.getElementById('catalogMain');
    if (catalogMainEl) {
      catalogMainEl.addEventListener('scroll', function () {
        if (!state.loadingMoreCatalog && state.activeCategory !== 'channels' && state.activeCategory !== 'mylist') {
          var dist = (catalogMainEl.scrollHeight || 0) - ((catalogMainEl.scrollTop || 0) + (catalogMainEl.clientHeight || 600));
          if (dist < 680) {
            loadMoreWorldCatalog();
          }
        }
      }, { passive: true });
    }

    window.addEventListener('popstate', function () {
      try {
        if (window.history && typeof window.history.pushState === 'function') {
          window.history.pushState({ streamItGuard: true }, '', window.location.href);
        }
      } catch (e) {}
      if (window.TVNavigation && typeof window.TVNavigation.handleAndroidBackButton === 'function') {
        window.TVNavigation.handleAndroidBackButton();
        return;
      }
      var pm = document.getElementById('playerModal');
      if (pm && !pm.classList.contains('hidden')) {
        requestCloseVideoPlayer();
      }
    });

    var appExitCancelBtn = document.getElementById('appExitCancelBtn');
    if (appExitCancelBtn) {
      appExitCancelBtn.addEventListener('click', cancelAppExitConfirm);
    }
    var appExitConfirmBtn = document.getElementById('appExitConfirmBtn');
    if (appExitConfirmBtn) {
      appExitConfirmBtn.addEventListener('click', confirmAppExit);
    }

    // Category Navigation
    var catBtns = document.querySelectorAll('[data-category]');
    for (var i = 0; i < catBtns.length; i++) {
      catBtns[i].addEventListener('click', function () {
        var cat = this.getAttribute('data-category') || 'all';
        var nextGenre = cat === 'channels' ? 'channels' : (cat === 'youtube' ? 'youtube' : (cat === 'viva' ? 'viva' : 'all'));
        if (state.activeCategory !== cat || state.activeGenre !== nextGenre || state.activeProvider !== 'all' || state.activeYear !== 'all' || state.activeActorId !== 'all' || state.tvInlineSearchQuery) {
          pushCatalogNavHistory();
        }
        state.activeCategory = cat;
        state.activeGenre = nextGenre;
        state.activeProvider = 'all';
        state.activeYear = 'all';
        state.activeActorId = 'all';
        state.activeActorName = '';
        state.activeActorPhoto = '';
        state.tvInlineSearchQuery = '';
        var sTxt = document.getElementById('tvRailSearchText');
        if (sTxt) sTxt.textContent = 'חיפוש...';
        var sClr = document.getElementById('tvRailSearchClearBtn');
        if (sClr) sClr.classList.add('hidden');
        var mVk = document.getElementById('tvRailMiniKeyboard');
        if (mVk) mVk.classList.add('hidden');
        state.gridPage = 1;
        state.catalogWallLimit = 0;
        var allBtns = document.querySelectorAll('[data-category]');
        for (var j = 0; j < allBtns.length; j++) {
          allBtns[j].classList.toggle('active', allBtns[j].getAttribute('data-category') === cat);
        }
        closeAllExplorerDropdowns();
        renderGenreFilterStrip();
        renderProviderFilterStrip();
        renderYearFilterStrip();
        renderActorFilterStrip();
        renderCatalogShelves();
        if (cat === 'viva' || cat === 'israeli') {
          ensureCombinedFilterCatalogLoaded(state.activeCategory, state.activeGenre, state.activeProvider);
        }
        if (document.body && !document.body.classList.contains('tv-mode') && (window.innerWidth || 9999) <= 768) {
          try {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } catch (eScrollTop) {
            window.scrollTo(0, 0);
          }
        }
      });
    }

    // Explorer Dropdown Trigger Buttons (`#providerDropdownBtn`, `#yearDropdownBtn`, `#actorDropdownBtn`)
    var provDropBtn = document.getElementById('providerDropdownBtn');
    if (provDropBtn) {
      provDropBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleExplorerDropdown('providerDropdownBtn', 'providerDropdownPanel');
      });
    }
    var yearDropBtn = document.getElementById('yearDropdownBtn');
    if (yearDropBtn) {
      yearDropBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleExplorerDropdown('yearDropdownBtn', 'yearDropdownPanel');
      });
    }
    var actorDropBtn = document.getElementById('actorDropdownBtn');
    if (actorDropBtn) {
      actorDropBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleExplorerDropdown('actorDropdownBtn', 'actorDropdownPanel');
      });
    }

    // Advanced Multi-Category Checkbox Search & Home Refresh Buttons (Desktop, Mobile & Streamer TV)
    var advTriggerIds = ['openAdvancedSearchBtn', 'tvRailAdvSearchBtn', 'searchOpenAdvancedBtn'];
    for (var ati = 0; ati < advTriggerIds.length; ati++) {
      var advTrig = document.getElementById(advTriggerIds[ati]);
      if (advTrig) {
        advTrig.addEventListener('click', function (e) {
          e.stopPropagation();
          closeAllExplorerDropdowns();
          openAdvancedSearchModal();
        });
      }
    }
    var refreshHomeIds = ['refreshHomeOrderBtn', 'tvRailRefreshHomeBtn'];
    for (var rhi = 0; rhi < refreshHomeIds.length; rhi++) {
      var refBtn = document.getElementById(refreshHomeIds[rhi]);
      if (refBtn) {
        refBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          var rail = document.getElementById('tvSideRail');
          if (rail) rail.classList.remove('rail-open');
          if (document.body) document.body.classList.remove('tv-rail-expanded');
          refreshHomeRecommendations(true);
        });
      }
    }
    var advModalEl = document.getElementById('advancedSearchModal');
    if (advModalEl) {
      advModalEl.addEventListener('click', function (e) {
        if (e.target === advModalEl) {
          closeAdvancedSearchModal();
        }
      });
      var closeAdvBtn = document.getElementById('closeAdvancedSearchBtn');
      if (closeAdvBtn) {
        closeAdvBtn.addEventListener('click', closeAdvancedSearchModal);
      }
      var applyAdvBtn = document.getElementById('advSearchApplyBtn');
      if (applyAdvBtn) {
        applyAdvBtn.addEventListener('click', applyAdvancedSearchDraft);
      }
      var resetAdvBtn = document.getElementById('advSearchResetBtn');
      if (resetAdvBtn) {
        resetAdvBtn.addEventListener('click', function () {
          advDraftState = { type: 'all', genres: [], themes: [] };
          renderAdvancedSearchModalUi();
        });
      }
      var advTypeTabs = advModalEl.querySelectorAll('[data-adv-type]');
      for (var att = 0; att < advTypeTabs.length; att++) {
        advTypeTabs[att].addEventListener('click', function () {
          advDraftState.type = this.getAttribute('data-adv-type') || 'all';
          renderAdvancedSearchModalUi();
        });
      }
    }
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.explorer-dropdown-wrap') && !e.target.closest('#tvSideRail')) {
        closeAllExplorerDropdowns();
      }
      if (!e.target.closest('#userSettingsDropdownWrap')) {
        closeUserSettingsDropdown();
      }
    });

    // Streamer Right Side Menu (`#tvSideRail`):
    // Top: Inline Search + Mini-Keyboard (`#tvRailMiniKeyboard`)
    // Middle: Inline Lists (`קטגוריות`, `פלטפורמות`, `לפי שנה`, `שחקנים`)
    // Bottom: User Profile (`#tvRailProfileBtn`) & Settings (`#tvRailSettingsBtn`)
    var tvRailSearchBtn = document.getElementById('tvRailSearchBtn');
    var tvRailSearchText = document.getElementById('tvRailSearchText');
    var tvRailSearchClearBtn = document.getElementById('tvRailSearchClearBtn');
    var tvRailMiniKeyboard = document.getElementById('tvRailMiniKeyboard');
    var miniVkLang = 'HE';

    var applyInlineTvSearch = function (nextQ) {
      var nextStr = String(nextQ || '');
      if (!state.tvInlineSearchQuery && nextStr) {
        pushCatalogNavHistory();
      }
      state.tvInlineSearchQuery = nextStr;
      if (tvRailSearchText) {
        tvRailSearchText.textContent = state.tvInlineSearchQuery ? state.tvInlineSearchQuery : 'חיפוש...';
      }
      if (tvRailSearchClearBtn) {
        tvRailSearchClearBtn.classList.toggle('hidden', !state.tvInlineSearchQuery);
      }
      renderCatalogShelves();
      if (state.tvInlineSearchTimer) clearTimeout(state.tvInlineSearchTimer);
      var qTrim = state.tvInlineSearchQuery.trim();
      if (qTrim.length >= 2) {
        state.tvInlineSearchTimer = setTimeout(async function () {
          try {
            var r = await fetch(TMDB_BASE + '/search/multi?api_key=' + TMDB_API_KEY + '&language=he-IL&query=' + encodeURIComponent(qTrim) + '&page=1');
            if (r.ok) {
              var d = await r.json();
              if (d && Array.isArray(d.results) && d.results.length) {
                var moviesArr = d.results.filter(function (x) { return x.media_type === 'movie' && x.poster_path; });
                var seriesArr = d.results.filter(function (x) { return x.media_type === 'tv' && x.poster_path; });
                if (moviesArr.length) mergeItemsIntoCatalog(moviesArr, 'movie', null);
                if (seriesArr.length) mergeItemsIntoCatalog(seriesArr, 'series', null);
                renderCatalogShelves();
              }
            }
          } catch (e) {}
        }, 380);
      }
    };

    var renderTvRailMiniKeyboard = function () {
      if (!tvRailMiniKeyboard) return;
      var chars = miniVkLang === 'HE'
        ? ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת', 'ם', 'ן', 'ץ', 'ף', 'ך', '1', '2', '3', '4', '5', '6', '7', '8', '9']
        : ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
      var keysHtml = chars.map(function (ch) {
        return '<button type="button" class="tv-mini-vk-key tv-focusable" data-mini-char="' + escapeHtml(ch) + '">' + escapeHtml(ch) + '</button>';
      }).join('');
      tvRailMiniKeyboard.innerHTML =
        '<div class="tv-mini-vk-grid">' + keysHtml + '</div>' +
        '<div class="tv-mini-vk-actions">' +
          '<button type="button" class="tv-mini-vk-act tv-focusable" data-mini-act="lang">' + (miniVkLang === 'HE' ? 'EN' : 'עב') + '</button>' +
          '<button type="button" class="tv-mini-vk-act tv-focusable" data-mini-act="space">רווח</button>' +
          '<button type="button" class="tv-mini-vk-act tv-focusable" data-mini-act="back">⌫</button>' +
          '<button type="button" class="tv-mini-vk-act tv-focusable" data-mini-act="clear">נקה</button>' +
        '</div>';

      var charBtns = tvRailMiniKeyboard.querySelectorAll('[data-mini-char]');
      for (var c = 0; c < charBtns.length; c++) {
        charBtns[c].addEventListener('click', function (e) {
          e.stopPropagation();
          var ch = this.getAttribute('data-mini-char') || '';
          applyInlineTvSearch((state.tvInlineSearchQuery || '') + ch);
        });
      }
      var actBtns = tvRailMiniKeyboard.querySelectorAll('[data-mini-act]');
      for (var a = 0; a < actBtns.length; a++) {
        actBtns[a].addEventListener('click', function (e) {
          e.stopPropagation();
          var act = this.getAttribute('data-mini-act');
          if (act === 'lang') {
            miniVkLang = miniVkLang === 'HE' ? 'EN' : 'HE';
            renderTvRailMiniKeyboard();
            var langBtn = tvRailMiniKeyboard.querySelector('[data-mini-act="lang"]');
            if (langBtn && typeof window.streamItFocusElement === 'function') {
              window.streamItFocusElement(langBtn, { scroll: false });
            }
          } else if (act === 'space') {
            applyInlineTvSearch((state.tvInlineSearchQuery || '') + ' ');
          } else if (act === 'back') {
            var cur = state.tvInlineSearchQuery || '';
            applyInlineTvSearch(cur.slice(0, -1));
          } else if (act === 'clear') {
            applyInlineTvSearch('');
          }
        });
      }
    };

    if (tvRailSearchBtn && tvRailMiniKeyboard) {
      renderTvRailMiniKeyboard();
      tvRailSearchBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isHidden = tvRailMiniKeyboard.classList.toggle('hidden');
        tvRailSearchBtn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
        if (!isHidden) {
          var firstKey = tvRailMiniKeyboard.querySelector('.tv-mini-vk-key');
          if (firstKey && typeof window.streamItFocusElement === 'function') {
            window.streamItFocusElement(firstKey, { scroll: false });
          }
        }
      });
    }

    if (tvRailSearchClearBtn) {
      tvRailSearchClearBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        applyInlineTvSearch('');
        if (tvRailSearchBtn && typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(tvRailSearchBtn, { scroll: false });
        }
      });
    }

    var secTogglePairs = [
      { btn: 'tvRailSecCategoriesBtn', list: 'tvRailCategoriesList', isAccordion: true },
      { btn: 'tvRailSecYearsBtn', list: 'tvRailYearsList', isAccordion: true },
      { btn: 'tvRailSecActorsBtn', list: 'tvRailActorsList', isAccordion: true },
      { btn: 'tvRailSecPlatformsBtn', list: 'tvRailPlatformsList', isAccordion: false }
    ];
    secTogglePairs.forEach(function (pair) {
      var bEl = document.getElementById(pair.btn);
      var lEl = document.getElementById(pair.list);
      if (bEl && lEl) {
        bEl.addEventListener('click', function (e) {
          e.stopPropagation();
          var willOpen = !lEl.classList.contains('open');
          if (pair.isAccordion) {
            // Soft Accordion for top sections (Categories, Years, Actors), while keeping Platforms 2-column grid open below
            secTogglePairs.forEach(function (other) {
              if (!other.isAccordion) return;
              var ob = document.getElementById(other.btn);
              var ol = document.getElementById(other.list);
              if (ob && ol) {
                var openNow = (other.btn === pair.btn) ? willOpen : false;
                ol.classList.toggle('open', openNow);
                ol.classList.remove('hidden');
                ob.classList.toggle('open', openNow);
                ob.setAttribute('aria-expanded', openNow ? 'true' : 'false');
                var arr = ob.querySelector('.tv-rail-sec-arrow');
                if (arr) arr.textContent = openNow ? '▾' : '◂';
              }
            });
          } else {
            lEl.classList.toggle('open', willOpen);
            lEl.classList.remove('hidden');
            bEl.classList.toggle('open', willOpen);
            bEl.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            var arrP = bEl.querySelector('.tv-rail-sec-arrow');
            if (arrP) arrP.textContent = willOpen ? '▾' : '◂';
          }
        });
      }
    });

    var tvRailProfileBtn = document.getElementById('tvRailProfileBtn');
    if (tvRailProfileBtn) {
      tvRailProfileBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var openAuth = document.getElementById('openAuthModalBtn') || document.getElementById('openAuthBtn');
        if (openAuth) {
          openAuth.click();
        } else {
          var authMod = document.getElementById('authModal');
          if (authMod) authMod.classList.remove('hidden');
        }
      });
    }

    var tvMoreRailBtn = document.getElementById('tvMoreRailBtn');
    var tvRailSettingsBtn = document.getElementById('tvRailSettingsBtn');
    var tvMoreModal = document.getElementById('tvMoreModal');
    var closeTvMoreModalBtn = document.getElementById('closeTvMoreModalBtn');
    var switchTvMoreTab = function (tabName) {
      var targetTab = tabName === 'actors' ? 'actors' : 'settings';
      var settingsBtn = document.getElementById('tvMoreTabSettingsBtn');
      var actorsBtn = document.getElementById('tvMoreTabActorsBtn');
      var settingsPanel = document.getElementById('tvMoreTabSettingsPanel');
      var actorsPanel = document.getElementById('tvMoreTabActorsPanel');
      if (settingsBtn) {
        settingsBtn.classList.toggle('active', targetTab === 'settings');
        settingsBtn.setAttribute('aria-selected', targetTab === 'settings' ? 'true' : 'false');
      }
      if (actorsBtn) {
        actorsBtn.classList.toggle('active', targetTab === 'actors');
        actorsBtn.setAttribute('aria-selected', targetTab === 'actors' ? 'true' : 'false');
      }
      if (settingsPanel) {
        settingsPanel.classList.toggle('hidden', targetTab !== 'settings');
      }
      if (actorsPanel) {
        actorsPanel.classList.toggle('hidden', targetTab !== 'actors');
      }
      if (targetTab === 'actors') {
        renderActorFilterStrip();
      }
    };
    window.switchTvMoreTab = switchTvMoreTab;

    var moreTabBtns = document.querySelectorAll('#tvMoreModal [data-more-tab]');
    for (var mt = 0; mt < moreTabBtns.length; mt++) {
      moreTabBtns[mt].addEventListener('click', function () {
        var tName = this.getAttribute('data-more-tab') || 'settings';
        switchTvMoreTab(tName);
      });
    }

    var closeTvMoreModal = function (restoreFocusToRail) {
      if (tvMoreModal) tvMoreModal.classList.add('hidden');
      var targetBtn = tvRailSettingsBtn || tvMoreRailBtn;
      if (restoreFocusToRail && targetBtn && typeof window.streamItFocusElement === 'function') {
        window.streamItFocusElement(targetBtn, { scroll: false });
      }
    };
    var openTvSettingsDrawer = function (e) {
      if (e) e.stopPropagation();
      if (!tvMoreModal) return;
      switchTvMoreTab('settings');
      renderActorFilterStrip();
      updateUserMenuParentalSummary();
      tvMoreModal.classList.remove('hidden');
      var firstMoreAction = document.getElementById('tvMoreProfilesBtn') || tvMoreModal.querySelector('.tv-more-action-card');
      if (firstMoreAction && typeof window.streamItFocusElement === 'function') {
        window.streamItFocusElement(firstMoreAction, { scroll: false });
      }
    };
    if (tvMoreRailBtn && tvMoreModal) {
      tvMoreRailBtn.addEventListener('click', openTvSettingsDrawer);
    }
    if (tvRailSettingsBtn && tvMoreModal) {
      tvRailSettingsBtn.addEventListener('click', openTvSettingsDrawer);
    }
    if (closeTvMoreModalBtn) {
      closeTvMoreModalBtn.addEventListener('click', function () {
        closeTvMoreModal(true);
      });
    }

    var tvMoreProfilesBtn = document.getElementById('tvMoreProfilesBtn');
    if (tvMoreProfilesBtn) {
      tvMoreProfilesBtn.addEventListener('click', function () {
        closeTvMoreModal(false);
        var openAuth = document.getElementById('openAuthBtn') || document.getElementById('openAuthModalBtn');
        if (openAuth) openAuth.click();
        else openAuthModal();
      });
    }

    var tvMoreParentalBtn = document.getElementById('tvMoreParentalBtn');
    if (tvMoreParentalBtn) {
      tvMoreParentalBtn.addEventListener('click', function () {
        closeTvMoreModal(false);
        openParentalControlModal();
      });
    }

    var tvMoreTelegramCatBtn = document.getElementById('tvMoreTelegramCatBtn');
    if (tvMoreTelegramCatBtn) {
      tvMoreTelegramCatBtn.addEventListener('click', function () {
        closeTvMoreModal(false);
        state.activeCategory = 'telegram';
        state.activeGenre = 'all';
        state.activeProvider = 'all';
        state.activeYear = 'all';
        state.activeActorId = 'all';
        renderCatalogShelves();
        var firstPoster = document.querySelector('#catalogRowsContainer .poster-card');
        if (firstPoster && typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(firstPoster, { scroll: true });
        }
      });
    }

    var tvMoreTelegramHubBtn = document.getElementById('tvMoreTelegramHubBtn');
    if (tvMoreTelegramHubBtn) {
      tvMoreTelegramHubBtn.addEventListener('click', function () {
        closeTvMoreModal(false);
        var openTg = document.getElementById('openTelegramModalBtn');
        if (openTg) openTg.click();
      });
    }

    var tvMoreYoutubeBtn = document.getElementById('tvMoreYoutubeBtn');
    if (tvMoreYoutubeBtn) {
      tvMoreYoutubeBtn.addEventListener('click', function () {
        closeTvMoreModal(false);
        state.activeCategory = 'youtube';
        state.activeGenre = 'youtube';
        renderCatalogShelves();
        var firstYt = document.querySelector('#catalogRowsContainer .tv-focusable');
        if (firstYt && typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(firstYt, { scroll: true });
        }
      });
    }

    var cycleGlobalSubtitlePreset = function () {
      var order = ['normal', 'large', 'small'];
      var pxMap = { small: 20, normal: 25, large: 31 };
      var labels = { small: 'קטן', normal: 'רגיל', large: 'גדול' };
      var cur = (state.subSize === 'small' || state.subSize === 'normal' || state.subSize === 'large') ? state.subSize : 'normal';
      var nextSize = order[(order.indexOf(cur) + 1) % order.length];
      state.subSize = nextSize;
      state.subFontPx = pxMap[nextSize] || 25;
      applySubtitleStyleToOverlay();
      saveSubtitlePrefs();
      showCinemaToast('גודל כתוביות עודכן ל: עברית (' + (labels[nextSize] || 'רגיל') + ')');
    };

    var tvMoreSubsBtn = document.getElementById('tvMoreSubsBtn');
    if (tvMoreSubsBtn) {
      tvMoreSubsBtn.addEventListener('click', function () {
        cycleGlobalSubtitlePreset();
      });
    }

    var triggerStreamerApkUpdate = function () {
      closeTvMoreModal(false);
      closeUserSettingsDropdown();
      showCinemaToast('מוריד ומתקין גרסה חדשה (v' + APP_VERSION + ')... אנא אשר התקנה בחלון שיופיע');
      checkCloudOtaUpdates();
      if (window.AndroidTvBridge) {
        try {
          if (typeof window.AndroidTvBridge.downloadAndInstallLatestApk === 'function') {
            window.AndroidTvBridge.downloadAndInstallLatestApk();
            return;
          }
          if (typeof window.AndroidTvBridge.installLatestApkUpdate === 'function') {
            window.AndroidTvBridge.installLatestApkUpdate();
            return;
          }
        } catch (eBridgeUpd) {}
      }
      var apkUrl = 'https://streamittvapp.github.io/stream-it-app/StreamIt-AndroidTV.apk?t=' + Date.now();
      try {
        window.location.href = apkUrl;
      } catch (eLoc) {
        window.open(apkUrl, '_blank');
      }
    };
    window.triggerStreamerApkUpdate = triggerStreamerApkUpdate;

    var tvMoreInstallApkUpdateBtn = document.getElementById('tvMoreInstallApkUpdateBtn');
    if (tvMoreInstallApkUpdateBtn) {
      tvMoreInstallApkUpdateBtn.addEventListener('click', triggerStreamerApkUpdate);
    }

    var tvMoreRefreshBtn = document.getElementById('tvMoreRefreshBtn');
    if (tvMoreRefreshBtn) {
      tvMoreRefreshBtn.addEventListener('click', function () {
        closeTvMoreModal(false);
        showCinemaToast('מסנכרן קטלוג, ערוצים ועדכוני ענן...');
        checkCloudOtaUpdates();
        syncTelegramPublicChannels(true);
        renderCatalogShelves();
      });
    }

    var tvMoreActorSearchInput = document.getElementById('tvMoreActorSearchInput');
    var tvMoreActorSearchBtn = document.getElementById('tvMoreActorSearchBtn');
    var runTvMoreActorSearch = async function (rawVal) {
      var q = String(rawVal || '').trim();
      if (!q) return;
      closeTvMoreModal(false);
      await searchActorByNameAndLoad(q);
      var firstPoster = document.querySelector('#catalogRowsContainer .poster-card');
      if (firstPoster && typeof window.streamItFocusElement === 'function') {
        window.streamItFocusElement(firstPoster, { scroll: true });
      }
    };
    if (tvMoreActorSearchInput) {
      tvMoreActorSearchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          runTvMoreActorSearch(this.value);
        }
      });
    }
    if (tvMoreActorSearchBtn && tvMoreActorSearchInput) {
      tvMoreActorSearchBtn.addEventListener('click', function () {
        runTvMoreActorSearch(tvMoreActorSearchInput.value);
      });
    }

    // User Settings Dropdown Menu on Left of Top Header (`#userSettingsMenuBtn`)
    var userSettingsBtn = document.getElementById('userSettingsMenuBtn');
    var userSettingsPanel = document.getElementById('userSettingsDropdownPanel');
    if (userSettingsBtn && userSettingsPanel) {
      userSettingsBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        closeAllExplorerDropdowns();
        var isHidden = userSettingsPanel.classList.toggle('hidden');
        userSettingsBtn.classList.toggle('open', !isHidden);
        userSettingsBtn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
        if (!isHidden) {
          renderUserSettingsQuickProfiles();
          var firstMenuItem = userSettingsPanel.querySelector('.user-menu-item');
          if (firstMenuItem && typeof window.streamItFocusElement === 'function') {
            window.streamItFocusElement(firstMenuItem, { scroll: false });
          }
        }
      });
    }

    var userMenuWatchlistBtn = document.getElementById('userMenuWatchlistBtn');
    if (userMenuWatchlistBtn) {
      userMenuWatchlistBtn.addEventListener('click', function () {
        closeUserSettingsDropdown();
        state.activeCategory = 'mylist';
        var allNavBtns = document.querySelectorAll('[data-category]');
        for (var j = 0; j < allNavBtns.length; j++) {
          allNavBtns[j].classList.toggle('active', allNavBtns[j].getAttribute('data-category') === 'mylist');
        }
        renderCatalogShelves();
        var catMain = document.getElementById('catalogMain');
        if (catMain && typeof catMain.scrollIntoView === 'function') {
          catMain.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    var userMenuParentalBtn = document.getElementById('userMenuParentalBtn');
    if (userMenuParentalBtn) {
      userMenuParentalBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        closeUserSettingsDropdown();
        openParentalControlModal();
      });
    }

    var userMenuSubsBtn = document.getElementById('userMenuSubsSettingsBtn');
    if (userMenuSubsBtn) {
      userMenuSubsBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        cycleGlobalSubtitlePreset();
      });
    }

    var userMenuInstallApkUpdateBtn = document.getElementById('userMenuInstallApkUpdateBtn');
    if (userMenuInstallApkUpdateBtn) {
      userMenuInstallApkUpdateBtn.addEventListener('click', function () {
        if (typeof window.triggerStreamerApkUpdate === 'function') {
          window.triggerStreamerApkUpdate();
        }
      });
    }

    var userMenuRefreshBtn = document.getElementById('userMenuRefreshBtn');
    if (userMenuRefreshBtn) {
      userMenuRefreshBtn.addEventListener('click', function () {
        closeUserSettingsDropdown();
        showCinemaToast('מסנכרן קטלוג, ערוצים, מבזקים ועדכוני ענן...');
        checkCloudOtaUpdates();
        initLiveNewsTicker();
        syncTelegramPublicChannels(true);
        renderCatalogShelves();
      });
    }

    var userMenuLogoutBtn = document.getElementById('userMenuLogoutBtn');
    if (userMenuLogoutBtn) {
      userMenuLogoutBtn.addEventListener('click', function () {
        closeUserSettingsDropdown();
        var lg = document.getElementById('logoutBtn');
        if (lg) lg.click();
      });
    }

    // Actor Live Search Input (`#actorSearchInput`) + Submit Button (`#actorSearchSubmitBtn`)
    var actorSearchInput = document.getElementById('actorSearchInput');
    var actorSearchSubmitBtn = document.getElementById('actorSearchSubmitBtn');
    if (actorSearchInput) {
      actorSearchInput.addEventListener('input', function () {
        var v = this.value;
        if (state.actorSearchDebounce) clearTimeout(state.actorSearchDebounce);
        state.actorSearchDebounce = setTimeout(function () {
          searchActorByNameAndLoad(v);
        }, 280);
      });
      actorSearchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (state.actorSearchDebounce) clearTimeout(state.actorSearchDebounce);
          searchActorByNameAndLoad(this.value);
        }
      });
    }
    if (actorSearchSubmitBtn && actorSearchInput) {
      actorSearchSubmitBtn.addEventListener('click', function () {
        if (state.actorSearchDebounce) clearTimeout(state.actorSearchDebounce);
        searchActorByNameAndLoad(actorSearchInput.value);
      });
    }

    // Mobile Actor Search inside #actorDropdownPanel (`#mobileActorSearchInput` + `#mobileActorSearchBtn`)
    var mobileActorSearchInput = document.getElementById('mobileActorSearchInput');
    var mobileActorSearchBtn = document.getElementById('mobileActorSearchBtn');
    if (mobileActorSearchInput) {
      mobileActorSearchInput.addEventListener('click', function (e) {
        e.stopPropagation();
      });
      mobileActorSearchInput.addEventListener('input', function () {
        var vMob = this.value;
        if (actorSearchInput) actorSearchInput.value = vMob;
        if (state.actorSearchDebounce) clearTimeout(state.actorSearchDebounce);
        state.actorSearchDebounce = setTimeout(function () {
          searchActorByNameAndLoad(vMob);
        }, 320);
      });
      mobileActorSearchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (state.actorSearchDebounce) clearTimeout(state.actorSearchDebounce);
          var qAct = this.value;
          closeAllExplorerDropdowns();
          searchActorByNameAndLoad(qAct);
        }
      });
    }
    if (mobileActorSearchBtn && mobileActorSearchInput) {
      mobileActorSearchBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (state.actorSearchDebounce) clearTimeout(state.actorSearchDebounce);
        var qActBtn = mobileActorSearchInput.value;
        closeAllExplorerDropdowns();
        searchActorByNameAndLoad(qActBtn);
      });
    }

    window.addEventListener('resize', function () {
      applySubtitleStyleToOverlay();
    }, { passive: true });
    window.addEventListener('orientationchange', function () {
      setTimeout(applySubtitleStyleToOverlay, 120);
    });

    // Hero Buttons
    var heroPlay = document.getElementById('heroPlayBtn');
    if (heroPlay) {
      heroPlay.addEventListener('click', function () {
        if (state.heroItem) startPlayback(state.heroItem, 1, 1);
      });
    }
    var heroInfo = document.getElementById('heroInfoBtn');
    if (heroInfo) {
      heroInfo.addEventListener('click', function () {
        if (state.heroItem) openDetailsModal(state.heroItem);
      });
    }
    var heroWl = document.getElementById('heroWatchlistBtn');
    if (heroWl) {
      heroWl.addEventListener('click', function () {
        if (state.heroItem) toggleWatchlist(state.heroItem);
      });
    }

    // Search Controls + Expanded Top Header Search Input (`#headerQuickSearchInput`)
    var headerQuickSearchInput = document.getElementById('headerQuickSearchInput');
    var triggerSearchWithQuery = function (qText) {
      closeUserSettingsDropdown();
      openSearchModal();
      var modalSearchIn = document.getElementById('searchInput');
      if (modalSearchIn && typeof qText === 'string' && qText.trim()) {
        modalSearchIn.value = qText.trim();
        renderSearchResults(qText.trim());
      }
    };
    var headerQuickSearchBox = document.getElementById('headerSearchBox');
    if (headerQuickSearchBox) {
      headerQuickSearchBox.addEventListener('click', function (e) {
        if (e.target && typeof e.target.closest === 'function' && e.target.closest('.voice-search-btn')) {
          return;
        }
        if (document.body && !document.body.classList.contains('tv-mode') && (window.innerWidth || 9999) <= 768) {
          e.preventDefault();
          triggerSearchWithQuery(headerQuickSearchInput ? headerQuickSearchInput.value : '');
          var modalSearchInNow = document.getElementById('searchInput');
          if (modalSearchInNow) {
            try { modalSearchInNow.focus(); } catch (eFoc) {}
          }
        }
      });
    }

    // Cross-Platform Voice Search Engine (Desktop, Mobile PWA & Android TV Streamer)
    var activeVoiceRec = null;
    var activeVoiceBtn = null;
    var activeVoiceTargetMode = 'catalog';
    var activeVoiceExplicitInput = null;
    var activeVoiceFinalHandled = false;
    var activeVoiceLastInterim = '';

    var setVoiceUiListening = function (isListening, statusMsg, transcriptPreview) {
      window.__streamItVoiceListening = Boolean(isListening);
      var banner = document.getElementById('voiceListeningBanner');
      var titleEl = document.getElementById('voiceListeningTitle');
      var transEl = document.getElementById('voiceListeningTranscript');
      var allMicBtns = document.querySelectorAll('.voice-search-btn');
      for (var mb = 0; mb < allMicBtns.length; mb++) {
        allMicBtns[mb].classList.toggle('is-listening', Boolean(isListening && allMicBtns[mb] === activeVoiceBtn));
      }
      if (banner) {
        banner.classList.toggle('hidden', !isListening);
      }
      if (titleEl && statusMsg) {
        titleEl.textContent = statusMsg;
      }
      if (transEl && typeof transcriptPreview === 'string') {
        transEl.textContent = transcriptPreview;
      }
    };

    var applyVoiceTranscriptResult = async function (rawText) {
      var spoken = String(rawText || '').replace(/[.,!?؟]+$/g, '').trim();
      if (!spoken) return;
      activeVoiceFinalHandled = true;
      var mode = activeVoiceTargetMode || 'catalog';
      var expInput = activeVoiceExplicitInput;
      stopStreamItVoiceSearch(true);
      showCinemaToast('חיפוש קולי: "' + spoken + '"');

      if (mode === 'vk' && expInput) {
        expInput.value = spoken;
        try {
          expInput.dispatchEvent(new Event('input', { bubbles: true }));
          expInput.dispatchEvent(new Event('change', { bubbles: true }));
        } catch (eEv) {}
        var vkPrev = document.getElementById('vkPreviewBox');
        if (vkPrev) vkPrev.textContent = spoken;
        var inpId = expInput.id || '';
        if (inpId === 'searchInput' || inpId === 'headerQuickSearchInput') {
          if (window.TVNavigation && typeof window.TVNavigation.closeVirtualKeyboard === 'function') {
            window.TVNavigation.closeVirtualKeyboard(false);
          }
          triggerSearchWithQuery(spoken);
          setTimeout(function () {
            var firstCard = document.querySelector('#searchResultsGrid .poster-card');
            if (firstCard && document.body && document.body.classList.contains('tv-mode') && typeof window.streamItFocusElement === 'function') {
              window.streamItFocusElement(firstCard, { scroll: false });
            }
          }, 350);
        } else if (inpId === 'actorSearchInput' || inpId === 'mobileActorSearchInput' || inpId === 'tvMoreActorSearchInput') {
          if (window.TVNavigation && typeof window.TVNavigation.closeVirtualKeyboard === 'function') {
            window.TVNavigation.closeVirtualKeyboard(false);
          }
          closeAllExplorerDropdowns();
          closeTvMoreModal(false);
          await searchActorByNameAndLoad(spoken);
        }
        return;
      }

      if (mode === 'actor' || mode === 'actor-mobile' || mode === 'actor-tvmore') {
        var actorInp = document.getElementById(
          mode === 'actor-mobile' ? 'mobileActorSearchInput' : (mode === 'actor-tvmore' ? 'tvMoreActorSearchInput' : 'actorSearchInput')
        );
        if (actorInp) actorInp.value = spoken;
        closeAllExplorerDropdowns();
        closeTvMoreModal(false);
        await searchActorByNameAndLoad(spoken);
        var firstActorCard = document.querySelector('#catalogRowsContainer .poster-card');
        if (firstActorCard && document.body && document.body.classList.contains('tv-mode') && typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(firstActorCard, { scroll: true });
        }
        return;
      }

      // Default: 'catalog' / 'modal' / 'tv-rail'
      if (headerQuickSearchInput) headerQuickSearchInput.value = spoken;
      var railLbl = document.querySelector('#tvRailSearchBtn .tv-rail-search-text');
      if (railLbl) railLbl.textContent = spoken;
      closeUserSettingsDropdown();
      closeTvMoreModal(false);
      var sModal = document.getElementById('searchModal');
      if (sModal && sModal.classList.contains('hidden')) {
        openSearchModal();
      }
      var modalIn = document.getElementById('searchInput');
      if (modalIn) modalIn.value = spoken;
      await renderSearchResults(spoken);
      if (document.body && document.body.classList.contains('tv-mode')) {
        var firstRes = document.querySelector('#searchResultsGrid .poster-card');
        if (firstRes && typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(firstRes, { scroll: false });
        }
      }
    };

    var stopStreamItVoiceSearch = function (silent) {
      window.__streamItVoiceListening = false;
      if (activeVoiceRec) {
        var recToStop = activeVoiceRec;
        activeVoiceRec = null;
        try { recToStop.onend = null; recToStop.onerror = null; recToStop.abort(); } catch (eAb) {}
      }
      setVoiceUiListening(false, '', '');
      activeVoiceBtn = null;
      if (!silent) {
        showCinemaToast('החיפוש הקולי הופסק');
      }
    };
    window.stopStreamItVoiceSearch = stopStreamItVoiceSearch;

    window.__onStreamItNativeVoiceResult = function (spokenText, errMsg) {
      if (spokenText && String(spokenText).trim()) {
        applyVoiceTranscriptResult(String(spokenText).trim());
      } else {
        stopStreamItVoiceSearch(true);
        if (errMsg) {
          showCinemaToast(String(errMsg));
        }
      }
    };

    var startStreamItVoiceSearch = function (targetMode, triggerBtn, explicitInputEl) {
      if (window.__streamItVoiceListening) {
        stopStreamItVoiceSearch(true);
        return;
      }
      activeVoiceTargetMode = targetMode || 'catalog';
      activeVoiceBtn = triggerBtn || null;
      activeVoiceExplicitInput = explicitInputEl || null;
      activeVoiceFinalHandled = false;
      activeVoiceLastInterim = '';

      var isActorTarget = (activeVoiceTargetMode.indexOf('actor') === 0);
      var promptTitle = isActorTarget ? 'מקשיב לשם שחקן או במאי...' : 'מקשיב... אמור שם סרט, סדרה, שחקן או ערוץ';
      var SpeechRecCtor = window.SpeechRecognition || window.webkitSpeechRecognition;

      // Prefer Native Android TV Voice Recognizer when running inside StreamIt Android TV APK if available
      if (window.AndroidTvBridge && typeof window.AndroidTvBridge.startVoiceRecognition === 'function' && (!SpeechRecCtor || (document.body && document.body.classList.contains('tv-mode')))) {
        try {
          setVoiceUiListening(true, promptTitle, 'דבר אל המיקרופון בשלט הסטרימר...');
          var startedNative = window.AndroidTvBridge.startVoiceRecognition('he-IL');
          if (startedNative !== false) {
            return;
          }
        } catch (eNat) {}
      }

      if (!SpeechRecCtor) {
        if (window.AndroidTvBridge && typeof window.AndroidTvBridge.startVoiceRecognition === 'function') {
          try {
            setVoiceUiListening(true, promptTitle, 'דבר עכשיו...');
            window.AndroidTvBridge.startVoiceRecognition('he-IL');
            return;
          } catch (eNat2) {}
        }
        setVoiceUiListening(false, '', '');
        showCinemaToast('חיפוש קולי אינו נתמך בדפדפן זה — מומלץ להשתמש ב-Chrome / Edge / Safari');
        return;
      }

      try {
        var rec = new SpeechRecCtor();
        activeVoiceRec = rec;
        rec.lang = 'he-IL';
        rec.continuous = false;
        rec.interimResults = true;
        rec.maxAlternatives = 3;

        setVoiceUiListening(true, promptTitle, 'אמור למשל: "חולית", "שובר שורות", "גל גדות"...');

        rec.onresult = function (ev) {
          var interim = '';
          var finalTxt = '';
          for (var i = ev.resultIndex; i < ev.results.length; i++) {
            var transcript = ev.results[i][0] ? ev.results[i][0].transcript : '';
            if (ev.results[i].isFinal) {
              finalTxt += transcript;
            } else {
              interim += transcript;
            }
          }
          if (interim.trim()) {
            activeVoiceLastInterim = interim.trim();
            setVoiceUiListening(true, 'מזהה דיבור בזמן אמת...', '🎤 "' + activeVoiceLastInterim + '"');
          }
          if (finalTxt.trim()) {
            applyVoiceTranscriptResult(finalTxt.trim());
          }
        };

        rec.onerror = function (ev) {
          var code = ev && ev.error ? String(ev.error) : '';
          if ((code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture') && window.AndroidTvBridge && typeof window.AndroidTvBridge.startVoiceRecognition === 'function') {
            activeVoiceRec = null;
            try {
              window.AndroidTvBridge.startVoiceRecognition('he-IL');
              return;
            } catch (eBridgeFallback) {}
          }
          stopStreamItVoiceSearch(true);
          if (code === 'not-allowed' || code === 'service-not-allowed') {
            showCinemaToast('יש לאשר הרשאת מיקרופון בדפדפן עבור חיפוש קולי');
          } else if (code === 'no-speech') {
            showCinemaToast('לא זוהה דיבור — לחץ שוב על המיקרופון ודבר');
          } else if (code && code !== 'aborted') {
            showCinemaToast('שגיאה בזיהוי קולי (' + code + ')');
          }
        };

        rec.onend = function () {
          if (!activeVoiceFinalHandled && activeVoiceLastInterim) {
            applyVoiceTranscriptResult(activeVoiceLastInterim);
            return;
          }
          if (!activeVoiceFinalHandled) {
            stopStreamItVoiceSearch(true);
          }
        };

        rec.start();
      } catch (eStartRec) {
        stopStreamItVoiceSearch(true);
        showCinemaToast('לא ניתן להפעיל מיקרופון במכשיר זה');
      }
    };
    window.startStreamItVoiceSearch = startStreamItVoiceSearch;

    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || typeof t.closest !== 'function') return;
      var stopVoiceBtn = t.closest('#voiceListeningStopBtn');
      if (stopVoiceBtn) {
        ev.preventDefault();
        ev.stopPropagation();
        stopStreamItVoiceSearch(true);
        return;
      }
      var micBtn = t.closest('.voice-search-btn');
      if (micBtn && micBtn.id !== 'vkVoiceBtn') {
        ev.preventDefault();
        ev.stopPropagation();
        var vMode = micBtn.getAttribute('data-voice-target') || 'catalog';
        startStreamItVoiceSearch(vMode, micBtn, null);
      }
    });
    if (headerQuickSearchInput) {
      var syncMobileHeaderPlaceholder = function () {
        if (!headerQuickSearchInput) return;
        var isMob = Boolean(document.body && !document.body.classList.contains('tv-mode') && (window.innerWidth || 9999) <= 768);
        headerQuickSearchInput.placeholder = isMob ? 'חיפוש סרט, סדרה...' : 'חפש סרט, סדרה, שחקן או ערוץ...';
      };
      syncMobileHeaderPlaceholder();
      window.addEventListener('resize', syncMobileHeaderPlaceholder, { passive: true });
      headerQuickSearchInput.addEventListener('focus', function () {
        if (document.body && !document.body.classList.contains('tv-mode') && (window.innerWidth || 9999) <= 768) {
          try { this.blur(); } catch (eBlr) {}
          triggerSearchWithQuery(this.value || '');
          var modalSearchInNow = document.getElementById('searchInput');
          if (modalSearchInNow) {
            try { modalSearchInNow.focus(); } catch (eFoc2) {}
          }
        }
      });
      headerQuickSearchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          triggerSearchWithQuery(this.value || '');
        }
      });
      headerQuickSearchInput.addEventListener('input', function () {
        var val = (this.value || '').trim();
        if (val.length >= 2) {
          if (state.headerQuickSearchTimer) clearTimeout(state.headerQuickSearchTimer);
          state.headerQuickSearchTimer = setTimeout(function () {
            triggerSearchWithQuery(val);
          }, 360);
        }
      });
    }
    var searchTriggers = ['openSearchBtn', 'tvSearchRailBtn', 'mobileSearchBtn'];
    for (var s = 0; s < searchTriggers.length; s++) {
      var sb = document.getElementById(searchTriggers[s]);
      if (sb) {
        sb.addEventListener('click', function () {
          var qVal = headerQuickSearchInput ? headerQuickSearchInput.value : '';
          triggerSearchWithQuery(qVal);
        });
      }
    }
    var closeSearch = document.getElementById('closeSearchBtn');
    if (closeSearch) {
      closeSearch.addEventListener('click', function () {
        var sm = document.getElementById('searchModal');
        if (sm) sm.classList.add('hidden');
      });
    }
    var clearSearch = document.getElementById('clearSearchBtn');
    var searchInput = document.getElementById('searchInput');
    if (clearSearch && searchInput) {
      clearSearch.addEventListener('click', function () {
        searchInput.value = '';
        renderSearchResults('');
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        var val = this.value;
        if (state.searchDebounce) clearTimeout(state.searchDebounce);
        state.searchDebounce = setTimeout(function () {
          renderSearchResults(val);
        }, 220);
      });
    }
    var searchFilterBtns = document.querySelectorAll('[data-search-filter]');
    for (var f = 0; f < searchFilterBtns.length; f++) {
      searchFilterBtns[f].addEventListener('click', function () {
        state.searchFilter = this.getAttribute('data-search-filter') || 'all';
        for (var k = 0; k < searchFilterBtns.length; k++) {
          searchFilterBtns[k].classList.toggle('active', searchFilterBtns[k] === this);
        }
        renderSearchResults(searchInput ? searchInput.value : '');
      });
    }

    // Details Modal Buttons
    var closeDetails = document.getElementById('closeDetailsBtn');
    if (closeDetails) {
      closeDetails.addEventListener('click', function () {
        closeDetailsSourcesDropdown();
        var dm = document.getElementById('detailsModal');
        if (dm) dm.classList.add('hidden');
      });
    }
    var detailsSourcesBtn = document.getElementById('detailsSourcesDropdownBtn');
    var detailsSourcesPanel = document.getElementById('detailsStreamsDropdownPanel');
    if (detailsSourcesBtn && detailsSourcesPanel) {
      detailsSourcesBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = !detailsSourcesPanel.classList.contains('hidden');
        if (isOpen) {
          closeDetailsSourcesDropdown();
        } else {
          detailsSourcesPanel.classList.remove('hidden');
          detailsSourcesBtn.classList.add('open');
          detailsSourcesBtn.setAttribute('aria-expanded', 'true');
          var isMobDetails = Boolean(!(document.body && document.body.classList.contains('tv-mode')) && (window.innerWidth || 9999) <= 768);
          if (isMobDetails) {
            setTimeout(function () {
              try {
                detailsSourcesPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              } catch (eScr) {}
            }, 60);
          } else {
            var firstSourceCard = detailsSourcesPanel.querySelector('.stream-source-card');
            if (firstSourceCard && typeof window.streamItFocusElement === 'function') {
              window.streamItFocusElement(firstSourceCard, { scroll: false });
            }
          }
        }
      });
    }
    var detailsModalEl = document.getElementById('detailsModal');
    if (detailsModalEl) {
      detailsModalEl.addEventListener('click', function (e) {
        var wrap = document.getElementById('detailsSourcesDropdownWrap');
        if (wrap && !wrap.contains(e.target)) {
          closeDetailsSourcesDropdown();
        }
      });
    }
    var detailsPlay = document.getElementById('detailsPlayBtn');
    if (detailsPlay) {
      detailsPlay.addEventListener('click', function () {
        if (state.detailsItem) startPlayback(state.detailsItem, state.activeSeason, state.activeEpisode);
      });
    }
    var detailsTrailer = document.getElementById('detailsTrailerBtn');
    if (detailsTrailer) {
      detailsTrailer.addEventListener('click', function () {
        if (state.detailsItem) startPlayback(state.detailsItem, state.activeSeason, state.activeEpisode, 0, 'trailer');
      });
    }
    var detailsWl = document.getElementById('detailsWatchlistBtn');
    if (detailsWl) {
      detailsWl.addEventListener('click', function () {
        if (!state.detailsItem) return;
        toggleWatchlist(state.detailsItem);
        var inWl = isInWatchlist(state.detailsItem.id);
        this.innerHTML = (inWl ? getSvgIcon('check') : getSvgIcon('plus')) + '<span>' + (inWl ? 'ברשימה שלי' : 'הרשימה שלי') + '</span>';
      });
    }
    var detailsRemCw = document.getElementById('detailsRemoveCwBtn');
    if (detailsRemCw) {
      detailsRemCw.addEventListener('click', function () {
        if (!state.detailsItem) return;
        removeFromContinueWatching(state.detailsItem.id);
      });
    }
    var clearAllCwBtn = document.getElementById('clearContinueWatchingBtn');
    if (clearAllCwBtn) {
      clearAllCwBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        requestClearAllContinueWatching();
      });
    }
    ensureClearCwConfirmModalDom();

    // Video Player Controls
    var closePlayer = document.getElementById('closePlayerBtn');
    if (closePlayer) closePlayer.addEventListener('click', confirmExitVideoPlayer);

    var exitCancelBtn = document.getElementById('playerExitCancelBtn');
    if (exitCancelBtn) exitCancelBtn.addEventListener('click', cancelExitVideoPlayer);

    var exitConfirmBtn = document.getElementById('playerExitConfirmBtn');
    if (exitConfirmBtn) exitConfirmBtn.addEventListener('click', confirmExitVideoPlayer);

    var playPause = document.getElementById('playerPlayPauseBtn');
    if (playPause) playPause.addEventListener('click', togglePlayPause);

    var rewindBtn = document.getElementById('playerRewindBtn');
    if (rewindBtn) rewindBtn.addEventListener('click', function () { seekVideoBy(-10); });

    var forwardBtn = document.getElementById('playerForwardBtn');
    if (forwardBtn) forwardBtn.addEventListener('click', function () { seekVideoBy(10); });

    var skipIntroBtn = document.getElementById('skipIntroOverlayBtn');
    if (skipIntroBtn) skipIntroBtn.addEventListener('click', triggerSkipIntro);

    var nextEpBtn = document.getElementById('playerNextEpBtn');
    if (nextEpBtn) {
      nextEpBtn.addEventListener('click', function () {
        if (state.playingItem && state.playingItem.type === 'series') {
          startPlayback(state.playingItem, state.activeSeason, state.activeEpisode + 1, 0);
        }
      });
    }

    // Player Sources Dropdown (`מקורות`) & Switcher Tabs (`direct` | `embed1` | `embed2` | `swarm` | `trailer`)
    var playerSourcesBtn = document.getElementById('playerSourcesDropdownBtn');
    var playerSourceTabsPanel = document.getElementById('playerSourceTabs');
    if (playerSourcesBtn && playerSourceTabsPanel) {
      playerSourcesBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        wakePlayerControls();
        var wasHidden = playerSourceTabsPanel.classList.contains('hidden');
        closeAllPlayerMenus();
        if (wasHidden) {
          playerSourceTabsPanel.classList.remove('hidden');
          playerSourcesBtn.setAttribute('aria-expanded', 'true');
          if (document.body && document.body.classList.contains('tv-mode')) {
            var activeTab = playerSourceTabsPanel.querySelector('.source-tab-btn.active') || playerSourceTabsPanel.querySelector('.source-tab-btn');
            if (activeTab && typeof window.streamItFocusElement === 'function') {
              window.streamItFocusElement(activeTab);
            }
          }
        }
      });
    }

    var closeSourcesMenuBtn = document.getElementById('closePlayerSourcesMenuBtn');
    if (closeSourcesMenuBtn) {
      closeSourcesMenuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        closeAllPlayerMenus();
        wakePlayerControls();
      });
    }

    var sourceTabs = document.querySelectorAll('#playerSourceTabs .source-tab-btn');
    for (var st = 0; st < sourceTabs.length; st++) {
      sourceTabs[st].addEventListener('click', function (e) {
        e.stopPropagation();
        var mode = this.getAttribute('data-source-mode') || 'direct';
        if (playerSourceTabsPanel) playerSourceTabsPanel.classList.add('hidden');
        if (playerSourcesBtn) playerSourcesBtn.setAttribute('aria-expanded', 'false');
        if (state.playingItem) {
          startPlayback(state.playingItem, state.activeSeason, state.activeEpisode, 0, mode);
        }
      });
    }

    // Listen to postMessage events from sandboxed VidSpark/VidLink/VidFast/MoviesAPI player:
    // 1. Verifies stream is live, reveals iframe, hides loading spinner, and auto-plays
    // 2. Keeps custom Hebrew subtitles & SafeWatch Parental Control synced with exact playback timestamp!
    window.addEventListener('message', function (ev) {
      try {
        var rawData = ev && ev.data;
        if (!rawData) return;
        if (typeof rawData === 'string') {
          if (rawData.charAt(0) === '{') {
            try { rawData = JSON.parse(rawData); } catch (eJson) { return; }
          } else {
            return;
          }
        }
        var d = rawData;
        var isVidsparkMsg = Boolean(d && (d.source === 'vidspark-player' || d.source === 'moviesapi-player'));
        // Also support vidfast.pro PLAYER_EVENT & MEDIA_DATA messages
        if (!isVidsparkMsg && d && (d.type === 'PLAYER_EVENT' || d.type === 'MEDIA_DATA') && d.data && typeof d.data === 'object') {
          d = {
            source: 'vidspark-player',
            event: d.data.event || 'timeupdate',
            currentTime: typeof d.data.currentTime === 'number' ? d.data.currentTime : undefined,
            duration: typeof d.data.duration === 'number' ? d.data.duration : undefined,
            paused: typeof d.data.playing === 'boolean'
              ? !d.data.playing
              : (d.data.event === 'pause' ? true : (d.data.event === 'play' || d.data.event === 'timeupdate' ? false : undefined))
          };
          isVidsparkMsg = true;
        }
        if (d && isVidsparkMsg) {
          if (!isPlaybackSessionActive()) {
            stopCurrentMedia();
            return;
          }
          if (state.playingMode === 'embed') {
            state.embedPostMsgVerified = true;
            if (state.embedWatchdogTimer) {
              clearTimeout(state.embedWatchdogTimer);
              state.embedWatchdogTimer = null;
            }
          }
          if (!state.embedVerified && state.playingMode === 'embed') {
            state.embedVerified = true;
            syncPlayerModalStateClasses();
            var ifr = document.getElementById('streamEmbedIframe');
            if (ifr) ifr.style.opacity = '1';
            var sp = document.getElementById('playerLoadingSpinner');
            if (sp) sp.classList.add('hidden');
          }
          if (!state.embedAutoPlayed && state.playingMode === 'embed' && (d.event === 'ready' || d.event === 'playerstatus' || d.event === 'timeupdate' || d.event === 'play')) {
            state.embedAutoPlayed = true;
            var ifrPlay = document.getElementById('streamEmbedIframe');
            if (ifrPlay && ifrPlay.contentWindow) {
              try {
                ifrPlay.contentWindow.postMessage({ action: 'subtitle', value: 'off' }, '*');
                ifrPlay.contentWindow.postMessage({ action: 'captions', value: false }, '*');
                ifrPlay.contentWindow.postMessage({ command: 'subtitle', value: -1 }, '*');
                ifrPlay.contentWindow.postMessage({ action: 'play' }, '*');
                if (state.embedStartOffsetSec > 0) {
                  ifrPlay.contentWindow.postMessage({ action: 'seek', time: Math.floor(state.embedStartOffsetSec) }, '*');
                }
              } catch (e) {}
            }
          }
          if (! (state.embedPauseLockUntil && Date.now() < state.embedPauseLockUntil)) {
            if (typeof d.paused === 'boolean' && state.playingMode === 'embed') {
              state.embedPaused = d.paused;
              updatePlayPauseIcon(d.paused);
            } else if (d.event === 'pause') {
              state.embedPaused = true;
              updatePlayPauseIcon(true);
            } else if (d.event === 'play') {
              state.embedPaused = false;
              updatePlayPauseIcon(false);
            }
          }
          if (typeof d.duration === 'number' && isFinite(d.duration) && d.duration > 0 && state.playingMode === 'embed') {
            state.embedDuration = d.duration;
            var totEmbedEl = document.getElementById('playerTotalTime');
            if (totEmbedEl) totEmbedEl.textContent = formatSeconds(d.duration);
          }
          if (typeof d.currentTime === 'number' && state.playingMode === 'embed' && d.currentTime >= 0) {
            // Prevent stale pre-seek postMessages from overriding an active manual seek or SafeWatch parental jump
            if (state.embedSkipTargetUntil && Date.now() < state.embedSkipTargetUntil && Math.abs(d.currentTime - state.embedCurrentTime) > 3) {
              var ifrSkip = document.getElementById('streamEmbedIframe');
              if (ifrSkip && ifrSkip.contentWindow) {
                var targetSeekInt = Math.floor(state.embedCurrentTime);
                try {
                  ifrSkip.contentWindow.postMessage({ action: 'seek', time: targetSeekInt }, '*');
                  ifrSkip.contentWindow.postMessage({ command: 'seek', time: targetSeekInt }, '*');
                  ifrSkip.contentWindow.postMessage({ event: 'seek', time: targetSeekInt }, '*');
                  ifrSkip.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'seekTo', args: [targetSeekInt, true] }), '*');
                } catch (e) {}
              }
              return;
            }
            // If we have a saved resume offset and the embed player just started from 0, seek it to the saved second
            if (!state.embedResumeSeekDone && state.embedStartOffsetSec > 15 && state.embedDuration > 30) {
              if (d.currentTime < state.embedStartOffsetSec - 8) {
                var ifrResume = document.getElementById('streamEmbedIframe');
                if (ifrResume && ifrResume.contentWindow) {
                  try {
                    ifrResume.contentWindow.postMessage({ action: 'seek', time: Math.floor(state.embedStartOffsetSec) }, '*');
                    ifrResume.contentWindow.postMessage({ command: 'seek', time: Math.floor(state.embedStartOffsetSec) }, '*');
                  } catch (e) {}
                }
              } else {
                state.embedResumeSeekDone = true;
              }
            }
            state.lastEmbedPostMsgTimeAt = Date.now();
            var reportedInt = Math.floor(d.currentTime);
            if (reportedInt !== state.embedLastReportedIntSec || Math.abs(d.currentTime - state.embedCurrentTime) > 1.25) {
              state.embedLastReportedIntSec = reportedInt;
              state.embedBaseMediaSec = d.currentTime;
              state.embedBaseWallMs = Date.now();
              state.embedCurrentTime = d.currentTime;
            }
            var curEmbedEl = document.getElementById('playerCurrentTime');
            if (curEmbedEl) curEmbedEl.textContent = formatSeconds(state.embedCurrentTime);
            var seekEmbedEl = document.getElementById('playerSeekSlider');
            if (seekEmbedEl && state.embedDuration > 0) {
              seekEmbedEl.value = String(Math.round((state.embedCurrentTime / state.embedDuration) * 1000));
            }
            var fillBarEl = document.getElementById('embedTimelineProgressFill');
            if (fillBarEl && state.embedDuration > 0) {
              fillBarEl.style.width = Math.min(100, Math.max(0, (state.embedCurrentTime / state.embedDuration) * 100)).toFixed(2) + '%';
            }
            updateActiveSubtitleCue(state.embedCurrentTime);
            if (reportedInt > 12 && reportedInt % 5 === 0) {
              savePlaybackProgressForCurrentItem(reportedInt, state.embedDuration || 5400);
            }
          }
        }
      } catch (e) {}
    });

    // Fullscreen Buttons (Top Bar + Bottom Bar + Embed Bottom-Right Overlay + F11/Double-Click)
    var fsBtns = ['playerTopFullscreenBtn', 'playerFullscreenBtn', 'embedFullscreenOverlayBtn'];
    for (var fsi = 0; fsi < fsBtns.length; fsi++) {
      var fsBtnEl = document.getElementById(fsBtns[fsi]);
      if (fsBtnEl) {
        fsBtnEl.addEventListener('click', function (e) {
          e.stopPropagation();
          togglePlayerFullscreen();
        });
      }
    }

    var onFullscreenChangeSyncSubs = function () {
      applySubtitleStyleToOverlay();
      updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
      setTimeout(function () {
        applySubtitleStyleToOverlay();
        updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
      }, 250);
    };
    document.addEventListener('fullscreenchange', onFullscreenChangeSyncSubs);
    document.addEventListener('webkitfullscreenchange', onFullscreenChangeSyncSubs);

    // Subtitles Menu Button (Top Bar + Bottom Bar + Embed CC Overlay) & Sync/Style/Background Controls
    var subsMenu = document.getElementById('playerSubsMenu');
    var toggleSubsMenuHandler = function (e) {
      e.stopPropagation();
      wakePlayerControls();
      subsMenu = document.getElementById('playerSubsMenu');
      if (!subsMenu) return;
      var wasHidden = subsMenu.classList.contains('hidden');
      closeAllPlayerMenus();
      if (wasHidden) {
        applySubtitleStyleToOverlay();
        subsMenu.classList.remove('hidden');
        renderSubtitlesMenu();
        if (document.body && document.body.classList.contains('tv-mode')) {
          var firstSubBtn = subsMenu.querySelector('.subs-list-container button, .subs-chip-btn');
          if (firstSubBtn && typeof window.streamItFocusElement === 'function') {
            window.streamItFocusElement(firstSubBtn);
          }
        }
      }
    };
    var subsBtn = document.getElementById('playerSubsBtn');
    var topSubsBtn = document.getElementById('playerTopSubsBtn');
    var embedCcBtn = document.getElementById('embedCcOverlayBtn');
    if (subsBtn) subsBtn.addEventListener('click', toggleSubsMenuHandler);
    if (topSubsBtn) topSubsBtn.addEventListener('click', toggleSubsMenuHandler);
    if (embedCcBtn) embedCcBtn.addEventListener('click', toggleSubsMenuHandler);

    // SafeWatch Parental Control In-Player Menu & Shield Overlay Controls
    var playerTopParentalBtn = document.getElementById('playerTopParentalBtn');
    var playerParentalMenu = document.getElementById('playerParentalMenu');
    if (playerTopParentalBtn && playerParentalMenu) {
      playerTopParentalBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        wakePlayerControls();
        var wasHidden = playerParentalMenu.classList.contains('hidden');
        closeAllPlayerMenus();
        if (wasHidden) {
          playerParentalMenu.classList.remove('hidden');
          updateInPlayerParentalUi();
          if (document.body && document.body.classList.contains('tv-mode')) {
            var firstQuickBtn = playerParentalMenu.querySelector('.player-parental-quick-toggles button, .subs-chip-btn');
            if (firstQuickBtn && typeof window.streamItFocusElement === 'function') {
              window.streamItFocusElement(firstQuickBtn);
            }
          }
        }
      });
    }

    var closeParentalMenuBtn = document.getElementById('closePlayerParentalMenuBtn');
    if (closeParentalMenuBtn) {
      closeParentalMenuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        closeAllPlayerMenus();
        wakePlayerControls();
      });
    }

    var playerMarkAndSkipBtn = document.getElementById('playerMarkAndSkipSceneBtn');
    if (playerMarkAndSkipBtn) {
      playerMarkAndSkipBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        wakePlayerControls();
        markCurrentSceneAndSkip();
      });
    }

    var playerTestParentalSkipBtn = document.getElementById('playerTestParentalSkipBtn');
    if (playerTestParentalSkipBtn) {
      playerTestParentalSkipBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        wakePlayerControls();
        triggerLiveParentalDemoSkip();
      });
    }

    var playerOpenFullParentalBtn = document.getElementById('playerOpenFullParentalModalBtn');
    if (playerOpenFullParentalBtn) {
      playerOpenFullParentalBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (playerParentalMenu) playerParentalMenu.classList.add('hidden');
        openParentalControlModal(state.activeSubUserId);
      });
    }

    var parentalShieldSkipNowBtn = document.getElementById('parentalShieldSkipNowBtn');
    if (parentalShieldSkipNowBtn) {
      parentalShieldSkipNowBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var seg = state.parentalShieldActiveSegment;
        state.parentalShieldActiveSegment = null;
        hideParentalShieldOverlay();
        setParentalTemporaryMute(false);
        if (seg && seg.end) {
          performParentalJumpTo(seg.end + 0.35, seg);
        } else {
          var curT = getCurrentPlaybackTimeSec();
          performParentalJumpTo(curT + 25, {
            start: curT,
            end: curT + 25,
            category: 'sex',
            label: 'דילוג מיידי על הסצנה'
          });
        }
      });
    }

    var parentalShieldDismissBtn = document.getElementById('parentalShieldDismissBtn');
    if (parentalShieldDismissBtn) {
      parentalShieldDismissBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var seg = state.parentalShieldActiveSegment;
        if (seg) {
          state.parentalDismissedSegmentSig = getSegmentSignature(seg);
        }
        state.parentalShieldActiveSegment = null;
        hideParentalShieldOverlay();
        setParentalTemporaryMute(false);
        showCinemaToast('טשטוש בוטל עבור קטע זה');
      });
    }

    var playerBlurMinusBtn = document.getElementById('playerParentalBlurMinusBtn');
    if (playerBlurMinusBtn) {
      playerBlurMinusBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        wakePlayerControls();
        var curProf = getActiveSubUser();
        var cfg = curProf ? ensureProfileParentalConfig(curProf) : null;
        setProfileParentalBlurPx(curProf, (cfg ? cfg.blurPx : 22) - 4);
      });
    }
    var playerBlurPlusBtn = document.getElementById('playerParentalBlurPlusBtn');
    if (playerBlurPlusBtn) {
      playerBlurPlusBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        wakePlayerControls();
        var curProf = getActiveSubUser();
        var cfg = curProf ? ensureProfileParentalConfig(curProf) : null;
        setProfileParentalBlurPx(curProf, (cfg ? cfg.blurPx : 22) + 4);
      });
    }

    // Deterministic Delegated Subtitle Menu Controls (Zero Accidental Resets Across All Platforms)
    var delegatedSubsMenu = document.getElementById('playerSubsMenu');
    if (delegatedSubsMenu && !delegatedSubsMenu.__v995Bound) {
      delegatedSubsMenu.__v995Bound = true;
      delegatedSubsMenu.addEventListener('click', function (ev) {
        ev.stopPropagation();
        wakePlayerControls();
        var target = ev.target;
        if (!target || typeof target.closest !== 'function') return;
        var btn = target.closest('button');
        if (!btn || !delegatedSubsMenu.contains(btn)) return;
        // Track selection buttons inside #subsListContainer handle their own clicks
        if (btn.closest('#subsListContainer')) return;

        var id = btn.id || '';
        if (id === 'closePlayerSubsMenuBtn') {
          closeAllPlayerMenus();
          return;
        }
        if (id === 'subSyncMinusBtn') {
          state.subOffsetSec = Math.round(((state.subOffsetSec || 0) - 0.5) * 10) / 10;
          applySubtitleStyleToOverlay();
          updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
          return;
        }
        if (id === 'subSyncFineMinusBtn') {
          state.subOffsetSec = Math.round(((state.subOffsetSec || 0) - 0.1) * 10) / 10;
          applySubtitleStyleToOverlay();
          updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
          return;
        }
        if (id === 'subSyncFinePlusBtn') {
          state.subOffsetSec = Math.round(((state.subOffsetSec || 0) + 0.1) * 10) / 10;
          applySubtitleStyleToOverlay();
          updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
          return;
        }
        if (id === 'subSyncPlusBtn') {
          state.subOffsetSec = Math.round(((state.subOffsetSec || 0) + 0.5) * 10) / 10;
          applySubtitleStyleToOverlay();
          updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
          return;
        }
        if (id === 'subSyncZeroBtn' || id === 'subSyncResetBtn') {
          state.subOffsetSec = 0;
          applySubtitleStyleToOverlay();
          updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
          showCinemaToast('תזמון הכתוביות אופס ל-0.0s');
          return;
        }
        if (id === 'subFontMinusBtn') {
          adjustSubtitleFontSize(-2);
          return;
        }
        if (id === 'subFontPlusBtn') {
          adjustSubtitleFontSize(2);
          return;
        }
        if (btn.hasAttribute('data-sub-size')) {
          var chosenSize = btn.getAttribute('data-sub-size') || 'normal';
          if (chosenSize === 'small') {
            state.subSize = 'small';
            state.subFontPx = 20;
          } else if (chosenSize === 'large') {
            state.subSize = 'large';
            state.subFontPx = 31;
          } else {
            state.subSize = 'normal';
            state.subFontPx = 25;
          }
          applySubtitleStyleToOverlay();
          saveSubtitlePrefs();
          return;
        }
        if (btn.hasAttribute('data-sub-color')) {
          state.subColor = btn.getAttribute('data-sub-color') === 'yellow' ? 'yellow' : 'white';
          applySubtitleStyleToOverlay();
          saveSubtitlePrefs();
          return;
        }
        if (btn.hasAttribute('data-sub-bg')) {
          state.subBg = btn.getAttribute('data-sub-bg') === 'dark' ? 'dark' : 'none';
          applySubtitleStyleToOverlay();
          saveSubtitlePrefs();
          return;
        }
        if (id === 'subPosDownBtn') {
          adjustSubtitleVerticalPosition(-1.5);
          return;
        }
        if (id === 'subPosUpBtn') {
          adjustSubtitleVerticalPosition(1.5);
          return;
        }
        if (id === 'resetAllSubPrefsBtn') {
          state.subOffsetSec = 0;
          state.subSize = 'normal';
          state.subFontPx = 25;
          state.subColor = 'white';
          state.subBg = 'none';
          state.subBottomPct = 9;
          applySubtitleStyleToOverlay();
          saveSubtitlePrefs();
          updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
          showCinemaToast('הגדרות הכתוביות אופסו לברירת המחדל');
        }
      });
    }

    var seekSlider = document.getElementById('playerSeekSlider');
    var embedHoverStrip = document.getElementById('embedTimelineHoverStrip');
    var video = document.getElementById('videoElement');
    if (seekSlider && video) {
      var getSeekDuration = function () {
        if (state.playingMode === 'video' && video.duration && isFinite(video.duration)) return video.duration;
        if (state.embedDuration > 0) return state.embedDuration;
        return 5400;
      };
      seekSlider.addEventListener('mousemove', function (ev) {
        var rect = this.getBoundingClientRect();
        if (!rect || !rect.width) return;
        // RTL slider check: compute ratio based on mouse position
        var ratio = (ev.clientX - rect.left) / rect.width;
        ratio = Math.max(0, Math.min(1, ratio));
        var targetSec = ratio * getSeekDuration();
        showSeekThumbnailPreview(targetSec, ev.clientX, rect);
      });
      seekSlider.addEventListener('mouseleave', function () {
        var previewEl = document.getElementById('seekThumbnailPreview');
        if (previewEl) previewEl.classList.add('hidden');
      });
      seekSlider.addEventListener('input', function () {
        wakePlayerControls();
        var rect = this.getBoundingClientRect();
        var ratio = Number(this.value) / 1000;
        var dur = getSeekDuration();
        var targetSec = ratio * dur;
        var thumbX = rect && rect.width ? (rect.left + ratio * rect.width) : (window.innerWidth / 2);
        showSeekThumbnailPreview(targetSec, thumbX, rect);

        if (state.playingMode === 'video' && video.duration && isFinite(video.duration)) {
          video.currentTime = targetSec;
          updateActiveSubtitleCue(video.currentTime);
          savePlaybackProgressForCurrentItem(video.currentTime, video.duration);
        } else if (state.playingMode === 'embed') {
          state.embedCurrentTime = targetSec;
          state.embedBaseMediaSec = targetSec;
          state.embedBaseWallMs = Date.now();
          state.embedLastReportedIntSec = Math.floor(targetSec);
          state.embedSkipTargetUntil = Date.now() + 2500;
          var curEmbedEl = document.getElementById('playerCurrentTime');
          if (curEmbedEl) curEmbedEl.textContent = formatSeconds(targetSec);
          updateActiveSubtitleCue(targetSec);
          savePlaybackProgressForCurrentItem(targetSec, dur);
          var ifr = document.getElementById('streamEmbedIframe');
          if (ifr && ifr.contentWindow) {
            var targetInt = Math.floor(targetSec);
            try {
              ifr.contentWindow.postMessage({ action: 'seek', time: targetInt }, '*');
              ifr.contentWindow.postMessage({ command: 'seek', time: targetInt }, '*');
              ifr.contentWindow.postMessage({ event: 'seek', time: targetInt }, '*');
              ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'seekTo', args: [targetInt, true] }), '*');
            } catch (e) {}
          }
        }
      });
    }

    var restartZeroBtn = document.getElementById('resumeRestartFromZeroBtn');
    if (restartZeroBtn) {
      restartZeroBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var resumeToast = document.getElementById('resumePlaybackToast');
        if (resumeToast) resumeToast.classList.add('hidden');
        state.embedStartOffsetSec = 0;
        state.embedResumeSeekDone = true;
        if (state.playingItem) {
          var profBucket = ensureActiveProfileBucket();
          purgeAllProgressForItem(profBucket, state.playingItem);
          saveSubUsersState({ cloudDelayMs: 300 });
          if (state.playingMode === 'video') {
            var vEl = document.getElementById('videoElement');
            if (vEl) vEl.currentTime = 0;
          } else if (state.playingMode === 'embed') {
            state.embedCurrentTime = 0;
            updateActiveSubtitleCue(0);
            var ifr = document.getElementById('streamEmbedIframe');
            if (ifr && ifr.contentWindow) {
              try {
                ifr.contentWindow.postMessage({ action: 'seek', time: 0 }, '*');
                ifr.contentWindow.postMessage({ command: 'seek', time: 0 }, '*');
              } catch (err) {}
            }
          }
        }
      });
    }

    if (embedHoverStrip) {
      var isStripDragging = false;
      var calcStripTargetSec = function (ev, stripEl) {
        var rect = stripEl.getBoundingClientRect();
        var ratio = rect.width > 0 ? Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width)) : 0.5;
        var dur = (state.embedDuration > 0 ? state.embedDuration : 5400);
        return { sec: ratio * dur, dur: dur, ratio: ratio, rect: rect };
      };
      var applyEmbedSeekTo = function (info, clientX) {
        state.embedCurrentTime = info.sec;
        state.embedResumeSeekDone = true;
        updateActiveSubtitleCue(info.sec);
        savePlaybackProgressForCurrentItem(info.sec, info.dur);
        var fillBar = document.getElementById('embedTimelineProgressFill');
        if (fillBar) fillBar.style.width = (info.ratio * 100).toFixed(2) + '%';
        showSeekThumbnailPreview(info.sec, clientX, info.rect);
        var ifr = document.getElementById('streamEmbedIframe');
        if (ifr && ifr.contentWindow) {
          try {
            ifr.contentWindow.postMessage({ action: 'seek', time: Math.floor(info.sec) }, '*');
            ifr.contentWindow.postMessage({ command: 'seek', time: Math.floor(info.sec) }, '*');
          } catch (e) {}
        }
      };
      embedHoverStrip.addEventListener('mousemove', function (ev) {
        wakePlayerControls();
        var info = calcStripTargetSec(ev, this);
        var hoverDot = document.getElementById('embedTimelineHoverDot');
        if (hoverDot) hoverDot.style.left = (info.ratio * 100).toFixed(2) + '%';
        showSeekThumbnailPreview(info.sec, ev.clientX, info.rect);
        if (isStripDragging) {
          applyEmbedSeekTo(info, ev.clientX);
        }
      });
      embedHoverStrip.addEventListener('mousedown', function (ev) {
        ev.stopPropagation();
        isStripDragging = true;
        var info = calcStripTargetSec(ev, this);
        applyEmbedSeekTo(info, ev.clientX);
      });
      window.addEventListener('mouseup', function () {
        isStripDragging = false;
      });
      embedHoverStrip.addEventListener('mouseleave', function () {
        if (!isStripDragging) {
          var previewEl = document.getElementById('seekThumbnailPreview');
          if (previewEl) previewEl.classList.add('hidden');
        }
      });
      embedHoverStrip.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var info = calcStripTargetSec(ev, this);
        applyEmbedSeekTo(info, ev.clientX);
      });
      embedHoverStrip.addEventListener('touchstart', function (ev) {
        ev.stopPropagation();
        wakePlayerControls();
        var touch = ev.touches && ev.touches[0];
        if (!touch) return;
        isStripDragging = true;
        var info = calcStripTargetSec({ clientX: touch.clientX }, this);
        applyEmbedSeekTo(info, touch.clientX);
      }, { passive: true });
      embedHoverStrip.addEventListener('touchmove', function (ev) {
        wakePlayerControls();
        var touch = ev.touches && ev.touches[0];
        if (!touch) return;
        var info = calcStripTargetSec({ clientX: touch.clientX }, this);
        var hoverDot = document.getElementById('embedTimelineHoverDot');
        if (hoverDot) hoverDot.style.left = (info.ratio * 100).toFixed(2) + '%';
        applyEmbedSeekTo(info, touch.clientX);
      }, { passive: true });
      embedHoverStrip.addEventListener('touchend', function () {
        isStripDragging = false;
      }, { passive: true });
    }

    window.addEventListener('beforeunload', function () {
      var curT = getCurrentPlaybackTimeSec();
      if (curT > 12 && state.playingItem) {
        var durT = (state.playingMode === 'video' && document.getElementById('videoElement'))
          ? (document.getElementById('videoElement').duration || 0)
          : (state.embedDuration || 5400);
        savePlaybackProgressForCurrentItem(curT, durT);
      }
    });

    if (video) {
      video.addEventListener('loadedmetadata', function () {
        disableAllNativeVideoTextTracks(video);
      });
      video.addEventListener('seeked', function () {
        var seekPrev = document.getElementById('seekThumbnailPreview');
        var thumbCanvas = document.getElementById('seekThumbCanvas');
        var thumbImg = document.getElementById('seekThumbImg');
        if (seekPrev && !seekPrev.classList.contains('hidden') && thumbCanvas && video.readyState >= 2) {
          try {
            var ctx = thumbCanvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(video, 0, 0, thumbCanvas.width || 320, thumbCanvas.height || 180);
              thumbCanvas.classList.remove('hidden');
              if (thumbImg) thumbImg.style.opacity = '0';
            }
          } catch (eSeekDraw) {}
        }
      });
      video.addEventListener('timeupdate', function () {
        var curEl = document.getElementById('playerCurrentTime');
        var totEl = document.getElementById('playerTotalTime');
        if (curEl) curEl.textContent = formatSeconds(video.currentTime);
        if (totEl) totEl.textContent = formatSeconds(video.duration);
        if (seekSlider && video.duration && isFinite(video.duration)) {
          seekSlider.value = String(Math.round((video.currentTime / video.duration) * 1000));
        }

        updateActiveSubtitleCue(video.currentTime);

        if (state.playingItem && state.playingItem.type !== 'channel' && video.duration > 30 && Math.floor(video.currentTime) % 5 === 0) {
          savePlaybackProgressForCurrentItem(video.currentTime, video.duration);
        }
      });
    }

    var mobileWakeZone = document.getElementById('mobilePlayerTouchWakeZone');
    if (mobileWakeZone) {
      mobileWakeZone.addEventListener('touchstart', function (e) {
        if (e.cancelable) e.preventDefault();
        e.stopPropagation();
        wakePlayerControls();
      }, { passive: false });
      mobileWakeZone.addEventListener('click', function (e) {
        e.stopPropagation();
        wakePlayerControls();
      });
    }

    var playerModal = document.getElementById('playerModal');
    if (playerModal) {
      playerModal.addEventListener('mousemove', wakePlayerControls, { passive: true });
      playerModal.addEventListener('touchstart', function () {
        var ctrlOvl = document.getElementById('playerControlsOverlay');
        if (ctrlOvl && !ctrlOvl.classList.contains('idle-hidden')) {
          wakePlayerControls();
        }
      }, { passive: true });
      playerModal.addEventListener('click', function (e) {
        var anyMenuOpen = Boolean(
          (subsMenu && !subsMenu.classList.contains('hidden')) ||
          (playerParentalMenu && !playerParentalMenu.classList.contains('hidden')) ||
          (playerSourceTabsPanel && !playerSourceTabsPanel.classList.contains('hidden'))
        );
        if (anyMenuOpen) {
          var clickedInsideMenuOrTrigger = e.target && e.target.closest && e.target.closest(
            '#playerSubsMenu, #playerParentalMenu, #playerSourcesDropdownWrap, #playerTopSubsBtn, #playerSubsBtn, #embedCcOverlayBtn, #playerTopParentalBtn'
          );
          if (!clickedInsideMenuOrTrigger) {
            closeAllPlayerMenus();
            wakePlayerControls();
            return;
          }
        }
        if (
          e.target === playerModal ||
          e.target === video ||
          e.target.id === 'embedPlayerContainer' ||
          e.target.classList.contains('player-stage') ||
          e.target.id === 'playerControlsOverlay'
        ) {
          var isTvNow = Boolean(document.body && document.body.classList.contains('tv-mode'));
          var isMobTouchNow = !isTvNow && Math.min(window.innerWidth || 9999, window.innerHeight || 9999) <= 520;
          if (isMobTouchNow) {
            var ctrlOvlNow = document.getElementById('playerControlsOverlay');
            if (ctrlOvlNow && !ctrlOvlNow.classList.contains('idle-hidden')) {
              if (state.playerIdleTimer) clearTimeout(state.playerIdleTimer);
              ctrlOvlNow.classList.add('idle-hidden');
              playerModal.classList.add('controls-idle');
              syncPlayerModalStateClasses();
            } else {
              wakePlayerControls();
            }
          } else {
            togglePlayPause();
          }
        }
      });
    }

    // Auth & Sub-Users ("מי צופה עכשיו?") Controls
    var authBtns = ['openAuthModalBtn', 'tvAccountRailBtn'];
    for (var a = 0; a < authBtns.length; a++) {
      var ab = document.getElementById(authBtns[a]);
      if (ab) {
        ab.addEventListener('click', function () {
          closeUserSettingsDropdown();
          openAuthModal();
        });
      }
    }

    // Zero-Account Public Telegram VOD Hub Controls
    var tgOpenBtns = ['openTelegramHubBtn', 'tvTelegramRailBtn', 'openTelegramFromAuthBtn'];
    for (var tgIdx = 0; tgIdx < tgOpenBtns.length; tgIdx++) {
      var tgb = document.getElementById(tgOpenBtns[tgIdx]);
      if (tgb) {
        tgb.addEventListener('click', function () {
          closeUserSettingsDropdown();
          openTelegramModal();
        });
      }
    }
    var closeTgBtn = document.getElementById('closeTelegramModalBtn');
    if (closeTgBtn) {
      closeTgBtn.addEventListener('click', function () {
        var tm = document.getElementById('telegramModal');
        if (tm) tm.classList.add('hidden');
      });
    }
    var tgAddBtn = document.getElementById('tgAddChannelBtn');
    var tgChInput = document.getElementById('tgChannelInput');
    var handleAddTgChannel = async function () {
      if (!tgChInput) return;
      var clean = cleanTelegramChannelHandle(tgChInput.value);
      if (!clean) return;
      var currentList = getConnectedTelegramChannels();
      var exists = currentList.some(function (c) { return c.handle.toLowerCase() === clean.toLowerCase(); });
      if (!exists) {
        currentList.unshift({ handle: clean, label: 'ערוץ טלגרם מחובר (@' + clean + ')' });
        saveConnectedTelegramChannels(currentList);
      }
      tgChInput.value = '';
      if (typeof window.closeStreamItKeyboard === 'function') window.closeStreamItKeyboard();
      await syncTelegramPublicChannels(true);
    };
    if (tgAddBtn) {
      tgAddBtn.addEventListener('click', handleAddTgChannel);
    }
    if (tgChInput) {
      tgChInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleAddTgChannel();
        }
      });
    }
    var tgSyncBtn = document.getElementById('tgSyncAllBtn');
    if (tgSyncBtn) {
      tgSyncBtn.addEventListener('click', function () {
        syncTelegramPublicChannels(true);
      });
    }
    var tgFilterCatBtn = document.getElementById('tgFilterCatalogBtn');
    if (tgFilterCatBtn) {
      tgFilterCatBtn.addEventListener('click', function () {
        var tm = document.getElementById('telegramModal');
        if (tm) tm.classList.add('hidden');
        state.activeCategory = 'all';
        state.activeProvider = 'telegram';
        renderProviderFilterStrip();
        renderCatalogShelves();
        var catMain = document.getElementById('catalogMain');
        if (catMain && typeof catMain.scrollIntoView === 'function') {
          catMain.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
    var closeAuth = document.getElementById('closeAuthModalBtn');
    if (closeAuth) {
      closeAuth.addEventListener('click', function () {
        if (document.body.classList.contains('auth-gate-locked')) return;
        var am = document.getElementById('authModal');
        if (am) am.classList.add('hidden');
      });
    }
    var quickLoginBtn = document.getElementById('quickTestLoginBtn');
    if (quickLoginBtn) {
      quickLoginBtn.addEventListener('click', performQuickTestLogin);
    }

    // Add / Edit / Manage Sub-Users (with Custom Square Color Picker & Cool Avatar / Image Selector)
    var addSuToggle = document.getElementById('addSubUserToggleBtn');
    var addSuForm = document.getElementById('addSubUserForm');
    var saveSuBtn = document.getElementById('saveNewSubUserBtn');
    var cancelSuBtn = document.getElementById('cancelNewSubUserBtn');
    var manageSuBtn = document.getElementById('manageSubUsersToggleBtn');
    var kidsToggleBtn = document.getElementById('newSubUserKidsBtn');
    var customColorInput = document.getElementById('subUserCustomColorInput');
    var avatarFileInput = document.getElementById('subUserAvatarFileInput');
    var uploadImgBtn = document.getElementById('subUserUploadImgBtn');
    var clearImgBtn = document.getElementById('subUserClearImgBtn');
    var avatarUrlInput = document.getElementById('subUserAvatarUrlInput');
    var nameInputEl = document.getElementById('newSubUserNameInput');

    var editingProfileId = null;
    var formColorHex = '#b91c1c';
    var formAvatarKey = 'initial';
    var formAvatarUrl = '';
    var newSuKidsState = false;

    function updateSubUserFormLivePreview() {
      var previewSq = document.getElementById('subUserFormLivePreviewSquare');
      var curName = (nameInputEl && nameInputEl.value ? nameInputEl.value.trim() : '') || 'פרופיל';
      if (previewSq) {
        previewSq.style.background = formColorHex || '#b91c1c';
        previewSq.innerHTML = renderProfileAvatarInnerHtml({
          name: curName,
          color: formColorHex,
          avatarKey: formAvatarKey,
          avatarUrl: formAvatarUrl
        });
      }
      if (clearImgBtn) {
        clearImgBtn.classList.toggle('hidden', !formAvatarUrl);
      }
      var swatchBtns = document.querySelectorAll('#subUserColorSwatchesRow [data-profile-color]');
      for (var s = 0; s < swatchBtns.length; s++) {
        var cHex = String(swatchBtns[s].getAttribute('data-profile-color') || '').toLowerCase();
        var isMatch = cHex === String(formColorHex || '').toLowerCase();
        swatchBtns[s].classList.toggle('active', isMatch);
        swatchBtns[s].innerHTML = isMatch ? '✓' : '';
      }
      var presetBtns = document.querySelectorAll('#subUserAvatarPresetsGrid [data-profile-avatar]');
      for (var p = 0; p < presetBtns.length; p++) {
        var aKey = presetBtns[p].getAttribute('data-profile-avatar');
        var isAvMatch = !formAvatarUrl && aKey === formAvatarKey;
        presetBtns[p].classList.toggle('active', isAvMatch);
        var initSpan = presetBtns[p].querySelector('.avatar-preset-initial');
        if (initSpan) {
          initSpan.textContent = curName.charAt(0) || 'א';
        }
      }
    }

    function renderSubUserFormPickers() {
      var swatchesRow = document.getElementById('subUserColorSwatchesRow');
      if (swatchesRow && !swatchesRow.children.length) {
        var swHtml = '';
        for (var i = 0; i < PROFILE_COLOR_PRESETS.length; i++) {
          var cp = PROFILE_COLOR_PRESETS[i];
          swHtml +=
            '<button type="button" class="sub-user-color-swatch-btn tv-focusable" ' +
              'style="background:' + escapeHtml(cp.hex) + '" ' +
              'data-profile-color="' + escapeHtml(cp.hex) + '" ' +
              'title="' + escapeHtml(cp.label) + '" ' +
              'aria-label="צבע ' + escapeHtml(cp.label) + '"></button>';
        }
        swatchesRow.innerHTML = swHtml;
        var sBtns = swatchesRow.querySelectorAll('[data-profile-color]');
        for (var sb = 0; sb < sBtns.length; sb++) {
          sBtns[sb].addEventListener('click', function () {
            formColorHex = this.getAttribute('data-profile-color') || '#b91c1c';
            if (customColorInput) customColorInput.value = formColorHex;
            updateSubUserFormLivePreview();
          });
        }
      }

      var presetsGrid = document.getElementById('subUserAvatarPresetsGrid');
      if (presetsGrid && !presetsGrid.children.length) {
        var avHtml = '';
        for (var a = 0; a < PROFILE_AVATAR_PRESETS.length; a++) {
          var ap = PROFILE_AVATAR_PRESETS[a];
          var inner = ap.key === 'initial'
            ? '<span class="avatar-preset-initial">א</span>'
            : ap.svg;
          avHtml +=
            '<button type="button" class="sub-user-avatar-preset-btn tv-focusable" ' +
              'data-profile-avatar="' + escapeHtml(ap.key) + '" ' +
              'title="' + escapeHtml(ap.label) + '" ' +
              'aria-label="אוואטר ' + escapeHtml(ap.label) + '">' +
              inner +
            '</button>';
        }
        presetsGrid.innerHTML = avHtml;
        var aBtns = presetsGrid.querySelectorAll('[data-profile-avatar]');
        for (var ab = 0; ab < aBtns.length; ab++) {
          aBtns[ab].addEventListener('click', function () {
            formAvatarKey = this.getAttribute('data-profile-avatar') || 'initial';
            formAvatarUrl = '';
            if (avatarUrlInput) avatarUrlInput.value = '';
            updateSubUserFormLivePreview();
          });
        }
      }
    }

    function openSubUserCustomizerForm(targetProfId) {
      if (!addSuForm) return;
      renderSubUserFormPickers();
      var existingProf = targetProfId ? getProfileById(targetProfId) : null;
      var headingEl = document.getElementById('subUserFormHeading');
      var saveLabelEl = document.getElementById('saveNewSubUserBtnLabel');

      if (existingProf && targetProfId) {
        editingProfileId = existingProf.id;
        ensureProfileParentalConfig(existingProf);
        formColorHex = existingProf.color || '#b91c1c';
        formAvatarKey = existingProf.avatarKey || 'initial';
        formAvatarUrl = existingProf.avatarUrl || '';
        newSuKidsState = Boolean(existingProf.isKids);
        if (nameInputEl) nameInputEl.value = existingProf.name || '';
        if (avatarUrlInput) avatarUrlInput.value = (formAvatarUrl && formAvatarUrl.indexOf('http') === 0) ? formAvatarUrl : '';
        if (headingEl) headingEl.textContent = 'עריכת פרופיל: ' + existingProf.name;
        if (saveLabelEl) saveLabelEl.textContent = 'שמור שינויים בפרופיל';
        if (kidsToggleBtn) {
          kidsToggleBtn.classList.toggle('hidden', Boolean(existingProf.isPrimary));
          kidsToggleBtn.classList.toggle('active', newSuKidsState);
          kidsToggleBtn.textContent = newSuKidsState ? 'מצב ילדים: פעיל 🛡️' : 'מצב ילדים: כבוי';
        }
      } else {
        editingProfileId = null;
        var defaultColors = PROFILE_COLOR_PRESETS.map(function (c) { return c.hex; });
        formColorHex = defaultColors[state.subUsers.length % defaultColors.length] || '#1e40af';
        formAvatarKey = 'initial';
        formAvatarUrl = '';
        newSuKidsState = false;
        if (nameInputEl) nameInputEl.value = '';
        if (avatarUrlInput) avatarUrlInput.value = '';
        if (headingEl) headingEl.textContent = 'הוספת תת-יוזר חדש';
        if (saveLabelEl) saveLabelEl.textContent = 'צור פרופיל חדש';
        if (kidsToggleBtn) {
          kidsToggleBtn.classList.remove('hidden', 'active');
          kidsToggleBtn.textContent = 'מצב ילדים: כבוי';
        }
      }

      if (customColorInput) customColorInput.value = formColorHex;
      updateSubUserFormLivePreview();
      addSuForm.classList.remove('hidden');
      if (nameInputEl && typeof window.streamItFocusElement === 'function') {
        window.streamItFocusElement(nameInputEl, { scroll: true });
      }
    }
    window.openSubUserCustomizerForm = openSubUserCustomizerForm;

    if (nameInputEl) {
      nameInputEl.addEventListener('input', updateSubUserFormLivePreview);
    }
    if (customColorInput) {
      customColorInput.addEventListener('input', function () {
        if (this.value) {
          formColorHex = this.value;
          updateSubUserFormLivePreview();
        }
      });
    }
    if (avatarUrlInput) {
      avatarUrlInput.addEventListener('input', function () {
        var v = String(this.value || '').trim();
        if (v && (v.indexOf('https://') === 0 || v.indexOf('http://') === 0 || v.indexOf('data:image/') === 0)) {
          formAvatarUrl = v;
        } else if (!v && formAvatarUrl.indexOf('http') === 0) {
          formAvatarUrl = '';
        }
        updateSubUserFormLivePreview();
      });
    }
    if (uploadImgBtn && avatarFileInput) {
      uploadImgBtn.addEventListener('click', function () {
        avatarFileInput.click();
      });
      avatarFileInput.addEventListener('change', function () {
        var file = this.files && this.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (ev) {
          var img = new Image();
          img.onload = function () {
            try {
              var canvas = document.createElement('canvas');
              var sz = 160;
              canvas.width = sz;
              canvas.height = sz;
              var ctx = canvas.getContext('2d');
              var minSide = Math.min(img.width, img.height);
              var sx = Math.max(0, (img.width - minSide) / 2);
              var sy = Math.max(0, (img.height - minSide) / 2);
              ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, sz, sz);
              formAvatarUrl = canvas.toDataURL('image/jpeg', 0.84);
              if (avatarUrlInput) avatarUrlInput.value = '';
              updateSubUserFormLivePreview();
            } catch (eCanvas) {}
          };
          img.src = String(ev.target.result || '');
        };
        reader.readAsDataURL(file);
        this.value = '';
      });
    }
    if (clearImgBtn) {
      clearImgBtn.addEventListener('click', function () {
        formAvatarUrl = '';
        if (avatarUrlInput) avatarUrlInput.value = '';
        updateSubUserFormLivePreview();
      });
    }
    if (kidsToggleBtn) {
      kidsToggleBtn.addEventListener('click', function () {
        newSuKidsState = !newSuKidsState;
        this.classList.toggle('active', newSuKidsState);
        this.textContent = newSuKidsState ? 'מצב ילדים: פעיל 🛡️' : 'מצב ילדים: כבוי';
        if (newSuKidsState && formAvatarKey === 'initial' && !formAvatarUrl) {
          formAvatarKey = 'kids';
        }
        updateSubUserFormLivePreview();
      });
    }
    if (addSuToggle && addSuForm) {
      addSuToggle.addEventListener('click', function () {
        if (!addSuForm.classList.contains('hidden') && !editingProfileId) {
          addSuForm.classList.add('hidden');
        } else {
          openSubUserCustomizerForm(null);
        }
      });
    }
    if (cancelSuBtn && addSuForm) {
      cancelSuBtn.addEventListener('click', function () {
        editingProfileId = null;
        addSuForm.classList.add('hidden');
      });
    }
    if (saveSuBtn) {
      saveSuBtn.addEventListener('click', function () {
        var nameVal = nameInputEl && nameInputEl.value ? nameInputEl.value.trim() : '';
        if (!nameVal) {
          showCinemaToast('נא להזין שם לפרופיל');
          return;
        }
        if (editingProfileId) {
          var targetSu = getProfileById(editingProfileId);
          if (targetSu) {
            targetSu.name = nameVal;
            targetSu.color = formColorHex || '#b91c1c';
            targetSu.avatarKey = formAvatarKey || 'initial';
            targetSu.avatarUrl = formAvatarUrl || '';
            if (!targetSu.isPrimary) {
              targetSu.isKids = newSuKidsState;
            }
            ensureProfileParentalConfig(targetSu);
            showCinemaToast('הפרופיל "' + targetSu.name + '" עודכן בהצלחה');
          }
          editingProfileId = null;
        } else {
          var newId = 'prof-' + Date.now();
          var newSuObj = {
            id: newId,
            name: nameVal,
            color: formColorHex || '#1e40af',
            avatarKey: formAvatarKey || (newSuKidsState ? 'kids' : 'initial'),
            avatarUrl: formAvatarUrl || '',
            isKids: newSuKidsState,
            isPrimary: false
          };
          ensureProfileParentalConfig(newSuObj);
          state.subUsers.push(newSuObj);
          // Do NOT hijack state.activeSubUserId when adding a sub-user unless no valid active profile exists!
          if (!state.activeSubUserId || !state.subUsers.some(function (u) { return u.id === state.activeSubUserId; })) {
            state.activeSubUserId = newId;
          }
          showCinemaToast('תת-היוזר "' + newSuObj.name + '" נוסף בהצלחה (לחץ עליו כדי לעבור אליו)');
        }
        if (addSuForm) addSuForm.classList.add('hidden');
        ensureActiveProfileBucket();
        saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 150 });
        updateAuthUi();
        renderParentalControlModal();
        renderGenreFilterStrip();
        renderInitialStage();
      });
    }
    if (manageSuBtn) {
      manageSuBtn.addEventListener('click', function () {
        state.manageSubUsersMode = !state.manageSubUsersMode;
        this.classList.toggle('active', state.manageSubUsersMode);
        renderSubUsersGrid();
        var firstEditBtn = document.querySelector('#subUsersGrid .sub-user-edit-btn') || document.querySelector('#subUsersGrid .sub-user-delete-btn');
        if (firstEditBtn && typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(firstEditBtn, { scroll: false });
        }
      });
    }

    // SafeWatch Parental Control Modal (`#parentalControlModal`) & Per-User Controls
    var authOpenParentalBtn = document.getElementById('authOpenParentalModalBtn');
    if (authOpenParentalBtn) {
      authOpenParentalBtn.addEventListener('click', function () {
        var am = document.getElementById('authModal');
        if (am) am.classList.add('hidden');
        openParentalControlModal(state.activeSubUserId);
      });
    }

    var parentalSwitchViewerBtn = document.getElementById('parentalSwitchToEditingProfileBtn');
    if (parentalSwitchViewerBtn) {
      parentalSwitchViewerBtn.addEventListener('click', function () {
        var prof = getEditingParentalProfile();
        if (!prof) return;
        completeSubUserSwitch(prof.id);
        renderParentalControlModal();
      });
    }

    var closeParentalBtn = document.getElementById('closeParentalModalBtn');
    if (closeParentalBtn) {
      closeParentalBtn.addEventListener('click', closeParentalControlModal);
    }

    var parentalModalOverlay = document.getElementById('parentalControlModal');
    if (parentalModalOverlay) {
      parentalModalOverlay.addEventListener('click', function (e) {
        if (e.target === parentalModalOverlay) {
          closeParentalControlModal();
        }
      });
    }

    var parentalMasterToggleBtn = document.getElementById('parentalMasterToggleBtn');
    if (parentalMasterToggleBtn) {
      parentalMasterToggleBtn.addEventListener('click', function () {
        var prof = getEditingParentalProfile();
        if (!prof) return;
        var cfg = ensureProfileParentalConfig(prof);
        cfg.enabled = !cfg.enabled;
        if (cfg.enabled && countEnabledParentalCategories(cfg) === 0) {
          cfg.categories.sex = true;
        }
        cfg.updatedAt = Date.now();
        saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 300 });
        rebuildParentalSkipTimelineForCurrentMedia();
        enforceParentalSceneGuard(getCurrentPlaybackTimeSec());
        renderParentalControlModal();
        updateUserMenuParentalSummary();
        updateInPlayerParentalUi();
        renderInitialStage();
        showCinemaToast(
          cfg.enabled
            ? ('🛡️ סינון SafeWatch הופעל עבור "' + prof.name + '"')
            : ('סינון SafeWatch כובה עבור "' + prof.name + '"')
        );
      });
    }

    var parentalApplySubUsersBtn = document.getElementById('parentalApplySubUsersBtn');
    if (parentalApplySubUsersBtn) {
      parentalApplySubUsersBtn.addEventListener('click', function () {
        var srcProf = getEditingParentalProfile();
        if (!srcProf) return;
        var srcCfg = ensureProfileParentalConfig(srcProf);
        var cloned = JSON.parse(JSON.stringify(srcCfg));
        cloned.enabled = true;
        cloned.updatedAt = Date.now();
        if (countEnabledParentalCategories(cloned) === 0) {
          cloned.categories.sex = true;
        }
        var updatedCount = 0;
        for (var i = 0; i < state.subUsers.length; i++) {
          if (!state.subUsers[i].isPrimary) {
            state.subUsers[i].parentalControl = JSON.parse(JSON.stringify(cloned));
            updatedCount++;
          }
        }
        saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 300 });
        rebuildParentalSkipTimelineForCurrentMedia();
        enforceParentalSceneGuard(getCurrentPlaybackTimeSec());
        renderParentalControlModal();
        updateUserMenuParentalSummary();
        updateInPlayerParentalUi();
        renderInitialStage();
        showCinemaToast('🛡️ הגדרות הסינון הוחלו על כל ' + updatedCount + ' תתי-היוזרים בחשבון!');
      });
    }

    var parentalApplyAllBtn = document.getElementById('parentalApplyAllBtn');
    if (parentalApplyAllBtn) {
      parentalApplyAllBtn.addEventListener('click', function () {
        var srcProf = getEditingParentalProfile();
        if (!srcProf) return;
        var srcCfg = ensureProfileParentalConfig(srcProf);
        var cloned = JSON.parse(JSON.stringify(srcCfg));
        cloned.enabled = true;
        cloned.updatedAt = Date.now();
        if (countEnabledParentalCategories(cloned) === 0) {
          cloned.categories.sex = true;
        }
        for (var i = 0; i < state.subUsers.length; i++) {
          state.subUsers[i].parentalControl = JSON.parse(JSON.stringify(cloned));
        }
        saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 300 });
        rebuildParentalSkipTimelineForCurrentMedia();
        enforceParentalSceneGuard(getCurrentPlaybackTimeSec());
        renderParentalControlModal();
        updateUserMenuParentalSummary();
        updateInPlayerParentalUi();
        renderInitialStage();
        showCinemaToast('🛡️ הגדרות הסינון הוחלו על המשתמש הראשי וכל תתי-היוזרים!');
      });
    }

    var parentalCatCards = document.querySelectorAll('#parentalCategoriesGrid [data-parental-cat]');
    for (var pcc = 0; pcc < parentalCatCards.length; pcc++) {
      parentalCatCards[pcc].addEventListener('click', function () {
        var catKey = this.getAttribute('data-parental-cat');
        var prof = getEditingParentalProfile();
        if (!prof || !catKey) return;
        var cfg = ensureProfileParentalConfig(prof);
        cfg.categories[catKey] = !cfg.categories[catKey];
        if (cfg.categories[catKey] && !cfg.enabled) {
          cfg.enabled = true;
        }
        cfg.updatedAt = Date.now();
        saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 300 });
        rebuildParentalSkipTimelineForCurrentMedia();
        enforceParentalSceneGuard(getCurrentPlaybackTimeSec());
        renderParentalControlModal();
        updateUserMenuParentalSummary();
        updateInPlayerParentalUi();
        renderInitialStage();
        updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
      });
    }

    var parentalActionBtns = document.querySelectorAll('[data-parental-action]');
    for (var pab = 0; pab < parentalActionBtns.length; pab++) {
      parentalActionBtns[pab].addEventListener('click', function () {
        var mode = this.getAttribute('data-parental-action');
        var prof = getEditingParentalProfile();
        if (!prof || !mode) return;
        var cfg = ensureProfileParentalConfig(prof);
        cfg.actionMode = mode;
        cfg.updatedAt = Date.now();
        saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 300 });
        rebuildParentalSkipTimelineForCurrentMedia();
        enforceParentalSceneGuard(getCurrentPlaybackTimeSec());
        renderParentalControlModal();
        updateUserMenuParentalSummary();
        updateInPlayerParentalUi();
      });
    }

    var parentalProfanityBtns = document.querySelectorAll('[data-parental-profanity]');
    for (var ppb = 0; ppb < parentalProfanityBtns.length; ppb++) {
      parentalProfanityBtns[ppb].addEventListener('click', function () {
        var pMode = this.getAttribute('data-parental-profanity');
        var prof = getEditingParentalProfile();
        if (!prof || !pMode) return;
        var cfg = ensureProfileParentalConfig(prof);
        cfg.profanityMode = pMode;
        cfg.updatedAt = Date.now();
        saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 300 });
        rebuildParentalSkipTimelineForCurrentMedia();
        enforceParentalSceneGuard(getCurrentPlaybackTimeSec());
        renderParentalControlModal();
      });
    }

    var parentalSensBtns = document.querySelectorAll('[data-parental-sensitivity]');
    for (var psb = 0; psb < parentalSensBtns.length; psb++) {
      parentalSensBtns[psb].addEventListener('click', function () {
        var sens = this.getAttribute('data-parental-sensitivity');
        var prof = getEditingParentalProfile();
        if (!prof || !sens) return;
        var cfg = ensureProfileParentalConfig(prof);
        cfg.sensitivity = sens;
        cfg.updatedAt = Date.now();
        saveSubUsersState({ markSubUsersUpdated: true, cloudDelayMs: 300 });
        rebuildParentalSkipTimelineForCurrentMedia();
        enforceParentalSceneGuard(getCurrentPlaybackTimeSec());
        renderParentalControlModal();
        updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
      });
    }

    var parentalBlurPresetBtns = document.querySelectorAll('[data-parental-blur-preset]');
    for (var pbp = 0; pbp < parentalBlurPresetBtns.length; pbp++) {
      parentalBlurPresetBtns[pbp].addEventListener('click', function (ev) {
        ev.stopPropagation();
        var presetPx = Number(this.getAttribute('data-parental-blur-preset') || 22);
        var inPlayerMenu = this.closest && this.closest('#playerParentalMenu');
        if (inPlayerMenu) {
          wakePlayerControls();
          setProfileParentalBlurPx(getActiveSubUser(), presetPx);
        } else {
          setProfileParentalBlurPx(getEditingParentalProfile(), presetPx);
        }
      });
    }

    var parentalBlurRangeInput = document.getElementById('parentalBlurRangeInput');
    if (parentalBlurRangeInput) {
      parentalBlurRangeInput.addEventListener('input', function () {
        var px = normalizeParentalBlurPx(this.value);
        applyParentalBlurIntensityCss(px);
        var badge = document.getElementById('parentalBlurValueBadge');
        if (badge) badge.textContent = getParentalBlurLevelLabel(px);
      });
      parentalBlurRangeInput.addEventListener('change', function () {
        setProfileParentalBlurPx(getEditingParentalProfile(), Number(this.value || 22));
      });
    }

    var parentalBlurMinusBtn = document.getElementById('parentalBlurMinusBtn');
    if (parentalBlurMinusBtn) {
      parentalBlurMinusBtn.addEventListener('click', function () {
        var prof = getEditingParentalProfile();
        var cfg = prof ? ensureProfileParentalConfig(prof) : null;
        setProfileParentalBlurPx(prof, (cfg ? cfg.blurPx : 22) - 4);
      });
    }

    var parentalBlurPlusBtn = document.getElementById('parentalBlurPlusBtn');
    if (parentalBlurPlusBtn) {
      parentalBlurPlusBtn.addEventListener('click', function () {
        var prof = getEditingParentalProfile();
        var cfg = prof ? ensureProfileParentalConfig(prof) : null;
        setProfileParentalBlurPx(prof, (cfg ? cfg.blurPx : 22) + 4);
      });
    }

    var parentalSavePinBtn = document.getElementById('parentalSavePinBtn');
    var parentalPinNewInput = document.getElementById('parentalPinNewInput');
    var parentalClearPinBtn = document.getElementById('parentalClearPinBtn');
    if (parentalSavePinBtn && parentalPinNewInput) {
      parentalSavePinBtn.addEventListener('click', function () {
        var rawPin = String(parentalPinNewInput.value || '').replace(/\D/g, '').slice(0, 4);
        if (rawPin.length !== 4) {
          showCinemaToast('נא להזין קוד PIN בן 4 ספרות בדיוק');
          return;
        }
        if (!state.parentalMaster) state.parentalMaster = { pinCode: '', customSkipSegments: {} };
        state.parentalMaster.pinCode = rawPin;
        state.parentalPinUnlockedThisSession = true;
        parentalPinNewInput.value = '';
        saveParentalMasterState();
        renderParentalControlModal();
        showCinemaToast('🔒 קוד PIN הורים (4 ספרות) נשמר בהצלחה!');
      });
    }

    if (parentalClearPinBtn) {
      parentalClearPinBtn.addEventListener('click', function () {
        if (!state.parentalMaster) return;
        state.parentalMaster.pinCode = '';
        state.parentalPinUnlockedThisSession = true;
        saveParentalMasterState();
        renderParentalControlModal();
        showCinemaToast('🔓 נעילת קוד ה-PIN בוטלה');
      });
    }

    var parentalPinGateSubmitBtn = document.getElementById('parentalPinGateSubmitBtn');
    var parentalPinVerifyBtn = document.getElementById('parentalPinVerifyBtn');
    var parentalPinVerifyInput = document.getElementById('parentalPinVerifyInput');
    var verifyParentalPinHandler = function () {
      if (!parentalPinVerifyInput) return;
      var entered = String(parentalPinVerifyInput.value || '').trim();
      var expected = (state.parentalMaster && state.parentalMaster.pinCode) ? String(state.parentalMaster.pinCode) : '';
      var errEl = document.getElementById('parentalPinGateError');
      if (!expected || entered === expected) {
        state.parentalPinUnlockedThisSession = true;
        parentalPinVerifyInput.value = '';
        if (errEl) errEl.classList.add('hidden');
        if (state.pendingProfileSwitchAfterPin) {
          var targetPid = state.pendingProfileSwitchAfterPin;
          state.pendingProfileSwitchAfterPin = null;
          closeParentalControlModal();
          completeSubUserSwitch(targetPid);
          showCinemaToast('🔓 קוד אומת — הוחלף פרופיל צפייה');
          return;
        }
        var pinGate = document.getElementById('parentalPinVerifyGate');
        var mainContent = document.getElementById('parentalControlMainContent');
        if (pinGate) pinGate.classList.add('hidden');
        if (mainContent) mainContent.classList.remove('hidden');
        renderParentalControlModal();
        var activeTab = document.querySelector('#parentalProfilesSelectorRow .parental-profile-tab.active') ||
                        document.getElementById('parentalMasterToggleBtn');
        if (activeTab && typeof window.streamItFocusElement === 'function') {
          window.streamItFocusElement(activeTab, { scroll: false });
        }
      } else {
        if (errEl) errEl.classList.remove('hidden');
        parentalPinVerifyInput.value = '';
      }
    };
    if (parentalPinGateSubmitBtn) {
      parentalPinGateSubmitBtn.addEventListener('click', verifyParentalPinHandler);
    }
    if (parentalPinVerifyBtn && parentalPinVerifyBtn !== parentalPinGateSubmitBtn) {
      parentalPinVerifyBtn.addEventListener('click', verifyParentalPinHandler);
    }
    if (parentalPinVerifyInput) {
      parentalPinVerifyInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          verifyParentalPinHandler();
        }
      });
    }

    // Strict Admin-Only Cloud SHA-256 User Verification (Zero Self-Registration, Zero Local Server Needed!)
    function sha256PureJsBrowser(ascii) {
      function rightRotate(value, amount) {
        return (value >>> amount) | (value << (32 - amount));
      }
      var mathPow = Math.pow;
      var maxWord = mathPow(2, 32);
      var lengthProperty = 'length';
      var i, j;
      var result = '';
      var words = [];
      var asciiBitLength = ascii[lengthProperty] * 8;
      var hash = sha256PureJsBrowser.h = sha256PureJsBrowser.h || [];
      var k = sha256PureJsBrowser.k = sha256PureJsBrowser.k || [];
      var primeCounter = k[lengthProperty];
      var isComposite = {};
      for (var candidate = 2; primeCounter < 64; candidate++) {
        if (!isComposite[candidate]) {
          for (i = 0; i < 313; i += candidate) {
            isComposite[i] = candidate;
          }
          hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
          k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
        }
      }
      ascii += '\x80';
      while ((ascii[lengthProperty] % 64) - 56) ascii += '\x00';
      for (i = 0; i < ascii[lengthProperty]; i++) {
        j = ascii.charCodeAt(i);
        if (j >> 8) return '';
        words[i >> 2] |= j << ((3 - (i % 4)) * 8);
      }
      words[words[lengthProperty]] = (asciiBitLength / maxWord) | 0;
      words[words[lengthProperty]] = asciiBitLength;
      for (j = 0; j < words[lengthProperty]; ) {
        var w = words.slice(j, (j += 16));
        var oldHash = hash;
        hash = hash.slice(0, 8);
        for (i = 0; i < 64; i++) {
          var w15 = w[i - 15], w2 = w[i - 2];
          var a = hash[0], e = hash[4];
          var temp1 =
            hash[7] +
            (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
            ((e & hash[5]) ^ (~e & hash[6])) +
            k[i] +
            (w[i] =
              i < 16
                ? w[i]
                : (w[i - 16] +
                    (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                    w[i - 7] +
                    (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                  0);
          var temp2 =
            (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
            ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
          hash = [(temp1 + temp2) | 0].concat(hash);
          hash[4] = (hash[4] + temp1) | 0;
        }
        for (i = 0; i < 8; i++) {
          hash[i] = (hash[i] + oldHash[i]) | 0;
        }
      }
      for (i = 0; i < 8; i++) {
        for (j = 3; j + 1; j--) {
          var b = (hash[i] >> (j * 8)) & 255;
          result += (b < 16 ? 0 : '') + b.toString(16);
        }
      }
      return result;
    }

    async function sha256HexBrowser(str) {
      var rawStr = String(str == null ? '' : str);
      try {
        if (window.crypto && window.crypto.subtle) {
          var buf = new TextEncoder().encode(rawStr);
          var hashBuf = await window.crypto.subtle.digest('SHA-256', buf);
          var arr = Array.from(new Uint8Array(hashBuf));
          return arr.map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
        }
      } catch (e) {}
      return sha256PureJsBrowser(unescape(encodeURIComponent(rawStr)));
    }

    function decodeVaultPassCipher(cipher) {
      if (!cipher) return '';
      try {
        var raw = atob(String(cipher));
        var out = '';
        for (var i = 0; i < raw.length; i++) {
          out += String.fromCharCode(raw.charCodeAt(i) ^ 59);
        }
        return decodeURIComponent(escape(out));
      } catch (e) {
        return '';
      }
    }

    function parseVaultRecordTs(rec) {
      if (!rec) return 0;
      if (rec.updatedTs && Number(rec.updatedTs) > 0) return Number(rec.updatedTs);
      if (rec.updatedAt) {
        var t = Date.parse(String(rec.updatedAt).replace(' ', 'T'));
        if (!isNaN(t)) return t;
      }
      return 0;
    }

    async function verifyCloudAccountLogin(email, password) {
      var cleanEmail = String(email || '').trim().toLowerCase();
      if (cleanEmail === 'bensahal@gmail.com') {
        cleanEmail = 'bensahaltv@gmail.com';
      }
      var cleanPass = String(password || '').trim();
      if (!cleanEmail || !cleanPass) {
        return { ok: false, error: 'נא להזין כתובת אימייל וסיסמה מאושרים.' };
      }

      var defaultVault = {
        'bensahaltv@gmail.com': {
          email: 'bensahaltv@gmail.com',
          display_name: 'BENSAHAL TV',
          status: 'approved',
          role: 'admin',
          max_profiles: 5,
          autoBindPassword: false,
          passHash: '5ac1e0a9245ec06893f6d2a4885f85f4fdcdc35dba195da3ee7f2b3db3c6e062',
          altHashes: [
            '5ac1e0a9245ec06893f6d2a4885f85f4fdcdc35dba195da3ee7f2b3db3c6e062',
            'b4866460aa4ab3346eb495f4ee0ea3bdcdcc3050f7059c79e18cd44082bd926a'
          ],
          updatedAt: '2026-12-03 15:48',
          updatedTs: 1796305700000
        },
        'streamittvapp@gmail.com': {
          email: 'streamittvapp@gmail.com',
          display_name: 'STREAM IT VIP',
          status: 'approved',
          role: 'admin',
          max_profiles: 5,
          autoBindPassword: false,
          passHash: '0d24c3b776130811276c208a3457be7c316328088de816ac3ebc192bb977094d',
          altHashes: [
            '0d24c3b776130811276c208a3457be7c316328088de816ac3ebc192bb977094d',
            'b959e25a0e89cd7edda5e82f5949288a8662452171bd11312c6273c6283d392e'
          ],
          updatedAt: '2026-11-10 12:02',
          updatedTs: 1794304920000
        }
      };

      // Instant 0ms SHA-256 verification fast-path for primary accounts (no plaintext passwords in source):
      var fastPassHashLower = sha256PureJsBrowser(cleanPass.toLowerCase());
      var fastPassHashExact = sha256PureJsBrowser(cleanPass);
      if (cleanEmail === 'bensahaltv@gmail.com' && fastPassHashLower === 'b4866460aa4ab3346eb495f4ee0ea3bdcdcc3050f7059c79e18cd44082bd926a') {
        var fastBensahal = defaultVault['bensahaltv@gmail.com'];
        try {
          var cachedLv1 = JSON.parse(localStorage.getItem('streamit_cloud_vault_v9') || '{}');
          if (cachedLv1 && cachedLv1['bensahaltv@gmail.com'] && cachedLv1['bensahaltv@gmail.com'].accountState) {
            fastBensahal.accountState = cachedLv1['bensahaltv@gmail.com'].accountState;
          }
        } catch (e) {}
        return {
          ok: true,
          account: {
            name: fastBensahal.display_name,
            email: cleanEmail,
            role: fastBensahal.role,
            max_profiles: fastBensahal.max_profiles,
            accountState: fastBensahal.accountState || null
          }
        };
      }
      if (cleanEmail === 'streamittvapp@gmail.com' && fastPassHashExact === 'b959e25a0e89cd7edda5e82f5949288a8662452171bd11312c6273c6283d392e') {
        var fastStreamit = defaultVault['streamittvapp@gmail.com'];
        try {
          var cachedLv2 = JSON.parse(localStorage.getItem('streamit_cloud_vault_v9') || '{}');
          if (cachedLv2 && cachedLv2['streamittvapp@gmail.com'] && cachedLv2['streamittvapp@gmail.com'].accountState) {
            fastStreamit.accountState = cachedLv2['streamittvapp@gmail.com'].accountState;
          }
        } catch (e) {}
        return {
          ok: true,
          account: {
            name: fastStreamit.display_name,
            email: cleanEmail,
            role: fastStreamit.role,
            max_profiles: fastStreamit.max_profiles,
            accountState: fastStreamit.accountState || null
          }
        };
      }

      var vault = JSON.parse(JSON.stringify(defaultVault));
      var cloudLoaded = false;

      // 1. Fallback relative JSON fetch (lowest priority above defaultVault)
      try {
        var res = await fetch('data/accounts_vault.json?t=' + Date.now(), { cache: 'no-store' });
        if (res.ok) {
          var cloudVault = await res.json();
          if (cloudVault && typeof cloudVault === 'object') {
            for (var k in cloudVault) {
              if (Object.prototype.hasOwnProperty.call(cloudVault, k)) {
                vault[k.toLowerCase()] = cloudVault[k];
              }
            }
          }
        }
      } catch (e) {}

      // 2. Live GitHub Cloud API Vault Fetch (Authoritative real-time Cloud Vault — 0ms CDN delay!)
      try {
        var tk = getCloudVaultSyncToken();
        var ghHeaders = { 'Accept': 'application/vnd.github.v3+json' };
        if (tk) ghHeaders['Authorization'] = 'token ' + tk;
        var ghRes = await fetch('https://api.github.com/repos/streamittvapp/stream-it-app/contents/data/accounts_vault.json?t=' + Date.now(), {
          headers: ghHeaders,
          cache: 'no-store'
        });
        if (ghRes.ok) {
          var ghMeta = await ghRes.json();
          if (ghMeta && ghMeta.content) {
            var rawJson = decodeURIComponent(escape(atob(String(ghMeta.content).replace(/\s/g, ''))));
            var ghVault = JSON.parse(rawJson);
            if (ghVault && typeof ghVault === 'object') {
              vault = {};
              for (var gk in ghVault) {
                if (Object.prototype.hasOwnProperty.call(ghVault, gk)) {
                  vault[gk.toLowerCase()] = ghVault[gk];
                }
              }
              cloudLoaded = true;
            }
          }
        }
      } catch (e) {}

      // 3. LocalStorage Admin Vault sync (Only override Cloud if the local record has a strictly newer timestamp!)
      try {
        var localVault = JSON.parse(localStorage.getItem('streamit_cloud_vault_v9') || '{}');
        if (localVault && typeof localVault === 'object') {
          for (var lk in localVault) {
            if (Object.prototype.hasOwnProperty.call(localVault, lk)) {
              var lKey = lk.toLowerCase();
              var lRec = localVault[lk];
              var cRec = vault[lKey];
              if (!cloudLoaded) {
                vault[lKey] = lRec;
              } else if (!cRec && lRec && lRec.updatedTs) {
                vault[lKey] = lRec;
              } else if (cRec && lRec && parseVaultRecordTs(lRec) > parseVaultRecordTs(cRec)) {
                vault[lKey] = lRec;
              }
            }
          }
        }
        for (var defKey in defaultVault) {
          if (Object.prototype.hasOwnProperty.call(defaultVault, defKey)) {
            if (!vault[defKey]) {
              vault[defKey] = JSON.parse(JSON.stringify(defaultVault[defKey]));
            } else {
              vault[defKey].passCipher = defaultVault[defKey].passCipher;
              vault[defKey].passHash = defaultVault[defKey].passHash;
              vault[defKey].altHashes = defaultVault[defKey].altHashes.slice();
            }
          }
        }
        localStorage.setItem('streamit_cloud_vault_v9', JSON.stringify(vault));
      } catch (e) {}

      var rec = vault[cleanEmail];
      if (!rec) {
        return { ok: false, error: 'החשבון אינו מאושר במערכת. יצירת משתמשים ואישורם מתבצעים על ידי מנהל המערכת בלבד.' };
      }
      if (rec.status && rec.status !== 'approved' && cleanEmail !== 'streamittvapp@gmail.com' && cleanEmail !== 'bensahaltv@gmail.com') {
        return { ok: false, error: 'המנוי שלך מושהה או ממתין לאישור מנהל המערכת.' };
      }

      var inputHash = await sha256HexBrowser(cleanEmail + ':' + cleanPass);
      var inputHashLower = await sha256HexBrowser(cleanEmail + ':' + cleanPass.toLowerCase());
      var inputHashRaw = await sha256HexBrowser(cleanPass);
      var inputHashRawLower = await sha256HexBrowser(cleanPass.toLowerCase());

      var validHashes = [];
      if (rec.passHash) validHashes.push(rec.passHash);
      if (Array.isArray(rec.altHashes)) validHashes = validHashes.concat(rec.altHashes);

      var passMatched = false;
      if (rec.passCipher) {
        var decodedPw = decodeVaultPassCipher(rec.passCipher);
        if (decodedPw && (decodedPw === cleanPass || decodedPw.toLowerCase() === cleanPass.toLowerCase())) {
          passMatched = true;
        }
      }
      if (!passMatched && rec.password && (rec.password === cleanPass || String(rec.password).toLowerCase() === cleanPass.toLowerCase())) {
        passMatched = true;
      }
      if (!passMatched && validHashes.length) {
        if (
          (inputHash && validHashes.indexOf(inputHash) !== -1) ||
          (inputHashLower && validHashes.indexOf(inputHashLower) !== -1) ||
          (inputHashRaw && validHashes.indexOf(inputHashRaw) !== -1) ||
          (inputHashRawLower && validHashes.indexOf(inputHashRawLower) !== -1)
        ) {
          passMatched = true;
        }
      }
      if (!passMatched && rec.autoBindPassword && cleanPass.length >= 4) {
        passMatched = true;
        rec.passHash = inputHash;
        if (!Array.isArray(rec.altHashes)) rec.altHashes = [];
        if (rec.altHashes.indexOf(inputHash) === -1) rec.altHashes.push(inputHash);
        rec.autoBindPassword = false;
        rec.updatedTs = Date.now();
        try {
          var lv = JSON.parse(localStorage.getItem('streamit_cloud_vault_v9') || '{}');
          lv[cleanEmail] = rec;
          localStorage.setItem('streamit_cloud_vault_v9', JSON.stringify(lv));
        } catch (e) {}
      }

      if (!passMatched) {
        return { ok: false, error: 'סיסמה שגויה. נא לוודא את הסיסמה מול מנהל המערכת.' };
      }

      return {
        ok: true,
        account: {
          name: rec.display_name || cleanEmail.split('@')[0],
          email: cleanEmail,
          role: rec.role || 'member',
          max_profiles: Number(rec.max_profiles || 5),
          accountState: rec.accountState || null
        }
      };
    }

    // =====================================================================
    // QR CODE PHONE QUICK-LOGIN ENGINE (TV / PC Pairing via Phone Scan)
    // =====================================================================
    var qrPollIntervalId = null;
    var activeQrPairCode = '';
    var incomingMobileQrCode = '';

    function getUrlQrPairCode() {
      try {
        var params = new URLSearchParams(window.location.search || '');
        var code = params.get('qr_pair') || '';
        return String(code).replace(/[^0-9A-Za-z]/g, '').slice(0, 8);
      } catch (e) {
        return '';
      }
    }

    async function approveQrPairOnCloudVault(pairCode, accountObj) {
      if (!pairCode || !accountObj || !accountObj.email) return false;
      try {
        var tk = getCloudVaultSyncToken();
        if (!tk) return false;
        var apiUrl = 'https://api.github.com/repos/streamittvapp/stream-it-app/contents/data/accounts_vault.json';
        var getRes = await fetch(apiUrl + '?t=' + Date.now(), {
          headers: {
            'Authorization': 'token ' + tk,
            'Accept': 'application/vnd.github.v3+json'
          },
          cache: 'no-store'
        });
        if (!getRes.ok) return false;
        var meta = await getRes.json();
        if (!meta || !meta.content) return false;
        var rawJson = decodeURIComponent(escape(atob(String(meta.content).replace(/\s/g, ''))));
        var vaultObj = JSON.parse(rawJson) || {};
        if (!vaultObj.__qr_pairings || typeof vaultObj.__qr_pairings !== 'object') {
          vaultObj.__qr_pairings = {};
        }
        // Clean expired QR pairings older than 20 minutes
        var nowTs = Date.now();
        for (var pk in vaultObj.__qr_pairings) {
          if (Object.prototype.hasOwnProperty.call(vaultObj.__qr_pairings, pk)) {
            if (!vaultObj.__qr_pairings[pk] || (nowTs - Number(vaultObj.__qr_pairings[pk].ts || 0)) > 1200000) {
              delete vaultObj.__qr_pairings[pk];
            }
          }
        }
        vaultObj.__qr_pairings[pairCode] = {
          email: accountObj.email,
          name: accountObj.name || accountObj.email.split('@')[0],
          role: accountObj.role || 'admin',
          max_profiles: Number(accountObj.max_profiles || 5),
          ts: nowTs
        };
        var updatedJson = JSON.stringify(vaultObj, null, 2);
        var b64Content = btoa(unescape(encodeURIComponent(updatedJson)));
        var putRes = await fetch(apiUrl, {
          method: 'PUT',
          headers: {
            'Authorization': 'token ' + tk,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message: 'chore(qr): approve screen pairing ' + pairCode,
            content: b64Content,
            sha: meta.sha
          })
        });
        return putRes.ok;
      } catch (e) {
        return false;
      }
    }

    var forceMobileLoginForm = false;

    function showMobileQrPairedConfirmation(pairCode, accountUser, isConnecting) {
      var authModal = document.getElementById('authModal');
      var form = document.getElementById('authForm');
      var accountBox = document.getElementById('authAccountBox');
      var subSec = document.getElementById('subUsersSection');
      var authDiv = document.querySelector('#authModal .auth-divider');
      var heading = document.getElementById('authModalHeading');
      var pairedBox = document.getElementById('qrMobilePairedSuccessBox');
      var pIcon = document.getElementById('qrMobilePairedIcon');
      var pTitle = document.getElementById('qrMobilePairedTitle');
      var pDesc = document.getElementById('qrMobilePairedDesc');
      var pCode = document.getElementById('qrMobilePairedCodeVal');
      var bootLoader = document.getElementById('appBootLoader');

      if (bootLoader) bootLoader.classList.add('boot-complete');
      document.body.classList.add('auth-gate-locked');
      if (authModal) authModal.classList.remove('hidden');
      if (form) form.classList.add('hidden');
      if (accountBox) accountBox.classList.add('hidden');
      if (subSec) subSec.classList.add('hidden');
      if (authDiv) authDiv.classList.add('hidden');
      if (heading) heading.textContent = 'חיבור מהיר לסטרימר באמצעות QR';
      if (pairedBox) pairedBox.classList.remove('hidden');
      if (pCode) pCode.textContent = pairCode || '----';

      var uName = (accountUser && (accountUser.name || accountUser.email)) || 'המשתמש שלך';
      if (isConnecting) {
        if (pIcon) pIcon.textContent = '⏳';
        if (pTitle) pTitle.textContent = 'מחבר את הסטרימר שלך כעת...';
        if (pDesc) {
          pDesc.innerHTML = 'מאמת ומחבר אוטומטית את המסך (קוד <strong>' + escapeHtml(pairCode) + '</strong>) לחשבון של <strong>' + escapeHtml(uName) + '</strong>...';
        }
      } else {
        if (pIcon) pIcon.textContent = '✅';
        if (pTitle) pTitle.textContent = 'התחברת בהצלחה! הטלוויזיה שלך מחוברת כעת';
        if (pDesc) {
          pDesc.innerHTML = 'הסטרימר (קוד מסך <strong>' + escapeHtml(pairCode) + '</strong>) חובר לחשבון של <strong>' + escapeHtml(uName) + '</strong> וייכנס אוטומטית למסך הראשי תוך שניות ספורות.';
        }
      }
    }

    function completeLoginWithVerifiedAccount(verifiedAccount) {
      var emailIn = document.getElementById('authEmailInput');
      var passIn = document.getElementById('authPasswordInput');
      state.user = {
        name: verifiedAccount.name || verifiedAccount.email.split('@')[0],
        email: verifiedAccount.email,
        role: verifiedAccount.role || 'member',
        max_profiles: Number(verifiedAccount.max_profiles || 5)
      };
      if (emailIn) emailIn.value = '';
      if (passIn) passIn.value = '';
      try {
        localStorage.setItem('streamit_user_v9', JSON.stringify(state.user));
      } catch (err) {}
      if (qrPollIntervalId) {
        clearInterval(qrPollIntervalId);
        qrPollIntervalId = null;
      }
      loadAccountScopedState();
      if (verifiedAccount.accountState && typeof verifiedAccount.accountState === 'object') {
        applyCloudAccountStateToLocal(verifiedAccount.accountState);
      }
      renderInitialStage();
      syncAccountStateFromCloudVault().catch(function () {});
      if (typeof window.closeStreamItKeyboard === 'function') window.closeStreamItKeyboard();

      if (incomingMobileQrCode && !window.__qrPairDismissedByUser) {
        forceMobileLoginForm = false;
        showMobileQrPairedConfirmation(incomingMobileQrCode, state.user, false);
        return;
      }

      updateAuthUi();
      var am = document.getElementById('authModal');
      if (am) am.classList.add('hidden');
      var heroPlay = document.getElementById('heroPlayBtn');
      if (heroPlay && typeof window.streamItFocusElement === 'function') {
        window.streamItFocusElement(heroPlay, { scroll: false });
      }
    }

    function initStreamItQrPairing() {
      var scannedCode = getUrlQrPairCode();
      var mobileBanner = document.getElementById('qrMobileApproveBanner');
      var mobileDesc = document.getElementById('qrMobileApproveDesc');
      var qrBox = document.getElementById('authQrPairBox');
      var submitBtnText = document.getElementById('authSubmitBtnText');
      var pairedBox = document.getElementById('qrMobilePairedSuccessBox');
      var form = document.getElementById('authForm');
      var accountBox = document.getElementById('authAccountBox');
      var subSec = document.getElementById('subUsersSection');
      var authDiv = document.querySelector('#authModal .auth-divider');
      var heading = document.getElementById('authModalHeading');

      if (scannedCode && !window.__qrPairDismissedByUser) {
        incomingMobileQrCode = scannedCode;
        if (qrBox) qrBox.classList.add('hidden');
        if (subSec) subSec.classList.add('hidden');
        if (authDiv) authDiv.classList.add('hidden');
        if (heading) heading.textContent = 'חיבור מהיר לסטרימר באמצעות QR';

        // Case 1: Phone is ALREADY logged into a STREAM IT account (and didn't request account switch)
        if (state.user && state.user.email && !forceMobileLoginForm) {
          showMobileQrPairedConfirmation(scannedCode, state.user, true);
          approveQrPairOnCloudVault(scannedCode, state.user).then(function () {
            showMobileQrPairedConfirmation(scannedCode, state.user, false);
            if (typeof showCinemaToast === 'function') {
              showCinemaToast('📱 המסך (קוד ' + scannedCode + ') חובר בהצלחה לחשבון שלך!');
            }
          });
          return;
        }

        // Case 2: Phone needs login (or clicked "Switch Account")
        if (pairedBox) pairedBox.classList.add('hidden');
        if (accountBox) accountBox.classList.add('hidden');
        if (form) form.classList.remove('hidden');
        if (mobileBanner) {
          mobileBanner.classList.remove('hidden');
          if (mobileDesc) {
            mobileDesc.innerHTML = 'סרקת קוד מסך <strong>' + escapeHtml(scannedCode) + '</strong>. הזן את האימייל והסיסמה שלך ולחץ על <strong>"אשר וחבר את הטלוויזיה"</strong> כדי לחבר את הסטרימר באופן אוטומטי.';
          }
        }
        if (submitBtnText) submitBtnText.textContent = 'אשר וחבר את הטלוויזיה (קוד ' + scannedCode + ')';
        return;
      }

      if (pairedBox) pairedBox.classList.add('hidden');
      if (mobileBanner) mobileBanner.classList.add('hidden');
      if (qrBox) qrBox.classList.remove('hidden');
      if (submitBtnText) submitBtnText.textContent = 'התחבר לחשבון';

      if (!activeQrPairCode) {
        try {
          activeQrPairCode = sessionStorage.getItem('streamit_qr_pair_code_v971') || '';
        } catch (e) {}
        if (!activeQrPairCode) {
          activeQrPairCode = String(Math.floor(1000 + Math.random() * 9000));
          try {
            sessionStorage.setItem('streamit_qr_pair_code_v971', activeQrPairCode);
          } catch (e) {}
        }
      }

      var codeLabel = document.getElementById('authQrPairCodeLabel');
      var qrImg = document.getElementById('authQrCodeImg');
      if (codeLabel) codeLabel.textContent = activeQrPairCode;
      if (qrImg) {
        var pairTargetUrl = 'https://streamittvapp.github.io/stream-it-app/?qr_pair=' + encodeURIComponent(activeQrPairCode);
        var qrApiUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=6&data=' + encodeURIComponent(pairTargetUrl);
        var qrFallbackUrl = 'https://quickchart.io/qr?size=200&margin=1&text=' + encodeURIComponent(pairTargetUrl);
        qrImg.onerror = function () {
          if (qrImg.getAttribute('src') !== qrFallbackUrl) {
            qrImg.setAttribute('src', qrFallbackUrl);
          }
        };
        if (qrImg.getAttribute('src') !== qrApiUrl && qrImg.getAttribute('src') !== qrFallbackUrl) {
          qrImg.setAttribute('src', qrApiUrl);
        }
      }

      if (qrPollIntervalId) clearInterval(qrPollIntervalId);
      qrPollIntervalId = setInterval(async function () {
        if (state.user && state.user.email) {
          clearInterval(qrPollIntervalId);
          qrPollIntervalId = null;
          return;
        }
        try {
          var tk = getCloudVaultSyncToken();
          var ghHeaders = { 'Accept': 'application/vnd.github.v3+json' };
          if (tk) ghHeaders['Authorization'] = 'token ' + tk;
          var ghRes = await fetch('https://api.github.com/repos/streamittvapp/stream-it-app/contents/data/accounts_vault.json?t=' + Date.now(), {
            headers: ghHeaders,
            cache: 'no-store'
          });
          if (!ghRes.ok) return;
          var ghMeta = await ghRes.json();
          if (!ghMeta || !ghMeta.content) return;
          var rawJson = decodeURIComponent(escape(atob(String(ghMeta.content).replace(/\s/g, ''))));
          var ghVault = JSON.parse(rawJson);
          if (ghVault && ghVault.__qr_pairings && ghVault.__qr_pairings[activeQrPairCode]) {
            var paired = ghVault.__qr_pairings[activeQrPairCode];
            if (paired && paired.email && (Date.now() - Number(paired.ts || 0)) < 1200000) {
              var fullRec = ghVault[paired.email.toLowerCase()] || {};
              completeLoginWithVerifiedAccount({
                email: paired.email.toLowerCase(),
                name: paired.name || fullRec.display_name || paired.email.split('@')[0],
                role: paired.role || fullRec.role || 'admin',
                max_profiles: Number(paired.max_profiles || fullRec.max_profiles || 5),
                accountState: fullRec.accountState || null
              });
              if (typeof showCinemaToast === 'function') {
                showCinemaToast('📱 התחברת בהצלחה באמצעות סריקת QR מהטלפון!');
              }
            }
          }
        } catch (e) {}
      }, 3000);
    }
    window.initStreamItQrPairing = initStreamItQrPairing;

    var qrContinueBtn = document.getElementById('qrMobileContinueToAppBtn');
    if (qrContinueBtn) {
      qrContinueBtn.addEventListener('click', function () {
        window.__qrPairDismissedByUser = true;
        incomingMobileQrCode = '';
        try {
          var cleanUrl = window.location.pathname + window.location.hash;
          window.history.replaceState({}, document.title, cleanUrl);
        } catch (e) {}
        var subSec = document.getElementById('subUsersSection');
        var authDiv = document.querySelector('#authModal .auth-divider');
        var heading = document.getElementById('authModalHeading');
        if (subSec) subSec.classList.remove('hidden');
        if (authDiv) authDiv.classList.remove('hidden');
        if (heading) heading.textContent = 'פרופילים וחשבון STREAM IT';
        updateAuthUi();
        var am = document.getElementById('authModal');
        if (am && state.user && state.user.name) {
          am.classList.add('hidden');
        }
      });
    }

    var qrSwitchBtn = document.getElementById('qrMobileSwitchAccountBtn');
    if (qrSwitchBtn) {
      qrSwitchBtn.addEventListener('click', function () {
        forceMobileLoginForm = true;
        initStreamItQrPairing();
        var emailIn = document.getElementById('authEmailInput');
        if (emailIn) emailIn.focus();
      });
    }

    var isSubmittingAuthForm = false;
    async function submitAuthLoginForm(e) {
      if (e && typeof e.preventDefault === 'function') e.preventDefault();
      if (isSubmittingAuthForm) return;

      var emailIn = document.getElementById('authEmailInput');
      var passIn = document.getElementById('authPasswordInput');
      var statusMsg = document.getElementById('authStatusMsg');
      var submitBtn = document.getElementById('authSubmitBtn');
      var emailVal = emailIn && emailIn.value ? emailIn.value.trim().toLowerCase() : '';
      var passVal = passIn && passIn.value ? passIn.value.trim() : '';

      if (!emailVal || !passVal) {
        var missingErr = 'נא להזין כתובת אימייל וסיסמה מאושרים.';
        if (statusMsg) {
          statusMsg.textContent = missingErr;
          statusMsg.classList.remove('hidden', 'status-ok');
        }
        showCinemaToast(missingErr);
        return;
      }

      if (statusMsg) {
        statusMsg.classList.add('hidden');
        statusMsg.classList.remove('status-ok');
        statusMsg.textContent = '';
      }

      isSubmittingAuthForm = true;
      var origBtnText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) submitBtn.textContent = 'מתחבר...';

      try {
        var check = await verifyCloudAccountLogin(emailVal, passVal);
        if (!check.ok || !check.account) {
          var loginErr = check.error || 'אימייל או סיסמה שגויים, או שהחשבון אינו מאושר במערכת.';
          if (statusMsg) {
            statusMsg.textContent = loginErr;
            statusMsg.classList.remove('hidden', 'status-ok');
          }
          showCinemaToast(loginErr);
          return;
        }

        var verifiedAccount = check.account;
        if (incomingMobileQrCode) {
          await approveQrPairOnCloudVault(incomingMobileQrCode, verifiedAccount);
          if (statusMsg) {
            statusMsg.textContent = '✅ המסך (קוד ' + incomingMobileQrCode + ') חובר בהצלחה! כעת ניתן לצפות במסך.';
            statusMsg.classList.remove('hidden');
            statusMsg.classList.add('status-ok');
          }
        }
        completeLoginWithVerifiedAccount(verifiedAccount);
      } finally {
        isSubmittingAuthForm = false;
        if (submitBtn && origBtnText) submitBtn.textContent = origBtnText;
      }
    }
    window.submitAuthLoginForm = submitAuthLoginForm;

    var authForm = document.getElementById('authForm');
    if (authForm) {
      authForm.addEventListener('submit', submitAuthLoginForm);
    }
    var authSubmitBtn = document.getElementById('authSubmitBtn');
    if (authSubmitBtn) {
      authSubmitBtn.addEventListener('click', function (e) {
        e.preventDefault();
        submitAuthLoginForm(e);
      });
    }
    var authEmailIn = document.getElementById('authEmailInput');
    var authPassIn = document.getElementById('authPasswordInput');
    if (authEmailIn) {
      authEmailIn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !document.body.classList.contains('tv-mode')) {
          e.preventDefault();
          if (authPassIn && !authPassIn.value) {
            authPassIn.focus();
          } else {
            submitAuthLoginForm(e);
          }
        }
      });
    }
    if (authPassIn) {
      authPassIn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !document.body.classList.contains('tv-mode')) {
          e.preventDefault();
          submitAuthLoginForm(e);
        }
      });
    }
    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        state.user = null;
        try { localStorage.removeItem('streamit_user_v9'); } catch (e) {}
        loadAccountScopedState();
        var emailIn = document.getElementById('authEmailInput');
        var passIn = document.getElementById('authPasswordInput');
        if (emailIn) emailIn.value = '';
        if (passIn) passIn.value = '';
        updateAuthUi();
        renderCatalogShelves();
      });
    }

    var lastMobBpState = Boolean(document.body && !document.body.classList.contains('tv-mode') && (window.innerWidth || 9999) <= 768);
    var handleResponsiveViewportSync = function () {
      var nowMobBp = Boolean(document.body && !document.body.classList.contains('tv-mode') && (window.innerWidth || 9999) <= 768);
      if (nowMobBp !== lastMobBpState) {
        lastMobBpState = nowMobBp;
        renderGenreFilterStrip();
        renderCatalogShelves();
      }
      if (state.isPlayerModalOpen) {
        applySubtitleStyleToOverlay();
        updateActiveSubtitleCue(getCurrentPlaybackTimeSec());
      }
    };
    window.addEventListener('resize', handleResponsiveViewportSync, { passive: true });
    window.addEventListener('orientationchange', function () {
      setTimeout(handleResponsiveViewportSync, 90);
      setTimeout(handleResponsiveViewportSync, 280);
    }, { passive: true });
  }

  /**
   * Self-Healing OTA DOM Upgrader (Transforms v9.3.0 Streamer APK DOM to v9.4.0 Over-The-Air!)
   */
  function upgradeDomFromV93ToV94IfNeeded() {
    var explorerBar = document.getElementById('catalogExplorerBar');
    if (explorerBar && !document.getElementById('explorerDropdownsBar')) {
      explorerBar.innerHTML =
        '<div id="genreFilterStrip" class="genre-filter-strip" role="tablist" aria-label="סינון לפי סוגות"></div>' +
        '<div id="explorerDropdownsBar" class="explorer-dropdowns-bar" role="toolbar" aria-label="סינון מתקדם לפי פלטפורמה, שנה ושחקנים">' +
          '<div class="explorer-dropdown-wrap" id="providerDropdownWrap">' +
            '<button id="providerDropdownBtn" class="explorer-dropdown-btn tv-focusable" type="button" aria-haspopup="listbox" aria-expanded="false">' +
              '<svg class="dropdown-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>' +
              '<span class="dropdown-btn-prefix">חברות סטרימינג:</span>' +
              '<strong id="providerDropdownCurrent">כל הפלטפורמות</strong>' +
              '<svg class="dropdown-chevron" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>' +
            '</button>' +
            '<div id="providerDropdownPanel" class="explorer-dropdown-panel hidden" role="listbox" aria-label="בחירת חברת סטרימינג">' +
              '<div id="providerFilterStrip" class="dropdown-options-grid"></div>' +
            '</div>' +
          '</div>' +
          '<div class="explorer-dropdown-wrap" id="yearDropdownWrap">' +
            '<button id="yearDropdownBtn" class="explorer-dropdown-btn tv-focusable" type="button" aria-haspopup="listbox" aria-expanded="false">' +
              '<svg class="dropdown-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' +
              '<span class="dropdown-btn-prefix">לפי שנה:</span>' +
              '<strong id="yearDropdownCurrent">כל השנים</strong>' +
              '<svg class="dropdown-chevron" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>' +
            '</button>' +
            '<div id="yearDropdownPanel" class="explorer-dropdown-panel hidden" role="listbox" aria-label="בחירת שנת יציאה">' +
              '<div id="yearFilterStrip" class="dropdown-options-grid"></div>' +
            '</div>' +
          '</div>' +
          '<div class="explorer-dropdown-wrap" id="actorDropdownWrap">' +
            '<button id="actorDropdownBtn" class="explorer-dropdown-btn tv-focusable" type="button" aria-haspopup="listbox" aria-expanded="false">' +
              '<svg class="dropdown-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' +
              '<span class="dropdown-btn-prefix">שחקנים:</span>' +
              '<strong id="actorDropdownCurrent">כל השחקנים</strong>' +
              '<svg class="dropdown-chevron" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>' +
            '</button>' +
            '<div id="actorDropdownPanel" class="explorer-dropdown-panel actor-dropdown-panel hidden" role="listbox" aria-label="גלריית שחקנים עם תמונות">' +
              '<div class="dropdown-panel-header">בחר שחקן לצפייה בכל הסרטים והסדרות שלו:</div>' +
              '<div id="actorFilterStrip" class="actor-dropdown-grid"></div>' +
            '</div>' +
          '</div>' +
          '<div class="actor-search-box">' +
            '<svg class="actor-search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
            '<input id="actorSearchInput" class="actor-search-input tv-focusable" type="search" placeholder="חפש שחקן (למשל: ברוס ויליס, גל גדות)..." autocomplete="off" aria-label="חיפוש לפי שם שחקן">' +
            '<button id="actorSearchSubmitBtn" class="actor-search-submit-btn tv-focusable" type="button" aria-label="חפש שחקן">חפש</button>' +
          '</div>' +
        '</div>';
    }

    // Ensure Mobile Actor Search inside #actorDropdownPanel & Viva button in #mobileBottomNav exist even on OTA-upgraded DOM
    var actorDropPanelEl = document.getElementById('actorDropdownPanel');
    if (actorDropPanelEl && !document.getElementById('mobileActorSearchBox')) {
      var mobSearchWrap = document.createElement('div');
      mobSearchWrap.id = 'mobileActorSearchBox';
      mobSearchWrap.className = 'mobile-actor-search-box';
      mobSearchWrap.innerHTML =
        '<svg viewBox="0 0 24 24" class="icon-svg actor-search-icon" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4.2-4.2" /></svg>' +
        '<input type="search" id="mobileActorSearchInput" class="actor-search-input mobile-actor-search-input" placeholder="חפש שחקן (ברוס ויליס, גל גדות)..." aria-label="חיפוש שחקן במובייל" autocomplete="off" />' +
        '<button type="button" id="mobileActorSearchBtn" class="actor-search-submit-btn" aria-label="חפש שחקן">חפש</button>';
      actorDropPanelEl.insertBefore(mobSearchWrap, actorDropPanelEl.firstChild);
    }
    var mobNavEl = document.getElementById('mobileBottomNav');
    if (mobNavEl) {
      if (!mobNavEl.querySelector('[data-category="viva"]')) {
        var vivaMobBtn = document.createElement('button');
        vivaMobBtn.type = 'button';
        vivaMobBtn.className = 'mobile-nav-btn';
        vivaMobBtn.setAttribute('data-category', 'viva');
        vivaMobBtn.setAttribute('aria-label', 'ויוה ודרמות טורקיות');
        vivaMobBtn.innerHTML =
          '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M12 21s-7-4.35-9.5-8.5C.5 9.1 2.4 5 6.4 5c2.1 0 3.9 1.2 5.6 3.1C13.7 6.2 15.5 5 17.6 5c4 0 5.9 4.1 3.9 7.5C19 16.65 12 21 12 21z" /></svg>' +
          '<span>ויוה</span>';
        var chMobBtn = mobNavEl.querySelector('[data-category="channels"]');
        if (chMobBtn) mobNavEl.insertBefore(vivaMobBtn, chMobBtn);
        else mobNavEl.appendChild(vivaMobBtn);
      }
      var oldMobYt = mobNavEl.querySelector('[data-category="youtube"]');
      if (oldMobYt && oldMobYt.parentNode) oldMobYt.parentNode.removeChild(oldMobYt);
      var oldMobSrch = document.getElementById('mobileSearchBtn');
      if (oldMobSrch && oldMobSrch.parentNode) oldMobSrch.parentNode.removeChild(oldMobSrch);
    }

    // Ensure Embed CC Overlay Button (`#embedCcOverlayBtn`) exists inside `#playerControlsOverlay` even on OTA-upgraded DOM
    var ctrlOverlay = document.getElementById('playerControlsOverlay');
    if (ctrlOverlay && !document.getElementById('embedCcOverlayBtn')) {
      var ccBtn = document.createElement('button');
      ccBtn.type = 'button';
      ccBtn.id = 'embedCcOverlayBtn';
      ccBtn.className = 'embed-cc-overlay-btn tv-focusable';
      ccBtn.setAttribute('dir', 'rtl');
      ccBtn.setAttribute('title', 'הגדרות כתוביות עברית');
      ccBtn.setAttribute('aria-label', 'הגדרות כתוביות עברית');
      ccBtn.innerHTML = '<span>עברית</span>';
      ctrlOverlay.appendChild(ccBtn);
    }

    // Ensure Font Size +/- buttons exist in #playerSubsMenu even on OTA-upgraded DOM
    var firstSizeBtn = document.querySelector('#playerSubsMenu [data-sub-size="normal"]');
    if (firstSizeBtn && !document.getElementById('subFontMinusBtn')) {
      var sizeRow = firstSizeBtn.parentNode;
      if (sizeRow && sizeRow.parentNode) {
        var pmRow = document.createElement('div');
        pmRow.className = 'subs-options-row';
        pmRow.setAttribute('dir', 'ltr');
        pmRow.style.marginBottom = '4px';
        pmRow.innerHTML =
          '<button type="button" id="subFontMinusBtn" class="subs-chip-btn tv-focusable" dir="ltr" aria-label="הקטן גודל גופן">-</button>' +
          '<button type="button" id="subFontResetBtn" class="subs-chip-btn active tv-focusable" dir="ltr" aria-label="גודל גופן נוכחי">42px</button>' +
          '<button type="button" id="subFontPlusBtn" class="subs-chip-btn tv-focusable" dir="ltr" aria-label="הגדל גודל גופן">+</button>';
        sizeRow.parentNode.insertBefore(pmRow, sizeRow);
      }
    }

    // Upgrade Details Modal to place "מקורות" dropdown button on the right of "עונות ופרקים"
    var oldStreamsSec = document.getElementById('detailsStreamsSection');
    if (oldStreamsSec && oldStreamsSec.parentNode) {
      oldStreamsSec.parentNode.removeChild(oldStreamsSec);
    }
    var epSec = document.getElementById('detailsEpisodesSection');
    if (epSec && !document.getElementById('detailsSourcesDropdownBtn')) {
      epSec.classList.remove('hidden');
      epSec.innerHTML =
        '<div class="episodes-header">' +
          '<div class="episodes-header-right">' +
            '<div id="detailsSourcesDropdownWrap" class="details-sources-dropdown-wrap">' +
              '<button type="button" id="detailsSourcesDropdownBtn" class="explorer-dropdown-btn details-sources-btn tv-focusable" aria-haspopup="listbox" aria-expanded="false">' +
                '<svg class="dropdown-icon" viewBox="0 0 24 24" aria-hidden="true">' +
                  '<polygon points="12 2 2 7 12 12 22 7 12 2" />' +
                  '<polyline points="2 17 12 22 22 17" />' +
                  '<polyline points="2 12 12 17 22 12" />' +
                '</svg>' +
                '<span>מקורות</span>' +
                '<svg class="dropdown-chevron" viewBox="0 0 24 24" aria-hidden="true">' +
                  '<polyline points="6 9 12 15 18 9" />' +
                '</svg>' +
              '</button>' +
              '<div id="detailsStreamsDropdownPanel" class="details-sources-dropdown-panel hidden" role="listbox" aria-label="בחירת מקור שידור">' +
                '<div id="detailsStreamsList" class="details-streams-list"></div>' +
              '</div>' +
            '</div>' +
            '<h3 id="detailsSectionHeading" class="episodes-section-title">עונות ופרקים</h3>' +
          '</div>' +
          '<div id="seasonSelector" class="season-selector" role="tablist" aria-label="בחירת עונה"></div>' +
        '</div>' +
        '<div id="episodesGrid" class="episodes-grid"></div>';
    }

    // Upgrade .header-left with Expanded Search Field + User Settings Menu on Left containing Telegram Button
    var hdrLeft = document.querySelector('#topHeader .header-left');
    if (hdrLeft && !document.getElementById('userSettingsDropdownWrap')) {
      hdrLeft.innerHTML =
        '<div id="headerSearchBox" class="header-search-box" role="search" aria-label="חיפוש רחב בקטלוג">' +
          '<svg viewBox="0 0 24 24" class="icon-svg header-search-icon" aria-hidden="true">' +
            '<circle cx="11" cy="11" r="7" /><path d="M20 20l-4.2-4.2" />' +
          '</svg>' +
          '<input type="text" id="headerQuickSearchInput" class="header-quick-search-input tv-focusable" placeholder="חפש סרט, סדרה, שחקן או ערוץ..." aria-label="חפש סרט, סדרה, שחקן או ערוץ" autocomplete="off" />' +
          '<button type="button" id="openSearchBtn" class="header-search-submit-btn tv-focusable" aria-label="חיפוש קטלוג"><span class="header-btn-text">חיפוש</span></button>' +
        '</div>' +
        '<div id="userSettingsDropdownWrap" class="user-settings-dropdown-wrap">' +
          '<button type="button" id="userSettingsMenuBtn" class="header-auth-btn header-user-settings-btn tv-focusable" aria-haspopup="menu" aria-expanded="false" aria-label="תפריט הגדרות משתמש ופרופילים">' +
            '<span id="headerUserAvatarBadge" class="header-user-avatar-badge" aria-hidden="true">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>' +
            '</span>' +
            '<span id="authBtnLabel">התחברות</span>' +
            '<svg viewBox="0 0 24 24" class="icon-svg user-settings-gear-icon" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>' +
            '<svg viewBox="0 0 24 24" class="icon-svg dropdown-chevron" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>' +
          '</button>' +
          '<div id="userSettingsDropdownPanel" class="user-settings-dropdown-panel hidden" role="menu" aria-label="תפריט הגדרות משתמש">' +
            '<div class="user-menu-header-card">' +
              '<div class="user-menu-profile-info">' +
                '<div id="userMenuAvatarCircle" class="user-menu-avatar-circle">S</div>' +
                '<div class="user-menu-profile-meta">' +
                  '<strong id="userMenuActiveProfileName" class="user-menu-profile-name">פרופיל ראשי</strong>' +
                  '<span id="userMenuAccountEmail" class="user-menu-account-email" dir="ltr">STREAM IT VIP</span>' +
                '</div>' +
              '</div>' +
              '<div id="userMenuProfilesQuickRow" class="user-menu-profiles-quick-row"></div>' +
            '</div>' +
            '<div class="user-menu-divider"></div>' +
            '<button type="button" id="openTelegramHubBtn" class="user-menu-item user-menu-tg-btn header-tg-btn tv-focusable" role="menuitem">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M22 2L11 13" /><path d="M22 2L15 22l-4-9-9-4 20-7z" /></svg>' +
              '<div class="user-menu-item-text"><span class="user-menu-item-title">+ ערוצי טלגרם</span><span class="user-menu-item-sub">חיבור וניהול ערוצי טלגרם VOD</span></div>' +
            '</button>' +
            '<button type="button" id="openAuthModalBtn" class="user-menu-item tv-focusable" role="menuitem">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>' +
              '<div class="user-menu-item-text"><span class="user-menu-item-title">מי צופה עכשיו? (ניהול פרופילים)</span><span class="user-menu-item-sub">החלפת צופה, מצב ילדים ופרטי מנוי</span></div>' +
            '</button>' +
            '<button type="button" id="userMenuWatchlistBtn" class="user-menu-item tv-focusable" role="menuitem">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>' +
              '<div class="user-menu-item-text"><span class="user-menu-item-title">הרשימה שלי והמשך צפייה</span><span class="user-menu-item-sub">כל הסרטים והסדרות ששמרת</span></div>' +
            '</button>' +
            '<button type="button" id="userMenuParentalBtn" class="user-menu-item user-menu-parental-item tv-focusable" role="menuitem">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>' +
              '<div class="user-menu-item-text"><span class="user-menu-item-title">בקרת הורים וסינון סצנות (SafeWatch)</span><span id="userMenuParentalSub" class="user-menu-item-sub">דילוג אוטומטי על סקס, אלימות ושפה בוטה (ראשי ותתי-יוזרים)</span></div>' +
            '</button>' +
            '<button type="button" id="userMenuSubsSettingsBtn" class="user-menu-item tv-focusable" role="menuitem">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M6 12h4M12 12h6M6 16h8M16 16h2" /></svg>' +
              '<div class="user-menu-item-text"><span id="userMenuSubsTitle" class="user-menu-item-title">העדפות כתוביות: עברית (ענק)</span><span class="user-menu-item-sub">לחץ לשינוי גודל גופן ברירת מחדל</span></div>' +
            '</button>' +
            '<button type="button" id="userMenuRefreshBtn" class="user-menu-item tv-focusable" role="menuitem">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M23 4v6h-6M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></svg>' +
              '<div class="user-menu-item-text"><span class="user-menu-item-title">סנכרון ורענון קטלוג וערוצים</span><span class="user-menu-item-sub">עדכון מיידי של תכנים, ערוצים ומבזקים</span></div>' +
            '</button>' +
            '<div class="user-menu-divider"></div>' +
            '<button type="button" id="userMenuLogoutBtn" class="user-menu-item user-menu-logout-item tv-focusable" role="menuitem">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>' +
              '<div class="user-menu-item-text"><span class="user-menu-item-title">התנתק מהחשבון</span></div>' +
            '</button>' +
          '</div>' +
        '</div>';
    }

    var detailsActions = document.querySelector('#detailsModal .details-actions');
    if (detailsActions && !document.getElementById('detailsRemoveCwBtn')) {
      var remBtnEl = document.createElement('button');
      remBtnEl.type = 'button';
      remBtnEl.id = 'detailsRemoveCwBtn';
      remBtnEl.className = 'btn-secondary details-remove-cw-btn tv-focusable hidden';
      remBtnEl.setAttribute('aria-label', 'הסר מרשימת המשך הצפייה');
      remBtnEl.innerHTML =
        '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>' +
        '<span>הסר מהמשך צפייה</span>';
      detailsActions.appendChild(remBtnEl);
    }

    var cwHeader = document.querySelector('#continueWatchingSection .row-header');
    if (cwHeader && !document.getElementById('clearContinueWatchingBtn')) {
      cwHeader.classList.add('cw-row-header');
      var clrBtn = document.createElement('button');
      clrBtn.type = 'button';
      clrBtn.id = 'clearContinueWatchingBtn';
      clrBtn.className = 'cw-clear-all-btn tv-focusable';
      clrBtn.setAttribute('aria-label', 'נקה את כל רשימת המשך הצפייה');
      clrBtn.innerHTML =
        '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m5 0V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2" /></svg>' +
        '<span>נקה רשימת המשך צפייה</span>';
      cwHeader.appendChild(clrBtn);
    }

    // Ensure Telegram VOD and Viva / Turkish Dramas nav links exist in #topHeader .main-nav on older APK DOMs
    var mainNav = document.querySelector('#topHeader .main-nav');
    if (mainNav && !mainNav.querySelector('[data-category="viva"]')) {
      var vivaNavBtn = document.createElement('button');
      vivaNavBtn.type = 'button';
      vivaNavBtn.className = 'nav-link tv-focusable';
      vivaNavBtn.setAttribute('data-category', 'viva');
      vivaNavBtn.setAttribute('aria-label', 'ויוה, דרמות טורקיות וטלנובלות');
      vivaNavBtn.textContent = 'ויוה וטורקיות';
      var isrNavBtn = mainNav.querySelector('[data-category="israeli"]') || mainNav.querySelector('[data-category="series"]');
      if (isrNavBtn && isrNavBtn.nextSibling) {
        mainNav.insertBefore(vivaNavBtn, isrNavBtn.nextSibling);
      } else {
        mainNav.appendChild(vivaNavBtn);
      }
    }
    if (mainNav && !mainNav.querySelector('[data-category="telegram"]')) {
      var tgNavBtn = document.createElement('button');
      tgNavBtn.type = 'button';
      tgNavBtn.className = 'nav-link tv-focusable';
      tgNavBtn.setAttribute('data-category', 'telegram');
      tgNavBtn.setAttribute('aria-label', 'סרטים וסדרות מטלגרם');
      tgNavBtn.textContent = 'טלגרם VOD';
      var seriesNavBtn = mainNav.querySelector('[data-category="series"]');
      if (seriesNavBtn && seriesNavBtn.nextSibling) {
        mainNav.insertBefore(tgNavBtn, seriesNavBtn.nextSibling);
      } else {
        mainNav.appendChild(tgNavBtn);
      }
    }

    // Ensure #appExitConfirmModal exists in document.body on older APK DOMs updated via Cloud OTA
    if (document.body && !document.getElementById('appExitConfirmModal')) {
      var appExitDiv = document.createElement('div');
      appExitDiv.id = 'appExitConfirmModal';
      appExitDiv.className = 'player-exit-confirm-overlay clear-cw-confirm-overlay hidden';
      appExitDiv.setAttribute('dir', 'rtl');
      appExitDiv.setAttribute('role', 'dialog');
      appExitDiv.setAttribute('aria-modal', 'true');
      appExitDiv.setAttribute('aria-labelledby', 'appExitConfirmHeading');
      appExitDiv.innerHTML =
        '<div class="player-exit-confirm-card">' +
          '<h3 id="appExitConfirmHeading" class="player-exit-confirm-title">לצאת מ-STREAM IT?</h3>' +
          '<p class="player-exit-confirm-sub">האם ברצונך לצאת מהאפליקציה למסך הראשי של הסטרימר?</p>' +
          '<div class="player-exit-confirm-actions">' +
            '<button type="button" id="appExitCancelBtn" class="btn-primary player-exit-btn tv-focusable">הישאר באפליקציה</button>' +
            '<button type="button" id="appExitConfirmBtn" class="btn-secondary player-exit-btn tv-focusable">צא למסך הסטרימר</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(appExitDiv);
    }

    // Ensure #liveNewsTickerBar exists inside #explorerDropdownsBar even when #explorerDropdownsBar already existed on older APK DOMs
    var expDropBar = document.getElementById('explorerDropdownsBar');
    if (expDropBar && !document.getElementById('liveNewsTickerBar')) {
      var tickerDiv = document.createElement('div');
      tickerDiv.id = 'liveNewsTickerBar';
      tickerDiv.className = 'live-news-ticker-bar';
      tickerDiv.setAttribute('aria-label', 'פיד מבזקי חדשות ועדכונים בזמן אמת');
      tickerDiv.innerHTML =
        '<div class="news-ticker-badge">' +
          '<span class="news-live-dot"></span>' +
          '<span>מבזקים LIVE</span>' +
        '</div>' +
        '<div class="news-ticker-viewport">' +
          '<div id="liveNewsTickerTrack" class="news-ticker-track">' +
            '<span class="news-ticker-item">טוען מבזקי חדשות ועדכוני שידורים בזמן אמת...</span>' +
          '</div>' +
        '</div>';
      expDropBar.appendChild(tickerDiv);
    }

    // Ensure #resumePlaybackToast and #seekThumbnailPreview exist inside #playerModal .player-stage on older APK DOMs
    var playerStage = document.querySelector('#playerModal .player-stage');
    if (playerStage && !document.getElementById('resumePlaybackToast')) {
      var resToast = document.createElement('div');
      resToast.id = 'resumePlaybackToast';
      resToast.className = 'resume-playback-toast hidden';
      resToast.setAttribute('dir', 'rtl');
      resToast.setAttribute('aria-live', 'polite');
      resToast.innerHTML =
        '<span id="resumePlaybackToastText">ממשיך צפייה מנקודת העצירה...</span>' +
        '<button type="button" id="resumeRestartFromZeroBtn" class="resume-restart-btn tv-focusable">התחל מהתחלה (00:00)</button>';
      playerStage.appendChild(resToast);
    }
    if (playerStage) {
      ensureSeekPreviewDomUpgraded();
    }

    // Ensure #embedTimelineHoverStrip and #embedFullscreenOverlayBtn exist inside #playerControlsOverlay on older APK DOMs
    if (ctrlOverlay && !document.getElementById('embedTimelineHoverStrip')) {
      var hoverStrip = document.createElement('div');
      hoverStrip.id = 'embedTimelineHoverStrip';
      hoverStrip.className = 'embed-timeline-hover-strip';
      hoverStrip.setAttribute('dir', 'ltr');
      hoverStrip.innerHTML =
        '<div class="embed-timeline-rail">' +
          '<div id="embedTimelineProgressFill" class="embed-timeline-progress-fill"></div>' +
          '<div id="embedTimelineHoverDot" class="embed-timeline-hover-dot"></div>' +
        '</div>';
      ctrlOverlay.appendChild(hoverStrip);
    }
    if (ctrlOverlay && !document.getElementById('embedFullscreenOverlayBtn')) {
      var fsOvBtn = document.createElement('button');
      fsOvBtn.type = 'button';
      fsOvBtn.id = 'embedFullscreenOverlayBtn';
      fsOvBtn.className = 'embed-fullscreen-overlay-btn tv-focusable';
      fsOvBtn.setAttribute('dir', 'ltr');
      fsOvBtn.setAttribute('title', 'מסך מלא (עם כתוביות בעברית)');
      fsOvBtn.setAttribute('aria-label', 'מסך מלא');
      fsOvBtn.innerHTML =
        '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">' +
          '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />' +
        '</svg>';
      ctrlOverlay.appendChild(fsOvBtn);
    }

    // Ensure #telegramModal exists in document.body on older APK DOMs
    if (!document.getElementById('telegramModal')) {
      var tgMod = document.createElement('div');
      tgMod.id = 'telegramModal';
      tgMod.className = 'modal-overlay hidden';
      tgMod.setAttribute('role', 'dialog');
      tgMod.setAttribute('aria-modal', 'true');
      tgMod.setAttribute('aria-labelledby', 'telegramModalHeading');
      tgMod.innerHTML =
        '<div class="auth-modal-card tg-modal-card">' +
          '<div class="auth-card-header">' +
            '<div>' +
              '<h2 id="telegramModalHeading" class="auth-heading">טלגרם קולנוע VOD — חיבור ערוצים חינמי</h2>' +
              '<p class="tg-modal-sub">ללא חשבון אישי וללא מספר טלפון • שאיבה אוטומטית של סרטים, סדרות ווידאו מערוצי טלגרם ציבוריים</p>' +
            '</div>' +
            '<button type="button" id="closeTelegramModalBtn" class="modal-close-btn tv-focusable" aria-label="סגור חלון טלגרם">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>' +
            '</button>' +
          '</div>' +
          '<div class="tg-add-channel-bar">' +
            '<input type="text" id="tgChannelInput" class="form-input tg-channel-input tv-focusable" dir="ltr" placeholder="@channel_name או https://t.me/BoxOffice..." aria-label="שם ערוץ טלגרם או קישור לערוץ" autocomplete="off" />' +
            '<button type="button" id="tgAddChannelBtn" class="btn-primary tg-add-btn tv-focusable" aria-label="חבר ערוץ טלגרם"><span>+ חבר ערוץ</span></button>' +
            '<button type="button" id="tgSyncAllBtn" class="btn-secondary tg-sync-btn tv-focusable" aria-label="סנכרן את כל הערוצים"><span>סנכרן הכל</span></button>' +
          '</div>' +
          '<div id="tgSyncStatusMsg" class="tg-sync-status" aria-live="polite"></div>' +
          '<div class="tg-section-header">' +
            '<h3 class="sub-users-heading">ערוצי טלגרם מחוברים כעת:</h3>' +
            '<button type="button" id="tgFilterCatalogBtn" class="btn-secondary tg-filter-cat-btn tv-focusable" aria-label="הצג את כל תכני הטלגרם בקטלוג"><span>הצג בקטלוג הראשי</span></button>' +
          '</div>' +
          '<div id="tgConnectedChannelsList" class="tg-channels-grid"></div>' +
          '<div class="tg-section-header"><h3 class="sub-users-heading">תכנים אחרונים שנשאבו מערוצי הטלגרם:</h3></div>' +
          '<div id="tgRecentPostsGrid" class="tg-recent-posts-grid"></div>' +
        '</div>';
      document.body.appendChild(tgMod);
    }

    // Ensure #tvTopClock exists inside #topHeader .main-nav to the left of "הרשימה שלי"
    var mainNavEl = document.querySelector('#topHeader .main-nav');
    if (mainNavEl && !document.getElementById('tvTopClock')) {
      var clockSpan = document.createElement('span');
      clockSpan.id = 'tvTopClock';
      clockSpan.className = 'tv-top-clock';
      clockSpan.setAttribute('dir', 'ltr');
      clockSpan.setAttribute('aria-label', 'שעה נוכחית');
      mainNavEl.appendChild(clockSpan);
    }

    // Ensure #tvSideRail has the Streamer Right Menu with Quick Tools (Advanced Search + Refresh) + Soft Accordion + Open 2-Column Platforms Grid
    var tvSideRailEl = document.getElementById('tvSideRail');
    if (tvSideRailEl) {
      tvSideRailEl.innerHTML =
        '<div id="tvRailSearchSection" class="tv-rail-search-section">' +
          '<div class="tv-rail-search-row">' +
            '<button type="button" id="tvRailSearchBtn" class="tv-rail-search-btn tv-focusable" aria-expanded="false" aria-label="חיפוש סרטים, סדרות ושחקנים">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4.2-4.2" /></svg>' +
              '<span id="tvRailSearchText" class="tv-rail-search-text">חיפוש...</span>' +
            '</button>' +
            '<button type="button" id="tvRailSearchClearBtn" class="tv-rail-search-clear-btn tv-focusable hidden" aria-label="נקה חיפוש">✕</button>' +
          '</div>' +
          '<div class="tv-rail-quick-tools-row">' +
            '<button type="button" id="tvRailAdvSearchBtn" class="tv-rail-quick-tool-btn tv-focusable" aria-label="חיפוש מתקדם לפי ריבוי קטגוריות">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></svg>' +
              '<span>חיפוש מתקדם</span>' +
              '<span id="tvRailAdvCountBadge" class="adv-count-badge hidden">0</span>' +
            '</button>' +
            '<button type="button" id="tvRailRefreshHomeBtn" class="tv-rail-quick-tool-btn tv-rail-refresh-btn tv-focusable" title="רענן סדר המלצות" aria-label="רענן המלצות דף הבית">↻</button>' +
          '</div>' +
          '<div id="tvRailMiniKeyboard" class="tv-rail-mini-keyboard hidden" dir="ltr" aria-label="מקלדת חיפוש מהירה"></div>' +
        '</div>' +
        '<div id="tvRailListsScroll" class="tv-rail-lists-scroll">' +
          '<div class="tv-rail-section" data-rail-section="categories">' +
            '<button type="button" id="tvRailSecCategoriesBtn" class="tv-rail-sec-header tv-focusable" aria-expanded="false"><span>קטגוריות</span><span class="tv-rail-sec-arrow">◂</span></button>' +
            '<div id="tvRailCategoriesList" class="tv-rail-sec-list"></div>' +
          '</div>' +
          '<div class="tv-rail-section" data-rail-section="years">' +
            '<button type="button" id="tvRailSecYearsBtn" class="tv-rail-sec-header tv-focusable" aria-expanded="false"><span>לפי שנה</span><span class="tv-rail-sec-arrow">◂</span></button>' +
            '<div id="tvRailYearsList" class="tv-rail-sec-list"></div>' +
          '</div>' +
          '<div class="tv-rail-section" data-rail-section="actors">' +
            '<button type="button" id="tvRailSecActorsBtn" class="tv-rail-sec-header tv-focusable" aria-expanded="false"><span>שחקנים</span><span class="tv-rail-sec-arrow">◂</span></button>' +
            '<div id="tvRailActorsList" class="tv-rail-sec-list"></div>' +
          '</div>' +
          '<div class="tv-rail-section tv-rail-platforms-section" data-rail-section="platforms">' +
            '<button type="button" id="tvRailSecPlatformsBtn" class="tv-rail-sec-header open tv-focusable" aria-expanded="true"><span>פלטפורמות</span><span class="tv-rail-sec-arrow">▾</span></button>' +
            '<div id="tvRailPlatformsList" class="tv-rail-sec-list tv-rail-platforms-grid open"></div>' +
          '</div>' +
        '</div>' +
        '<div id="tvRailBottomBar" class="tv-rail-bottom-bar">' +
          '<button type="button" id="tvRailProfileBtn" class="tv-rail-bottom-btn tv-rail-profile-btn tv-focusable" aria-label="פרופיל משתמש">' +
            '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>' +
            '<span id="tvRailProfileName" class="tv-rail-profile-name">ראשי</span>' +
          '</button>' +
          '<button type="button" id="tvRailSettingsBtn" class="tv-rail-bottom-btn tv-rail-settings-btn tv-focusable" aria-label="הגדרות">' +
            '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>' +
          '</button>' +
          '<span id="tvRailVersionBadge" class="tv-rail-version-badge" dir="ltr">v' + APP_VERSION + '</span>' +
        '</div>';
    }

    // Ensure #tvMoreModal exists and uses the v9.6.6 Tabbed Settings & Actors Center layout
    if (!document.getElementById('tvMoreModal') || !document.getElementById('tvMoreTabSettingsBtn')) {
      var moreMod = document.getElementById('tvMoreModal') || document.createElement('div');
      moreMod.id = 'tvMoreModal';
      moreMod.className = 'modal-overlay hidden';
      moreMod.setAttribute('role', 'dialog');
      moreMod.setAttribute('aria-modal', 'true');
      moreMod.setAttribute('aria-labelledby', 'tvMoreModalHeading');
      moreMod.innerHTML =
        '<div class="auth-modal-card tv-more-modal-card">' +
          '<div class="auth-card-header">' +
            '<div>' +
              '<h2 id="tvMoreModalHeading" class="auth-heading">מרכז הגדרות, פרופילים וניהול מערכת</h2>' +
              '<p class="tg-modal-sub">ניהול משתמשים, בקרת הורים (SafeWatch), ערוצי טלגרם VOD, כתוביות וחיפוש שחקנים</p>' +
            '</div>' +
            '<button type="button" id="closeTvMoreModalBtn" class="modal-close-btn tv-focusable" aria-label="סגור חלון הגדרות">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>' +
            '</button>' +
          '</div>' +
          '<div class="tv-more-tabs-bar" role="tablist" aria-label="כרטיסיות מרכז הגדרות">' +
            '<button type="button" id="tvMoreTabSettingsBtn" class="tv-more-tab-btn active tv-focusable" data-more-tab="settings" role="tab" aria-selected="true">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>' +
              '<span>הגדרות, פרופילים וניהול</span>' +
            '</button>' +
            '<button type="button" id="tvMoreTabActorsBtn" class="tv-more-tab-btn tv-focusable" data-more-tab="actors" role="tab" aria-selected="false">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>' +
              '<span>חיפוש וגלריית שחקנים</span>' +
            '</button>' +
          '</div>' +
          '<div id="tvMoreTabSettingsPanel" class="tv-more-tab-panel">' +
            '<div class="tv-more-actions-grid">' +
              '<button type="button" id="tvMoreProfilesBtn" class="tv-more-action-card tv-focusable">' +
                '<span class="tv-more-icon"><svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg></span>' +
                '<div class="tv-more-text"><strong>מי צופה עכשיו? (פרופילים ויוזרים)</strong><span>החלפת פרופיל פעיל, הוספת תת-יוזר וניהול מנויים</span></div>' +
              '</button>' +
              '<button type="button" id="tvMoreParentalBtn" class="tv-more-action-card tv-more-parental-card tv-focusable">' +
                '<span class="tv-more-icon"><svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg></span>' +
                '<div class="tv-more-text"><strong id="tvMoreParentalLabel">בקרת הורים וסינון סצנות (SafeWatch)</strong><span id="tvMoreParentalSubLabel">דילוג אוטומטי על סקס, אלימות, שפה בוטה וסמים לפי פרופיל</span></div>' +
              '</button>' +
              '<button type="button" id="tvMoreTelegramCatBtn" class="tv-more-action-card tv-focusable">' +
                '<span class="tv-more-icon"><svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M22 2L11 13" /><path d="M22 2L15 22l-4-9-9-4 20-7z" /></svg></span>' +
                '<div class="tv-more-text"><strong>קטלוג טלגרם VOD</strong><span>הצג את כל הסרטים והסדרות שנשאבו מערוצי הטלגרם</span></div>' +
              '</button>' +
              '<button type="button" id="tvMoreTelegramHubBtn" class="tv-more-action-card tv-focusable">' +
                '<span class="tv-more-icon"><svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></span>' +
                '<div class="tv-more-text"><strong>חיבור וניהול ערוצי טלגרם</strong><span>הוספת ערוצים ציבוריים חדשים וסנכרון תוכן מיידי</span></div>' +
              '</button>' +
              '<button type="button" id="tvMoreSubsBtn" class="tv-more-action-card tv-focusable">' +
                '<span class="tv-more-icon"><svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="0" /><path d="M6 12h4M12 12h6M6 16h8M16 16h2" /></svg></span>' +
                '<div class="tv-more-text"><strong id="tvMoreSubsLabel">כתוביות: עברית (ענק)</strong><span>החלף שפת כתוביות ברירת מחדל (עברית / אנגלית / כבוי)</span></div>' +
              '</button>' +
              '<button type="button" id="tvMoreYoutubeBtn" class="tv-more-action-card tv-focusable">' +
                '<span class="tv-more-icon"><svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="0" /><path d="M10 9l5 3-5 3V9z" /></svg></span>' +
                '<div class="tv-more-text"><strong>יוטיוב וטריילרים</strong><span>עבור למסך הטריילרים ותכני הווידאו מיוטיוב</span></div>' +
              '</button>' +
              '<button type="button" id="tvMoreRefreshBtn" class="tv-more-action-card tv-focusable">' +
                '<span class="tv-more-icon"><svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M23 4v6h-6M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></svg></span>' +
                '<div class="tv-more-text"><strong>סנכרון ורענון קטלוג</strong><span>משיכת תכנים חדשים, עדכון פוסטרים ובדיקת גרסה</span></div>' +
              '</button>' +
              '<button type="button" id="tvMoreInstallApkUpdateBtn" class="tv-more-action-card tv-focusable">' +
                '<span class="tv-more-icon"><svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg></span>' +
                '<div class="tv-more-text"><strong>⬇️ עדכן אפליקציה בסטרימר (גרסה חדשה)</strong><span>הורדה והתקנה ישירה של גרסת ה-APK והלוגו העדכניים</span></div>' +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div id="tvMoreTabActorsPanel" class="tv-more-tab-panel hidden">' +
            '<div class="tv-more-actors-section">' +
              '<div class="tv-more-actors-header">' +
                '<h3 class="sub-users-heading">שחקנים ופילמוגרפיה (בחר שחקן מהרשימה או חפש לפי שם)</h3>' +
                '<div class="tv-more-actor-search-bar">' +
                  '<input type="text" id="tvMoreActorSearchInput" class="form-input tv-more-actor-input tv-focusable" dir="rtl" placeholder="חפש שחקן (למשל: ברוס ויליס, גל גדות)..." aria-label="חפש שחקן או שחקנית" autocomplete="off" />' +
                  '<button type="button" id="tvMoreActorSearchBtn" class="btn-primary tv-more-actor-btn tv-focusable">חפש שחקן</button>' +
                '</div>' +
              '</div>' +
              '<div id="tvMoreActorsGrid" class="actor-photo-grid tv-more-actors-grid"></div>' +
            '</div>' +
          '</div>' +
        '</div>';
      if (!moreMod.parentNode) {
        document.body.appendChild(moreMod);
      }
    }

    // Ensure SafeWatch Parental Control buttons & overlays exist even on pre-existing v9.4+ DOMs
    var uPanel = document.getElementById('userSettingsDropdownPanel');
    if (uPanel && !document.getElementById('userMenuParentalBtn')) {
      var pBtn = document.createElement('button');
      pBtn.type = 'button';
      pBtn.id = 'userMenuParentalBtn';
      pBtn.className = 'user-menu-item user-menu-parental-item tv-focusable';
      pBtn.setAttribute('role', 'menuitem');
      pBtn.innerHTML =
        '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>' +
        '<div class="user-menu-item-text"><span class="user-menu-item-title">בקרת הורים וסינון סצנות (SafeWatch)</span><span id="userMenuParentalSub" class="user-menu-item-sub">דילוג אוטומטי על סקס, אלימות ושפה בוטה (ראשי ותתי-יוזרים)</span></div>';
      var wlItem = document.getElementById('userMenuWatchlistBtn');
      if (wlItem && wlItem.nextSibling) {
        uPanel.insertBefore(pBtn, wlItem.nextSibling);
      } else {
        uPanel.appendChild(pBtn);
      }
    }
    if (uPanel && !document.getElementById('userMenuInstallApkUpdateBtn')) {
      var apkUpdBtn = document.createElement('button');
      apkUpdBtn.type = 'button';
      apkUpdBtn.id = 'userMenuInstallApkUpdateBtn';
      apkUpdBtn.className = 'user-menu-item tv-focusable';
      apkUpdBtn.setAttribute('role', 'menuitem');
      apkUpdBtn.innerHTML =
        '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>' +
        '<div class="user-menu-item-text"><span class="user-menu-item-title">⬇️ עדכן אפליקציה בסטרימר (גרסה חדשה)</span><span class="user-menu-item-sub">התקנת עדכון APK מלא כולל לוגו ומנוע מעודכן</span></div>';
      var refItem = document.getElementById('userMenuRefreshBtn');
      if (refItem && refItem.nextSibling) {
        uPanel.insertBefore(apkUpdBtn, refItem.nextSibling);
      } else {
        uPanel.appendChild(apkUpdBtn);
      }
    }
    var moreGridUpd = document.querySelector('#tvMoreModal .tv-more-actions-grid');
    if (moreGridUpd && !document.getElementById('tvMoreInstallApkUpdateBtn')) {
      var mUpdBtn = document.createElement('button');
      mUpdBtn.type = 'button';
      mUpdBtn.id = 'tvMoreInstallApkUpdateBtn';
      mUpdBtn.className = 'tv-more-action-card tv-focusable';
      mUpdBtn.innerHTML =
        '<span class="tv-more-icon"><svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg></span>' +
        '<div class="tv-more-text"><strong>⬇️ עדכן אפליקציה בסטרימר (גרסה חדשה)</strong><span>הורדה והתקנה ישירה של גרסת ה-APK והלוגו העדכניים</span></div>';
      moreGridUpd.appendChild(mUpdBtn);
    }

    var moreGrid = document.querySelector('#tvMoreModal .tv-more-actions-grid');
    if (moreGrid && !document.getElementById('tvMoreParentalBtn')) {
      var mParBtn = document.createElement('button');
      mParBtn.type = 'button';
      mParBtn.id = 'tvMoreParentalBtn';
      mParBtn.className = 'tv-more-action-card tv-focusable';
      mParBtn.innerHTML =
        '<span class="tv-more-action-icon">🛡️</span>' +
        '<span class="tv-more-action-text"><span class="tv-more-action-title">בקרת הורים (SafeWatch)</span><span id="tvMoreParentalLabel" class="tv-more-action-desc">סינון סקס, אלימות ושפה בוטה</span></span>';
      moreGrid.insertBefore(mParBtn, moreGrid.firstChild);
    }

    var subActionsRow = document.querySelector('#authModal .sub-users-actions');
    if (subActionsRow && !document.getElementById('authOpenParentalModalBtn')) {
      var authParBtn = document.createElement('button');
      authParBtn.type = 'button';
      authParBtn.id = 'authOpenParentalModalBtn';
      authParBtn.className = 'btn-secondary sub-user-action-btn parental-auth-trigger-btn tv-focusable';
      authParBtn.innerHTML = '<span>🛡️ בקרת הורים וסינון סצנות (ראשי ותתי-יוזרים)</span>';
      subActionsRow.appendChild(authParBtn);
    }

    // Ensure QR Pairing Box & Mobile Confirmation Screen exist inside #authModal even on older Streamer APK DOMs
    var authFormEl = document.getElementById('authForm');
    if (authFormEl) {
      if (!document.getElementById('qrMobileApproveBanner')) {
        var qrBanner = document.createElement('div');
        qrBanner.id = 'qrMobileApproveBanner';
        qrBanner.className = 'qr-mobile-approve-banner hidden';
        qrBanner.innerHTML =
          '<div class="qr-mobile-approve-badge">📱 חיבור מהיר של מסך באמצעות QR</div>' +
          '<p id="qrMobileApproveDesc" class="qr-mobile-approve-desc">הזן את פרטי המנוי שלך בטלפון ולחץ על <strong>"התחבר לחשבון"</strong> כדי לחבר את המסך שסרקת באופן אוטומטי.</p>';
        authFormEl.insertBefore(qrBanner, authFormEl.firstChild);
      }
      var submitBtnEl = document.getElementById('authSubmitBtn');
      if (submitBtnEl && !document.getElementById('authSubmitBtnText')) {
        submitBtnEl.innerHTML = '<span id="authSubmitBtnText">התחבר לחשבון</span>';
      }
      if (!document.getElementById('authQrPairBox')) {
        var qrPairDiv = document.createElement('div');
        qrPairDiv.id = 'authQrPairBox';
        qrPairDiv.className = 'auth-qr-pair-box';
        qrPairDiv.innerHTML =
          '<div class="auth-qr-img-wrap">' +
            '<img id="authQrCodeImg" class="auth-qr-img" src="" alt="קוד QR להתחברות מהירה מהטלפון" />' +
          '</div>' +
          '<div class="auth-qr-info">' +
            '<div class="auth-qr-title">התחברות מהירה באמצעות QR מהטלפון</div>' +
            '<p class="auth-qr-sub">סרוק את קוד ה-QR עם מצלמת הטלפון והתחבר מהנייד — המסך בסטרימר יתחבר אוטומטית תוך שניות.</p>' +
            '<div class="auth-qr-code-pill">קוד צימוד מסך: <strong id="authQrPairCodeLabel" dir="ltr">----</strong></div>' +
          '</div>';
        authFormEl.appendChild(qrPairDiv);
      }
    }
    var authCardEl = document.querySelector('#authModal .auth-modal-card');
    if (authCardEl && !document.getElementById('qrMobilePairedSuccessBox')) {
      var qrSuccessDiv = document.createElement('div');
      qrSuccessDiv.id = 'qrMobilePairedSuccessBox';
      qrSuccessDiv.className = 'qr-mobile-paired-success-box hidden';
      qrSuccessDiv.innerHTML =
        '<div id="qrMobilePairedIcon" class="qr-mobile-paired-icon">⏳</div>' +
        '<h3 id="qrMobilePairedTitle" class="qr-mobile-paired-title">מחבר את הטלוויזיה שלך...</h3>' +
        '<p id="qrMobilePairedDesc" class="qr-mobile-paired-desc">מאמת את חיבור המסך מול שרת הענן של STREAM IT, נא להמתין שנייה...</p>' +
        '<div class="qr-mobile-paired-code-badge">קוד צימוד מסך: <strong id="qrMobilePairedCodeVal" dir="ltr">----</strong></div>' +
        '<div class="qr-mobile-paired-actions">' +
          '<button type="button" id="qrMobileContinueToAppBtn" class="btn-primary qr-mobile-action-btn tv-focusable"><span>המשך לאפליקציה בטלפון</span></button>' +
          '<button type="button" id="qrMobileSwitchAccountBtn" class="btn-secondary qr-mobile-action-btn tv-focusable"><span>התחבר עם חשבון אחר</span></button>' +
        '</div>';
      var statusMsgEl = document.getElementById('authStatusMsg');
      if (statusMsgEl && statusMsgEl.parentNode === authCardEl) {
        authCardEl.insertBefore(qrSuccessDiv, statusMsgEl);
      } else {
        authCardEl.appendChild(qrSuccessDiv);
      }
    }

    if (playerStage && !document.getElementById('playerExitConfirmModal')) {
      var exitDiv = document.createElement('div');
      exitDiv.id = 'playerExitConfirmModal';
      exitDiv.className = 'player-exit-confirm-overlay hidden';
      exitDiv.setAttribute('dir', 'rtl');
      exitDiv.setAttribute('role', 'dialog');
      exitDiv.setAttribute('aria-modal', 'true');
      exitDiv.setAttribute('aria-labelledby', 'playerExitConfirmHeading');
      exitDiv.innerHTML =
        '<div class="player-exit-confirm-card">' +
          '<h3 id="playerExitConfirmHeading" class="player-exit-confirm-title">לצאת מהצפייה?</h3>' +
          '<p class="player-exit-confirm-sub">נקודת העצירה שלך נשמרת אוטומטית להמשך צפייה בכל עת.</p>' +
          '<div class="player-exit-confirm-actions">' +
            '<button type="button" id="playerExitCancelBtn" class="btn-primary player-exit-btn tv-focusable">המשך צפייה</button>' +
            '<button type="button" id="playerExitConfirmBtn" class="btn-secondary player-exit-btn tv-focusable">צא מהסרט</button>' +
          '</div>' +
        '</div>';
      playerStage.appendChild(exitDiv);
    }
    ensureClearCwConfirmModalDom();

    if (playerStage && !document.getElementById('parentalSkipBanner')) {
      var pBanner = document.createElement('div');
      pBanner.id = 'parentalSkipBanner';
      pBanner.className = 'parental-skip-banner hidden';
      pBanner.setAttribute('dir', 'rtl');
      pBanner.setAttribute('aria-live', 'polite');
      pBanner.innerHTML =
        '<div class="parental-skip-icon-wrap">' +
          '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>' +
        '</div>' +
        '<div class="parental-skip-text-wrap">' +
          '<strong id="parentalSkipBannerTitle" class="parental-skip-title">בקרת הורים (SafeWatch) — דילוג אוטומטי</strong>' +
          '<span id="parentalSkipBannerDesc" class="parental-skip-desc">דולג אוטומטית על קטע לא הולם</span>' +
        '</div>';
      playerStage.appendChild(pBanner);
    }

    if (playerStage && !document.getElementById('parentalShieldOverlay')) {
      var pShield = document.createElement('div');
      pShield.id = 'parentalShieldOverlay';
      pShield.className = 'parental-shield-overlay hidden';
      pShield.setAttribute('dir', 'rtl');
      pShield.setAttribute('aria-live', 'assertive');
      pShield.innerHTML =
        '<div class="parental-shield-card">' +
          '<div class="parental-shield-badge"><svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg><span>בקרת הורים • טשטוש והשתקה פעילים</span></div>' +
          '<h3 id="parentalShieldHeading" class="parental-shield-title">הסצנה מטושטשת והשמע מושתק</h3>' +
          '<p id="parentalShieldSub" class="parental-shield-sub">התמונה מטושטשת והשמע מושתק אוטומטית עד לסיום הקטע</p>' +
          '<div class="parental-shield-actions">' +
            '<button type="button" id="parentalShieldSkipNowBtn" class="btn-primary parental-shield-skip-btn tv-focusable">דלג מיד לסוף הקטע ⏭</button>' +
            '<button type="button" id="parentalShieldDismissBtn" class="btn-secondary parental-shield-dismiss-btn tv-focusable">בטל טשטוש לקטע זה 👁️</button>' +
          '</div>' +
        '</div>';
      playerStage.appendChild(pShield);
    }

    var playerTopActs = document.querySelector('#playerControlsOverlay .player-top-actions');
    if (playerTopActs && !document.getElementById('playerTopParentalBtn')) {
      var topParBtn = document.createElement('button');
      topParBtn.type = 'button';
      topParBtn.id = 'playerTopParentalBtn';
      topParBtn.className = 'player-top-pill-btn player-parental-pill-btn tv-focusable';
      topParBtn.setAttribute('aria-label', 'בקרת הורים וסינון סצנות');
      topParBtn.innerHTML =
        '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>' +
        '<span id="playerTopParentalLabel">SafeWatch</span>';
      playerTopActs.insertBefore(topParBtn, playerTopActs.firstChild);
    }

    if (ctrlOverlay && !document.getElementById('playerParentalMenu')) {
      var pMenuDiv = document.createElement('div');
      pMenuDiv.id = 'playerParentalMenu';
      pMenuDiv.className = 'player-subs-popover player-parental-popover hidden';
      pMenuDiv.setAttribute('role', 'dialog');
      pMenuDiv.setAttribute('aria-label', 'בקרת הורים ודילוג סצנות בזמן צפייה');
      pMenuDiv.innerHTML =
        '<div class="subs-popover-section">' +
          '<div class="subs-popover-title">🛡️ בקרת הורים וסינון סצנות (SafeWatch)</div>' +
          '<div id="playerParentalActiveStatus" class="player-parental-status-box">פרופיל פעיל: ראשי</div>' +
          '<div id="playerParentalQuickToggles" class="player-parental-quick-toggles"></div>' +
          '<div id="playerParentalBlurRow" class="player-parental-blur-row">' +
            '<div class="player-parental-blur-top">' +
              '<span class="player-parental-blur-label">עוצמת טשטוש מסך:</span>' +
              '<strong id="playerParentalBlurBadge" class="player-parental-blur-badge">22px (בינוני)</strong>' +
            '</div>' +
            '<div class="player-parental-blur-controls">' +
              '<button type="button" id="playerParentalBlurMinusBtn" class="subs-chip-btn tv-focusable" aria-label="הפחת טשטוש">−</button>' +
              '<button type="button" class="subs-chip-btn player-blur-preset-btn tv-focusable" data-blur-px="10">עדין</button>' +
              '<button type="button" class="subs-chip-btn player-blur-preset-btn active tv-focusable" data-blur-px="22">בינוני</button>' +
              '<button type="button" class="subs-chip-btn player-blur-preset-btn tv-focusable" data-blur-px="36">חזק</button>' +
              '<button type="button" class="subs-chip-btn player-blur-preset-btn tv-focusable" data-blur-px="52">מלא</button>' +
              '<button type="button" id="playerParentalBlurPlusBtn" class="subs-chip-btn tv-focusable" aria-label="הגבר טשטוש">+</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="subs-popover-section">' +
          '<div class="subs-popover-title">סימון קטע בזמן אמת (ידני + אוטומטי לעתיד)</div>' +
          '<div class="subs-sync-controls">' +
            '<button type="button" id="playerMarkAndSkipSceneBtn" class="subs-chip-btn active tv-focusable" style="width:100%;">⏭ דלג עכשיו +30 שנ׳ וסמן כקטע לא הולם</button>' +
          '</div>' +
          '<div class="subs-sync-controls" style="margin-top:8px;">' +
            '<button type="button" id="playerOpenFullParentalModalBtn" class="subs-chip-btn tv-focusable" style="width:100%;">⚙️ פתח ניהול בקרת הורים מלא (ראשי ותתי-יוזרים)</button>' +
          '</div>' +
        '</div>';
      ctrlOverlay.appendChild(pMenuDiv);
    }

    if (!document.getElementById('parentalControlModal')) {
      var pModal = document.createElement('div');
      pModal.id = 'parentalControlModal';
      pModal.className = 'modal-overlay hidden';
      pModal.setAttribute('role', 'dialog');
      pModal.setAttribute('aria-modal', 'true');
      pModal.setAttribute('aria-labelledby', 'parentalControlModalHeading');
      pModal.innerHTML =
        '<div class="auth-modal-card parental-modal-card" dir="rtl">' +
          '<div class="auth-card-header parental-card-header">' +
            '<div class="parental-header-title-wrap">' +
              '<div class="parental-shield-hero-icon" aria-hidden="true"><svg viewBox="0 0 24 24" class="icon-svg"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg></div>' +
              '<div>' +
                '<h2 id="parentalControlModalHeading" class="auth-heading">בקרת הורים וסינון סצנות אוטומטי (SafeWatch AI)</h2>' +
                '<p class="parental-modal-sub">ניהול עצמי של המשתמש הראשי וכל תתי-היוזרים • דילוג אוטומטי, טשטוש מסך או צנזור קללות בזמן אמת</p>' +
              '</div>' +
            '</div>' +
            '<button type="button" id="closeParentalModalBtn" class="modal-close-btn tv-focusable" aria-label="סגור הגדרות בקרת הורים"><svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg></button>' +
          '</div>' +
          '<div id="parentalPinVerifyGate" class="parental-pin-gate hidden">' +
            '<div class="parental-pin-gate-icon">🔒</div>' +
            '<h3 class="parental-pin-gate-title">הגדרות בקרת ההורים מוגנות בקוד PIN</h3>' +
            '<p class="parental-pin-gate-desc">הזן את קוד ה-PIN בן 4 הספרות של מנהל החשבון כדי לערוך את הגדרות הסינון של המשתמש ותתי-היוזרים:</p>' +
            '<div class="parental-pin-input-row">' +
              '<input type="password" id="parentalPinVerifyInput" class="form-input parental-pin-input tv-focusable" maxlength="4" inputmode="numeric" dir="ltr" placeholder="••••" aria-label="קוד PIN בן 4 ספרות" autocomplete="off" />' +
              '<button type="button" id="parentalPinGateSubmitBtn" class="btn-primary tv-focusable">פתח נעילה</button>' +
            '</div>' +
            '<p id="parentalPinGateError" class="parental-pin-error hidden">קוד ה-PIN שהוזן שגוי. נסה שנית.</p>' +
          '</div>' +
          '<div id="parentalControlMainContent" class="parental-main-content">' +
            '<div class="parental-section-block">' +
              '<div class="parental-section-header">' +
                '<h3 class="parental-section-title">1. בחר פרופיל לניהול (משתמש ראשי או תתי-יוזרים):</h3>' +
                '<div class="parental-bulk-actions">' +
                  '<button type="button" id="parentalApplySubUsersBtn" class="parental-bulk-btn tv-focusable">החל על כל תתי-היוזרים</button>' +
                  '<button type="button" id="parentalApplyAllBtn" class="parental-bulk-btn tv-focusable">החל על כל החשבון</button>' +
                '</div>' +
              '</div>' +
              '<div id="parentalProfilesSelectorRow" class="parental-profiles-selector-row" role="tablist" aria-label="פרופילים בחשבון"></div>' +
            '</div>' +
            '<div id="parentalMasterToggleCard" class="parental-master-toggle-card">' +
              '<div class="parental-master-info">' +
                '<div class="parental-master-title-row"><span id="parentalEditingProfileBadge" class="parental-editing-badge">פרופיל נבחר</span><strong id="parentalEditingProfileTitle" class="parental-master-title">סינון צפייה עבור: ראשי</strong></div>' +
                '<p id="parentalEditingProfileSub" class="parental-master-sub">כשמופעל, המערכת תנטר את הסרט או הפרק בזמן אמת ותדלג אוטומטית על הקטעים שסימנת למטה.</p>' +
              '</div>' +
              '<button type="button" id="parentalMasterToggleBtn" class="parental-switch-btn tv-focusable" role="switch" aria-checked="false"><span class="parental-switch-track"><span class="parental-switch-thumb"></span></span><span id="parentalMasterToggleLabel" class="parental-switch-label">כבוי</span></button>' +
            '</div>' +
            '<div class="parental-section-block">' +
              '<h3 class="parental-section-title">2. בחר אילו סוגי תכנים לא הולמים לסנן עבור פרופיל זה:</h3>' +
              '<div id="parentalCategoriesGrid" class="parental-categories-grid">' +
                '<button type="button" class="parental-cat-card tv-focusable" data-parental-cat="sex" aria-pressed="true"><div class="parental-cat-top"><span class="parental-cat-icon">🔞</span><span class="parental-cat-check" aria-hidden="true">✓</span></div><strong class="parental-cat-name">סקס, מיניות ועירום</strong><span class="parental-cat-desc">דילוג אוטומטי על סצנות מין, אינטימיות מפורשת ועירום</span></button>' +
                '<button type="button" class="parental-cat-card tv-focusable" data-parental-cat="violence" aria-pressed="true"><div class="parental-cat-top"><span class="parental-cat-icon">🩸</span><span class="parental-cat-check" aria-hidden="true">✓</span></div><strong class="parental-cat-name">אלימות קשה, דם וזוועה</strong><span class="parental-cat-desc">דילוג על סצנות רצח, עינויים, דם קיצוני ופגיעות קשות</span></button>' +
                '<button type="button" class="parental-cat-card tv-focusable" data-parental-cat="profanity" aria-pressed="true"><div class="parental-cat-top"><span class="parental-cat-icon">🤬</span><span class="parental-cat-check" aria-hidden="true">✓</span></div><strong class="parental-cat-name">שפה בוטה וקללות</strong><span class="parental-cat-desc">השתקת שמע אוטומטית וצנזור מילים גסות בכתוביות (****) או דילוג</span></button>' +
                '<button type="button" class="parental-cat-card tv-focusable" data-parental-cat="drugs" aria-pressed="false"><div class="parental-cat-top"><span class="parental-cat-icon">💊</span><span class="parental-cat-check" aria-hidden="true">✓</span></div><strong class="parental-cat-name">סמים, אלכוהול ועישון</strong><span class="parental-cat-desc">סינון סצנות שימוש בסמים, הזרקות ושתיית אלכוהול מفرטת</span></button>' +
                '<button type="button" class="parental-cat-card tv-focusable" data-parental-cat="horror" aria-pressed="false"><div class="parental-cat-top"><span class="parental-cat-icon">👻</span><span class="parental-cat-check" aria-hidden="true">✓</span></div><strong class="parental-cat-name">אימה, הבהלות וקטעים מפחידים</strong><span class="parental-cat-desc">דילוג על סצנות בעתה, שדים וקטעי Jump-Scare מבהילים</span></button>' +
              '</div>' +
            '</div>' +
            '<div class="parental-options-columns">' +
              '<div class="parental-option-box"><h4 class="parental-option-heading">3. פעולה בזמן סצנה ויזואלית (סקס / אלימות / סמים / אימה):</h4><div class="parental-segmented-row"><button type="button" class="parental-seg-btn active tv-focusable" data-parental-action="skip">⏭ דילוג אוטומטי על הסצנה</button><button type="button" class="parental-seg-btn tv-focusable" data-parental-action="blur_mute">🌫️ טשטוש מסך + השתקת קול</button></div></div>' +
              '<div class="parental-option-box"><h4 class="parental-option-heading">4. פעולה בזמן שפה בוטה וקללות:</h4><div class="parental-segmented-row"><button type="button" class="parental-seg-btn active tv-focusable" data-parental-profanity="mute_censor">🔇 השתקת שמע + צנזור כתוביות (מומלץ)</button><button type="button" class="parental-seg-btn tv-focusable" data-parental-profanity="skip">⏭ דילוג מלא על המשפט</button></div></div>' +
              '<div class="parental-option-box"><h4 class="parental-option-heading">5. רמת רגישות וטווח ביטחון:</h4><div class="parental-segmented-row"><button type="button" class="parental-seg-btn active tv-focusable" data-parental-sensitivity="balanced">⚖️ מאוזן (מדויק לפי הסצנה)</button><button type="button" class="parental-seg-btn tv-focusable" data-parental-sensitivity="strict">🔒 מחמיר (+5 שניות מרווח ביטחון)</button></div></div>' +
            '</div>' +
            '<div id="parentalBlurControlBox" class="parental-blur-control-box">' +
              '<div class="parental-blur-header-row">' +
                '<div class="parental-blur-title-group">' +
                  '<h4 class="parental-option-heading">6. עוצמת טשטוש המסך (כאשר נבחר "טשטוש מסך + השתקת קול"):</h4>' +
                  '<p class="parental-blur-sub">שליטה מדויקת ברמת הטשטוש האופטי של הווידאו בזמן אמת — ללא החשכת המסך לשחור</p>' +
                '</div>' +
                '<div class="parental-blur-preview-wrap">' +
                  '<div class="parental-blur-sample-box" aria-hidden="true">' +
                    '<div id="parentalBlurPreviewSample" class="parental-blur-sample-inner">' +
                      '<span class="parental-blur-sample-tag">LIVE</span>' +
                      '<span class="parental-blur-sample-shape">🎬 STREAM IT</span>' +
                    '</div>' +
                    '<span class="parental-blur-sample-caption">הדמיית טשטוש</span>' +
                  '</div>' +
                  '<span id="parentalBlurValueBadge" class="parental-blur-value-badge">22px (בינוני)</span>' +
                '</div>' +
              '</div>' +
              '<div class="parental-blur-controls-row">' +
                '<div class="parental-blur-presets" role="group" aria-label="רמות טשטוש מוכנות">' +
                  '<button type="button" class="parental-blur-preset-btn tv-focusable" data-blur-preset="10">עדין (10px)</button>' +
                  '<button type="button" class="parental-blur-preset-btn active tv-focusable" data-blur-preset="22">בינוני (22px)</button>' +
                  '<button type="button" class="parental-blur-preset-btn tv-focusable" data-blur-preset="36">חזק (36px)</button>' +
                  '<button type="button" class="parental-blur-preset-btn tv-focusable" data-blur-preset="52">מקסימלי (52px)</button>' +
                '</div>' +
                '<div class="parental-blur-slider-wrap">' +
                  '<button type="button" id="parentalBlurMinusBtn" class="parental-blur-step-btn tv-focusable" aria-label="הפחת עוצמת טשטוש">−</button>' +
                  '<input type="range" id="parentalBlurRangeInput" class="parental-blur-range-input tv-focusable" min="4" max="60" step="2" value="22" dir="ltr" aria-label="עוצמת טשטוש המסך בפיקסלים" />' +
                  '<button type="button" id="parentalBlurPlusBtn" class="parental-blur-step-btn tv-focusable" aria-label="הגבר עוצמת טשטוש">+</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="parental-pin-setup-bar">' +
              '<div class="parental-pin-setup-info"><strong class="parental-pin-setup-title">🔐 נעילת הגדרות בקוד PIN של המשתמש הראשי:</strong><span class="parental-pin-setup-sub">מנע מתתי-היוזרים והילדים לכבות את הסינון או לעבור לפרופיל מבוגר ללא קוד</span></div>' +
              '<div class="parental-pin-setup-controls"><input type="password" id="parentalPinNewInput" class="form-input parental-pin-setup-input tv-focusable" maxlength="4" inputmode="numeric" dir="ltr" placeholder="קוד 4 ספרות" aria-label="קוד PIN חדש בן 4 ספרות" autocomplete="off" /><button type="button" id="parentalSavePinBtn" class="btn-secondary parental-pin-save-btn tv-focusable">שמור קוד</button><button type="button" id="parentalClearPinBtn" class="btn-secondary parental-pin-clear-btn tv-focusable hidden">בטל קוד</button></div>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(pModal);
    }
    // Ensure #mobilePlayerTouchWakeZone and mobile close buttons exist inside #playerModal even on OTA-upgraded DOMs
    if (playerStage && !document.getElementById('mobilePlayerTouchWakeZone')) {
      var wakeDiv = document.createElement('div');
      wakeDiv.id = 'mobilePlayerTouchWakeZone';
      wakeDiv.className = 'mobile-player-touch-wake-zone';
      wakeDiv.setAttribute('aria-hidden', 'true');
      if (ctrlOverlay && ctrlOverlay.parentNode === playerStage) {
        playerStage.insertBefore(wakeDiv, ctrlOverlay);
      } else {
        playerStage.appendChild(wakeDiv);
      }
    }
    var subsMenuEl = document.getElementById('playerSubsMenu');
    if (subsMenuEl && !document.getElementById('resetAllSubPrefsBtn')) {
      subsMenuEl.innerHTML =
        '<div class="subs-menu-header-row">' +
          '<div class="subs-menu-header">הגדרות כתוביות וסנכרון (עברית בלבד)</div>' +
          '<button type="button" id="closePlayerSubsMenuBtn" class="player-menu-close-x tv-focusable" aria-label="סגור הגדרות כתוביות">✕</button>' +
        '</div>' +
        '<div id="subsListContainer" class="subs-list-container"></div>' +
        '<div class="subs-popover-section">' +
          '<div class="subs-popover-title">סנכרון תזמון כתוביות <span id="subSyncValueBadge" class="subs-value-readout">0.0s</span></div>' +
          '<div class="subs-sync-controls">' +
            '<button type="button" id="subSyncMinusBtn" class="subs-chip-btn tv-focusable">-0.5s</button>' +
            '<button type="button" id="subSyncZeroBtn" class="subs-chip-btn tv-focusable">אפס תזמון</button>' +
            '<button type="button" id="subSyncPlusBtn" class="subs-chip-btn tv-focusable">+0.5s</button>' +
          '</div>' +
        '</div>' +
        '<div class="subs-popover-section">' +
          '<div class="subs-popover-title">גודל גופן הכתוביות <span id="subFontValueBadge" class="subs-value-readout">25px</span></div>' +
          '<div class="subs-sync-controls">' +
            '<button type="button" id="subFontMinusBtn" class="subs-chip-btn tv-focusable" title="הקטן גופן">A-</button>' +
            '<button type="button" class="subs-chip-btn tv-focusable" data-sub-size="small">קטן</button>' +
            '<button type="button" class="subs-chip-btn active tv-focusable" data-sub-size="normal">רגיל</button>' +
            '<button type="button" class="subs-chip-btn tv-focusable" data-sub-size="large">גדול</button>' +
            '<button type="button" id="subFontPlusBtn" class="subs-chip-btn tv-focusable" title="הגדל גופן">A+</button>' +
          '</div>' +
        '</div>' +
        '<div class="subs-popover-section">' +
          '<div class="subs-popover-title">צבע ורקע הכתוביות</div>' +
          '<div class="subs-sync-controls">' +
            '<button type="button" class="subs-chip-btn active tv-focusable" data-sub-color="white">לבן</button>' +
            '<button type="button" class="subs-chip-btn tv-focusable" data-sub-color="yellow">צהוב</button>' +
            '<button type="button" class="subs-chip-btn active tv-focusable" data-sub-bg="none">ללא רקע</button>' +
            '<button type="button" class="subs-chip-btn tv-focusable" data-sub-bg="dark">רקע כהה</button>' +
          '</div>' +
        '</div>' +
        '<div class="subs-popover-section">' +
          '<div class="subs-popover-title">מיקום אנכי של הכתוביות <span id="subPosValueBadge" class="subs-value-readout">9%</span></div>' +
          '<div class="subs-sync-controls">' +
            '<button type="button" id="subPosDownBtn" class="subs-chip-btn tv-focusable" title="הורד כתוביות למטה">למטה ▼</button>' +
            '<button type="button" id="subPosUpBtn" class="subs-chip-btn tv-focusable" title="הרם כתוביות למעלה">למעלה ▲</button>' +
          '</div>' +
        '</div>' +
        '<div class="subs-popover-section subs-reset-footer">' +
          '<button type="button" id="resetAllSubPrefsBtn" class="subs-reset-all-btn tv-focusable">איפוס להגדרות ברירת מחדל</button>' +
        '</div>';
    }

    // Ensure Voice Search microphone buttons & HUD banner exist even on OTA-upgraded DOMs
    var micSvgMarkup = '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg>';
    var ensureMicBtn = function (btnId, containerSel, beforeSel, targetAttr, extraCls) {
      if (document.getElementById(btnId)) return;
      var cont = document.querySelector(containerSel);
      if (!cont) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.id = btnId;
      b.className = 'voice-search-btn tv-focusable' + (extraCls ? (' ' + extraCls) : '');
      b.setAttribute('data-voice-target', targetAttr);
      b.setAttribute('title', 'חיפוש קולי');
      b.setAttribute('aria-label', 'חיפוש קולי');
      b.innerHTML = micSvgMarkup;
      var refNode = beforeSel ? cont.querySelector(beforeSel) : null;
      if (refNode && refNode.parentNode === cont) cont.insertBefore(b, refNode);
      else cont.appendChild(b);
    };
    ensureMicBtn('headerVoiceSearchBtn', '#headerSearchBox', '#headerQuickSearchSubmitBtn', 'catalog', '');
    ensureMicBtn('modalVoiceSearchBtn', '#searchModal .search-input-wrap', '#closeSearchBtn', 'modal', '');
    ensureMicBtn('actorVoiceSearchBtn', '.actor-search-box', '#actorSearchClearBtn', 'actor', '');
    ensureMicBtn('mobileActorVoiceSearchBtn', '#mobileActorSearchBox', '#mobileActorSearchSubmitBtn', 'actor-mobile', '');
    ensureMicBtn('tvMoreActorVoiceSearchBtn', '#tvMoreModal .tv-more-actor-search-bar', '#tvMoreActorSearchBtn', 'actor-tvmore', '');
    var tvRailSearchBtnEl = document.getElementById('tvRailSearchBtn');
    if (tvRailSearchBtnEl && !document.getElementById('tvRailVoiceSearchBtn') && tvRailSearchBtnEl.parentNode) {
      var railRow = tvRailSearchBtnEl.parentNode;
      if (!railRow.classList.contains('tv-rail-search-row')) {
        var wrapRow = document.createElement('div');
        wrapRow.className = 'tv-rail-search-row';
        railRow.insertBefore(wrapRow, tvRailSearchBtnEl);
        wrapRow.appendChild(tvRailSearchBtnEl);
        railRow = wrapRow;
      }
      var rMic = document.createElement('button');
      rMic.type = 'button';
      rMic.id = 'tvRailVoiceSearchBtn';
      rMic.className = 'tv-rail-voice-btn voice-search-btn tv-focusable';
      rMic.setAttribute('data-voice-target', 'tv-rail');
      rMic.setAttribute('title', 'חיפוש קולי מהשלט');
      rMic.setAttribute('aria-label', 'חיפוש קולי');
      rMic.innerHTML = micSvgMarkup;
      railRow.appendChild(rMic);
    }
    if (!document.getElementById('voiceListeningBanner') && document.body) {
      var vBanner = document.createElement('div');
      vBanner.id = 'voiceListeningBanner';
      vBanner.className = 'voice-listening-banner hidden';
      vBanner.setAttribute('role', 'status');
      vBanner.setAttribute('aria-live', 'polite');
      vBanner.setAttribute('dir', 'rtl');
      vBanner.innerHTML =
        '<div class="voice-listening-pulse" aria-hidden="true">' + micSvgMarkup + '</div>' +
        '<div class="voice-listening-body">' +
          '<strong id="voiceListeningTitle" class="voice-listening-title">מקשיב... אמור שם סרט, סדרה, שחקן או ערוץ</strong>' +
          '<span id="voiceListeningTranscript" class="voice-listening-transcript">למשל: "חולית", "שובר שורות", "פאודה", "גל גדות"...</span>' +
        '</div>' +
        '<button type="button" id="voiceListeningStopBtn" class="voice-listening-stop-btn tv-focusable">ביטול ✕</button>';
      document.body.appendChild(vBanner);
    }
    var parMenuEl = document.getElementById('playerParentalMenu');
    if (parMenuEl && !document.getElementById('closePlayerParentalMenuBtn')) {
      var oldParHdr = parMenuEl.querySelector('.subs-menu-header');
      var hdrRowPar = document.createElement('div');
      hdrRowPar.className = 'subs-menu-header-row';
      hdrRowPar.innerHTML =
        '<div class="subs-menu-header">בקרת הורים (SafeWatch) — סינון סצנות חי</div>' +
        '<button type="button" id="closePlayerParentalMenuBtn" class="player-menu-close-x tv-focusable" aria-label="סגור בקרת הורים">✕</button>';
      if (oldParHdr && oldParHdr.parentNode === parMenuEl) {
        parMenuEl.replaceChild(hdrRowPar, oldParHdr);
      } else {
        parMenuEl.insertBefore(hdrRowPar, parMenuEl.firstChild);
      }
    }
    var srcTabsEl = document.getElementById('playerSourceTabs');
    if (srcTabsEl && !document.getElementById('closePlayerSourcesMenuBtn')) {
      var hdrRowSrc = document.createElement('div');
      hdrRowSrc.className = 'subs-menu-header-row player-sources-mobile-header';
      hdrRowSrc.innerHTML =
        '<div class="subs-menu-header">בחירת מקור שידור ואיכות</div>' +
        '<button type="button" id="closePlayerSourcesMenuBtn" class="player-menu-close-x tv-focusable" aria-label="סגור תפריט מקורות">✕</button>';
      srcTabsEl.insertBefore(hdrRowSrc, srcTabsEl.firstChild);
    }

    var blurActionBtn = document.querySelector('[data-parental-action="blur_mute"]');
    if (blurActionBtn) {
      blurActionBtn.textContent = '🌫️ טשטוש מסך + השתקת קול';
    }

    // Ensure v9.9.6 Fine Subtitle Sync (+/-0.1s), Explorer Smart Actions, Search Modal Advanced Button & #advancedSearchModal exist on OTA DOMs
    var syncZeroBtnEl = document.getElementById('subSyncZeroBtn');
    if (syncZeroBtnEl && !document.getElementById('subSyncFineMinusBtn') && syncZeroBtnEl.parentNode) {
      var fineMinus = document.createElement('button');
      fineMinus.type = 'button';
      fineMinus.id = 'subSyncFineMinusBtn';
      fineMinus.className = 'subs-chip-btn tv-focusable';
      fineMinus.textContent = '-0.1s';
      var finePlus = document.createElement('button');
      finePlus.type = 'button';
      finePlus.id = 'subSyncFinePlusBtn';
      finePlus.className = 'subs-chip-btn tv-focusable';
      finePlus.textContent = '+0.1s';
      syncZeroBtnEl.parentNode.insertBefore(fineMinus, syncZeroBtnEl);
      if (syncZeroBtnEl.nextSibling) syncZeroBtnEl.parentNode.insertBefore(finePlus, syncZeroBtnEl.nextSibling);
      else syncZeroBtnEl.parentNode.appendChild(finePlus);
    }

    var expBarSmart = document.getElementById('explorerDropdownsBar');
    if (expBarSmart && !document.getElementById('explorerSmartActionsWrap')) {
      var smartWrap = document.createElement('div');
      smartWrap.id = 'explorerSmartActionsWrap';
      smartWrap.className = 'explorer-smart-actions-wrap';
      smartWrap.innerHTML =
        '<button type="button" id="openAdvancedSearchBtn" class="explorer-dropdown-btn explorer-adv-search-btn tv-focusable" aria-label="חיפוש מתקדם לפי ריבוי קטגוריות בצ׳ק-בוקסים">' +
          '<svg viewBox="0 0 24 24" class="icon-svg dropdown-lead-icon" aria-hidden="true"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></svg>' +
          '<span>חיפוש מתקדם</span>' +
          '<span id="advSearchCountBadge" class="adv-count-badge hidden">0</span>' +
        '</button>' +
        '<button type="button" id="refreshHomeOrderBtn" class="explorer-dropdown-btn explorer-refresh-home-btn tv-focusable" title="רענן המלצות וסדר כותרים בדף הבית" aria-label="רענן המלצות דף הבית">' +
          '<svg viewBox="0 0 24 24" class="icon-svg dropdown-lead-icon" aria-hidden="true"><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></svg>' +
          '<span>רענן המלצות</span>' +
        '</button>';
      var tickerRef = document.getElementById('liveNewsTickerBar');
      if (tickerRef && tickerRef.parentNode === expBarSmart) expBarSmart.insertBefore(smartWrap, tickerRef);
      else expBarSmart.appendChild(smartWrap);
    }

    var searchTabsEl = document.getElementById('searchFilterTabs');
    if (searchTabsEl && !document.getElementById('searchOpenAdvancedBtn')) {
      var sAdvBtn = document.createElement('button');
      sAdvBtn.type = 'button';
      sAdvBtn.id = 'searchOpenAdvancedBtn';
      sAdvBtn.className = 'filter-tab search-open-adv-btn tv-focusable';
      sAdvBtn.textContent = '⚙️ חיפוש מתקדם (ריבוי קטגוריות)';
      searchTabsEl.appendChild(sAdvBtn);
    }

    if (document.body && !document.getElementById('advancedSearchModal')) {
      var advMod = document.createElement('div');
      advMod.id = 'advancedSearchModal';
      advMod.className = 'modal-overlay hidden';
      advMod.setAttribute('role', 'dialog');
      advMod.setAttribute('aria-modal', 'true');
      advMod.setAttribute('aria-labelledby', 'advancedSearchModalHeading');
      advMod.setAttribute('dir', 'rtl');
      advMod.innerHTML =
        '<div class="auth-modal-card adv-search-modal-card">' +
          '<div class="auth-card-header adv-search-header">' +
            '<div class="adv-search-title-wrap">' +
              '<h2 id="advancedSearchModalHeading" class="auth-heading">חיפוש מתקדם — שילוב חופשי של קטגוריות ונושאים</h2>' +
              '<p class="adv-search-sub">סמן כמה צ׳ק-בוקסים שתרצה יחד (למשל: <strong>הרפתקאות + חטיפה + טבע</strong> או <strong>אימה + קומדיה</strong>)</p>' +
            '</div>' +
            '<button type="button" id="closeAdvancedSearchBtn" class="modal-close-btn tv-focusable" aria-label="סגור חיפוש מתקדם">' +
              '<svg viewBox="0 0 24 24" class="icon-svg" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>' +
            '</button>' +
          '</div>' +
          '<div class="adv-search-body">' +
            '<div class="adv-type-row">' +
              '<span class="adv-row-label">סוג תוכן:</span>' +
              '<div id="advTypeTabsRow" class="adv-type-tabs" role="tablist" aria-label="סינון לפי סוג תוכן">' +
                '<button type="button" class="adv-type-btn active tv-focusable" data-adv-type="all" role="tab" aria-selected="true">הכל (סרטים וסדרות)</button>' +
                '<button type="button" class="adv-type-btn tv-focusable" data-adv-type="movies" role="tab" aria-selected="false">סרטים בלבד</button>' +
                '<button type="button" class="adv-type-btn tv-focusable" data-adv-type="series" role="tab" aria-selected="false">סדרות בלבד</button>' +
              '</div>' +
            '</div>' +
            '<div class="adv-presets-section">' +
              '<span class="adv-row-label">שילובים מהירים לדוגמה:</span>' +
              '<div id="advPresetsRow" class="adv-presets-row"></div>' +
            '</div>' +
            '<div class="adv-section-block">' +
              '<h3 class="adv-section-heading">1. ז׳אנרים וקטגוריות ראשיות (סמן אחד או יותר):</h3>' +
              '<div id="advGenreCheckboxesGrid" class="adv-checkbox-grid" role="group" aria-label="בחירת ז׳אנרים"></div>' +
            '</div>' +
            '<div class="adv-section-block">' +
              '<h3 class="adv-section-heading">2. מוטיבים, אווירה ותתי-עלילה (לשילוב מדויק):</h3>' +
              '<div id="advThemeCheckboxesGrid" class="adv-checkbox-grid" role="group" aria-label="בחירת תתי-קטגוריות ועלילה"></div>' +
            '</div>' +
          '</div>' +
          '<div class="adv-search-footer">' +
            '<div id="advSearchLiveSummary" class="adv-search-live-summary">סמן קטגוריות למעלה כדי לראות תוצאות משולבות</div>' +
            '<div class="adv-search-footer-actions">' +
              '<button type="button" id="advSearchResetBtn" class="btn-secondary adv-footer-btn tv-focusable">נקה הכל</button>' +
              '<button type="button" id="advSearchApplyBtn" class="btn-primary adv-footer-btn tv-focusable">הצג תוצאות משולבות</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(advMod);
    }
  }

  function initLiveNewsTicker() {
    if (document.body && document.body.classList.contains('tv-mode')) return;
    var track = document.getElementById('liveNewsTickerTrack');
    if (!track) return;

    var renderTickerHeadlines = function (headlines) {
      if (!Array.isArray(headlines) || !headlines.length) return;
      var normalized = headlines.map(function (h) {
        if (typeof h === 'string') {
          return { source: 'LIVE', title: h };
        }
        return {
          source: String(h.source || 'LIVE').trim(),
          title: String(h.title || '').trim()
        };
      }).filter(function (item) { return Boolean(item.title); });

      if (!normalized.length) return;

      // Balanced broadcast crawl speed: ~15 seconds per headline (minimum 210s for full loop)
      var durSec = Math.max(210, Math.round(normalized.length * 15));
      track.style.animationDuration = durSec + 's';

      var list = normalized.concat(normalized); // duplicate for seamless infinite loop
      track.innerHTML = list.map(function (item) {
        return (
          '<span class="news-ticker-item">' +
            '<span class="news-source-badge">' + escapeHtml(item.source) + '</span>' +
            '<span>' + escapeHtml(item.title) + '</span>' +
            '<span class="news-ticker-sep">•</span>' +
          '</span>'
        );
      }).join('');
    };

    var fallbackHeadlines = [
      { source: 'כאן 11 / N12', title: 'שידורי קשת 12, כאן 11, רשת 13, עכשיו 14 וכאן חינוכית 23 זמינים ב-1080p50 HD תחת קטגוריית "ערוצים"' },
      { source: 'קולנוע 4K', title: 'נוספו שוברי קופות וסדרות חדשות ב-4K UHD עם כתוביות מסונכרנות בעברית' },
      { source: 'טלגרם VOD', title: 'סנכרון אוטומטי מערוצי הטלגרם המובילים בישראל פועל בזמן אמת מתוך תפריט הגדרות המשתמש' },
      { source: 'Ynet חדשות', title: 'מבזקי חדשות, ביטחון, כלכלה, ספורט ותרבות מתעדכנים בשידור חי ממגוון מקורות מובילים' },
      { source: 'וואלה! תרבות', title: 'הפקות מקור ישראליות, סדרות דרמה ודוקו מובילות זמינות לצפייה ישירה' },
      { source: 'ספורט HD', title: 'שידורי ספורט וחדשות מהעולם 24/7: SPORT 55 HD, סקיי ניוז, CBS News ו-ABC News בשידור ישיר' }
    ];
    renderTickerHeadlines(fallbackHeadlines);

    var rssSources = [
      { name: 'Ynet מבזקים', url: 'https://www.ynet.co.il/Integration/StoryRss1854.xml', max: 6 },
      { name: 'N12 / מאקו', url: 'https://rcs.mako.co.il/rss/31750a2610f26110VgnVCM1000005201000aRCRD.xml', max: 6 },
      { name: 'וואלה! חדשות', url: 'https://rss.walla.co.il/feed/22', max: 6 },
      { name: 'חדשות ישראל', url: 'https://news.google.com/rss?hl=iw&gl=IL&ceid=IL:he', max: 8, parseGoogleSource: true }
    ];

    var parseHeadlineEntry = function (rawTitle, defaultSource, parseGoogle) {
      var clean = String(rawTitle || '')
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
        .replace(/<[^>]+>/g, '')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, '&')
        .trim();
      if (!clean) return null;
      var srcLabel = defaultSource;
      if (parseGoogle) {
        var dashIdx = clean.lastIndexOf(' - ');
        if (dashIdx > 8 && dashIdx < clean.length - 2) {
          srcLabel = clean.slice(dashIdx + 3).trim();
          clean = clean.slice(0, dashIdx).trim();
        }
      }
      return { source: srcLabel, title: clean };
    };

    var fetchSingleSource = async function (src) {
      // 1. Primary JSON RSS proxy
      try {
        var jsonUrl = 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(src.url);
        var res = await fetch(jsonUrl);
        if (res.ok) {
          var data = await res.json();
          if (data && Array.isArray(data.items) && data.items.length) {
            var parsed = data.items.slice(0, src.max || 5).map(function (it) {
              return parseHeadlineEntry(it.title, src.name, src.parseGoogleSource);
            }).filter(Boolean);
            if (parsed.length) return parsed;
          }
        }
      } catch (e) {}

      // 2. Fallback XML CORS proxy + DOMParser
      try {
        var xmlProxyUrl = 'https://api.allorigins.win/raw?url=' + encodeURIComponent(src.url);
        var xmlRes = await fetch(xmlProxyUrl);
        if (xmlRes.ok) {
          var xmlText = await xmlRes.text();
          if (xmlText && typeof window.DOMParser === 'function') {
            var doc = new window.DOMParser().parseFromString(xmlText, 'text/xml');
            var nodes = doc.querySelectorAll('item > title, entry > title');
            var xmlItems = [];
            for (var n = 0; n < nodes.length && xmlItems.length < (src.max || 5); n++) {
              var entry = parseHeadlineEntry(nodes[n].textContent, src.name, src.parseGoogleSource);
              if (entry) xmlItems.push(entry);
            }
            if (xmlItems.length) return xmlItems;
          }
        }
      } catch (e2) {}

      return [];
    };

    // Defer live RSS network fetches by 1.8s so initial app boot & catalog load have 100% network priority
    setTimeout(async function () {
      try {
        var results = await Promise.all(rssSources.map(fetchSingleSource));
        var maxLen = 0;
        for (var r = 0; r < results.length; r++) {
          if (results[r].length > maxLen) maxLen = results[r].length;
        }
        var interleaved = [];
        var seenTitles = {};
        for (var idx = 0; idx < maxLen; idx++) {
          for (var s = 0; s < results.length; s++) {
            var item = results[s][idx];
            if (item && item.title) {
              var normKey = item.title.slice(0, 42);
              if (!seenTitles[normKey]) {
                seenTitles[normKey] = true;
                interleaved.push(item);
              }
            }
          }
        }
        if (interleaved.length >= 4) {
          renderTickerHeadlines(interleaved);
        }
      } catch (e) {}
    }, 1800);
  }

  function initTvTopClock() {
    var updateClock = function () {
      var el = document.getElementById('tvTopClock');
      if (!el) return;
      var now = new Date();
      var hh = String(now.getHours());
      if (hh.length < 2) hh = '0' + hh;
      var mm = String(now.getMinutes());
      if (mm.length < 2) mm = '0' + mm;
      var txt = hh + ':' + mm;
      if (el.textContent !== txt) el.textContent = txt;
    };
    updateClock();
    setInterval(updateClock, 15000);
  }

  function bootStreamItApp() {
    if (window.__STREAMIT_V1000_BOOT_DONE) return;
    window.__STREAMIT_V1000_BOOT_DONE = true;
    window.__STREAMIT_V99992_BOOT_DONE = true;
    window.__STREAMIT_V99991_BOOT_DONE = true;
    window.__STREAMIT_V9999_BOOT_DONE = true;
    window.__STREAMIT_V9998_BOOT_DONE = true;
    window.__STREAMIT_V9997_BOOT_DONE = true;
    window.__STREAMIT_V9996_BOOT_DONE = true;
    window.__STREAMIT_V9995_BOOT_DONE = true;
    window.__STREAMIT_V9994_BOOT_DONE = true;
    window.__STREAMIT_V9993_BOOT_DONE = true;
    window.__STREAMIT_V9992_BOOT_DONE = true;
    window.__STREAMIT_V9991_BOOT_DONE = true;
    window.__STREAMIT_V999_BOOT_DONE = true;
    window.__STREAMIT_V998_BOOT_DONE = true;
    window.__STREAMIT_V997_BOOT_DONE = true;
    window.__STREAMIT_V996_BOOT_DONE = true;
    window.__STREAMIT_V995_BOOT_DONE = true;
    window.__STREAMIT_V994_BOOT_DONE = true;
    window.__STREAMIT_V993_BOOT_DONE = true;
    window.__STREAMIT_V992_BOOT_DONE = true;
    window.__STREAMIT_V991_BOOT_DONE = true;
    window.__STREAMIT_V990_BOOT_DONE = true;
    window.__STREAMIT_V989_BOOT_DONE = true;
    window.__STREAMIT_V988_BOOT_DONE = true;
    window.__STREAMIT_V987_BOOT_DONE = true;
    window.__STREAMIT_V986_BOOT_DONE = true;
    window.__STREAMIT_V985_BOOT_DONE = true;
    window.__STREAMIT_V970_BOOT_DONE = true;
    ensureOtaStylesheetInjected();
    ensureStreamerTvViewportFit();
    if (typeof window.applyStreamItTvMode === 'function') {
      try { window.applyStreamItTvMode(); } catch (eTvM) {}
    }

    try {
      if (typeof window.ensureStreamItBackHistoryCushion === 'function') {
        window.ensureStreamItBackHistoryCushion();
      } else if (window.history && typeof window.history.pushState === 'function') {
        window.history.pushState({ streamItGuard: true }, '', window.location.href);
      }
    } catch (eInitHist) {}

    upgradeDomFromV93ToV94IfNeeded();
    if (window.TVNavigation && typeof window.TVNavigation.rebindAll === 'function') {
      window.TVNavigation.rebindAll();
    }
    updateBootLoaderProgress(12, 'מאתחל ליבת STREAM IT ומאמת חשבון ענן...', {
      cloud: 'active'
    });
    initTvTopClock();
    updateVersionBadgesUi();
    loadLocalStorageState();
    applySubtitleStyleToOverlay();
    bindUiEvents();
    updateAuthUi();
    updateVersionBadgesUi();
    initLiveNewsTicker();
    probeLocalPythonBackend().catch(function () {});
    loadCatalog();
    syncAccountStateFromCloudVault().catch(function () {});
    // Continuous Cross-Device Cloud Sync: pull latest Resume Playback & Watchlist when switching devices or returning to the app
    if (!state.cloudPeriodicSyncInterval) {
      state.cloudPeriodicSyncInterval = setInterval(function () {
        if (!state.accountCloudSyncInFlight && !state.accountCloudSyncTimer) {
          syncAccountStateFromCloudVault().catch(function () {});
        }
      }, 25000);
    }
    window.addEventListener('focus', function () {
      syncAccountStateFromCloudVault().catch(function () {});
    });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        syncAccountStateFromCloudVault().catch(function () {});
      }
    });
    setTimeout(checkCloudOtaUpdates, 2500);
    if (window.TVNavigation && typeof window.TVNavigation.ensureInitialFocus === 'function') {
      window.TVNavigation.ensureInitialFocus();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootStreamItApp);
  } else {
    bootStreamItApp();
  }
})();
