/*
 * progress.js — storage-abstraction layer for progress tracking.
 *
 * Ported from the LNAT study site (storage layer is unchanged by design):
 *   1. On init, feature-detect localStorage via a write -> read -> reload-probe.
 *   2. On failure, fall back to (a) IndexedDB, then (b) in-memory.
 *   3. ALWAYS provide first-class Export-to-JSON / Import controls.
 *   4. If no persistent storage over file://, show a NON-BLOCKING banner:
 *      "Progress won't survive reload in this browser — use Export."
 *
 * Adapted to the UCAT state shape: per-question earned marks, per-section raw
 * totals (for estimated scaling), estimated mock scores, lessons viewed.
 *
 * Namespace key: ucat.progress.v1 (versioned for safe migration).
 * No dependencies; works over file://. Exposes window.UCATProgress.
 */
(function (root) {
  "use strict";

  var NS = "ucat.progress.v1";
  var PROBE_KEY = "ucat.probe.v1";

  function emptyState() {
    return { version: NS, attempts: {}, sectionStats: {}, mockScores: [], lessonsViewed: {} };
  }

  /* ------------------------------------------------------------------ *
   * localStorage backend with a write->read round-trip + reload probe.
   * ------------------------------------------------------------------ */
  function tryLocalStorage() {
    var ls;
    try {
      ls = root.localStorage;
      if (!ls) return null;
      var t = "__ucat_test__" + Math.random();
      ls.setItem(t, "1");
      if (ls.getItem(t) !== "1") return null; // silent-drop engine
      ls.removeItem(t);
    } catch (e) {
      return null; // throwing engine (e.g. WebKit file:// with storage disabled)
    }

    var reloadConfirmed = false;
    try {
      if (ls.getItem(PROBE_KEY)) reloadConfirmed = true;
      else ls.setItem(PROBE_KEY, String(Date.now()));
    } catch (e) { /* ignore */ }

    return {
      kind: "localStorage",
      persistent: true,
      reloadConfirmed: reloadConfirmed,
      read: function () {
        try { var raw = ls.getItem(NS); return raw ? JSON.parse(raw) : null; }
        catch (e) { return null; }
      },
      write: function (state) {
        try { ls.setItem(NS, JSON.stringify(state)); return true; }
        catch (e) { return false; }
      },
      clear: function () {
        try { ls.removeItem(NS); return true; } catch (e) { return false; }
      }
    };
  }

  /* ------------------------------------------------------------------ *
   * IndexedDB backend — async, exposed via a cached snapshot kept in sync.
   * ------------------------------------------------------------------ */
  function tryIndexedDB(onReady) {
    var idb = root.indexedDB;
    if (!idb) { onReady(null); return; }
    var db, open;
    try { open = idb.open("ucat-progress", 1); }
    catch (e) { onReady(null); return; }

    open.onupgradeneeded = function () {
      try { open.result.createObjectStore("kv"); } catch (e) { /* ignore */ }
    };
    open.onerror = function () { onReady(null); };
    open.onsuccess = function () {
      db = open.result;
      var snapshot = null;
      try {
        var tx = db.transaction("kv", "readonly");
        var req = tx.objectStore("kv").get(NS);
        req.onsuccess = function () { snapshot = req.result || null; finish(); };
        req.onerror = function () { finish(); };
      } catch (e) { finish(); }

      function finish() {
        onReady({
          kind: "indexedDB",
          persistent: true,
          reloadConfirmed: true,
          _cache: snapshot,
          read: function () { return this._cache ? JSON.parse(JSON.stringify(this._cache)) : null; },
          write: function (state) {
            this._cache = JSON.parse(JSON.stringify(state));
            try { var tx2 = db.transaction("kv", "readwrite"); tx2.objectStore("kv").put(state, NS); return true; }
            catch (e) { return false; }
          },
          clear: function () {
            this._cache = null;
            try { var tx3 = db.transaction("kv", "readwrite"); tx3.objectStore("kv").delete(NS); return true; }
            catch (e) { return false; }
          }
        });
      }
    };
  }

  /* ------------------------------------------------------------------ *
   * In-memory backend — last resort. Never persists; banner is mandatory.
   * ------------------------------------------------------------------ */
  function memoryBackend() {
    var store = null;
    return {
      kind: "memory",
      persistent: false,
      reloadConfirmed: false,
      read: function () { return store ? JSON.parse(JSON.stringify(store)) : null; },
      write: function (state) { store = JSON.parse(JSON.stringify(state)); return true; },
      clear: function () { store = null; return true; }
    };
  }

  /* ------------------------------------------------------------------ *
   * Public store object.
   * ------------------------------------------------------------------ */
  function makeStore(backend) {
    var state = backend.read() || emptyState();
    if (state.version !== NS) state = emptyState();

    function persist() { backend.write(state); }

    var api = {
      backendKind: backend.kind,
      isPersistent: !!backend.persistent,
      isReloadConfirmed: !!backend.reloadConfirmed,

      getState: function () { return JSON.parse(JSON.stringify(state)); },

      /**
       * recordAttempt — store an item attempt and roll it into section totals.
       * @param {Object} question  the question object (section, marks)
       * @param {Object} result    { earned:Number, marks:Number } from an engine
       */
      recordAttempt: function (question, result) {
        var marks = typeof result.marks === "number" ? result.marks : (question.marks || 1);
        var earned = typeof result.earned === "number" ? result.earned : 0;
        var sec = question.section || (question.id.split("-")[0] || "").toUpperCase();
        state.attempts[question.id] = { earned: earned, marks: marks, section: sec, ts: Date.now() };
        if (!state.sectionStats[sec]) state.sectionStats[sec] = { earned: 0, marks: 0 };
        // recompute section totals from attempts to stay correct on re-answers
        recomputeSection(sec);
        persist();
        return earned;
      },

      recordMockScore: function (mockId, report) {
        state.mockScores.push({
          mockId: mockId,
          perSection: report.perSection,
          totalScaledEst: report.totalScaledEst,
          sjBandEst: report.sjBandEst,
          ts: Date.now()
        });
        persist();
      },

      recordLessonView: function (lessonId) {
        if (!state.lessonsViewed) state.lessonsViewed = {};
        state.lessonsViewed[lessonId] = Date.now();
        persist();
      },

      reset: function () {
        state = emptyState();
        backend.clear();
        persist();
      },

      exportJSON: function () { return JSON.stringify(state, null, 2); },
      downloadExport: function (filename) {
        var json = this.exportJSON();
        var uri = "data:application/json;charset=utf-8," + encodeURIComponent(json);
        var a = document.createElement("a");
        a.setAttribute("href", uri);
        a.setAttribute("download", filename || "ucat-progress.json");
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      },

      importJSON: function (jsonText) {
        try {
          var parsed = JSON.parse(jsonText);
          if (!parsed || typeof parsed !== "object") return false;
          state = {
            version: NS,
            attempts: parsed.attempts || {},
            sectionStats: parsed.sectionStats || {},
            mockScores: parsed.mockScores || [],
            lessonsViewed: parsed.lessonsViewed || {}
          };
          persist();
          return true;
        } catch (e) { return false; }
      }
    };

    // Recompute one section's raw totals from the attempts map. Uses the stored
    // `section` tag, falling back to the id prefix for legacy/imported records.
    function recomputeSection(sec) {
      var earned = 0, marks = 0;
      Object.keys(state.attempts).forEach(function (qid) {
        var a = state.attempts[qid];
        if (!a) return;
        var aSec = a.section || (qid.split("-")[0] || "").toUpperCase();
        if (aSec === sec) { earned += a.earned; marks += a.marks; }
      });
      state.sectionStats[sec] = { earned: earned, marks: marks };
    }

    return api;
  }

  /* ------------------------------------------------------------------ *
   * Non-blocking banner when persistence is not confirmed over file://.
   * ------------------------------------------------------------------ */
  var BANNER_DISMISS_KEY = "ucat.bannerDismissed.v1";

  function bannerDismissed() {
    try { return root.localStorage && root.localStorage.getItem(BANNER_DISMISS_KEY) === "1"; }
    catch (e) { return false; }
  }
  function rememberBannerDismissed() {
    try { if (root.localStorage) root.localStorage.setItem(BANNER_DISMISS_KEY, "1"); }
    catch (e) { /* ignore */ }
  }

  function showBannerIfNeeded(store) {
    if (store.isReloadConfirmed) return false;
    if (typeof document === "undefined") return false;
    if (bannerDismissed()) return false;
    if (document.getElementById("ucat-storage-banner")) return true;

    var banner = document.createElement("div");
    banner.id = "ucat-storage-banner";
    banner.className = "storage-banner";
    banner.setAttribute("role", "status");
    banner.textContent = store.isPersistent
      ? "Your progress is saved locally. If it doesn't survive a reload in this browser, use Export to keep a copy."
      : "Progress won't survive reload in this browser — use Export. (For automatic saving, open in Chrome, Edge, or Firefox.)";

    var close = document.createElement("button");
    close.type = "button";
    close.className = "storage-banner-close";
    close.setAttribute("aria-label", "Dismiss this notice");
    close.textContent = "Dismiss";
    close.addEventListener("click", function () {
      rememberBannerDismissed();
      if (banner.parentNode) banner.parentNode.removeChild(banner);
    });
    banner.appendChild(close);

    if (document.body) document.body.insertBefore(banner, document.body.firstChild);
    return true;
  }

  /* ------------------------------------------------------------------ *
   * init — pick the best backend, build the store, surface the banner.
   * ------------------------------------------------------------------ */
  function init(callback) {
    var ls = tryLocalStorage();
    if (ls) {
      var store = makeStore(ls);
      showBannerIfNeeded(store);
      callback(store);
      return;
    }
    tryIndexedDB(function (idb) {
      var backend = idb || memoryBackend();
      var s = makeStore(backend);
      showBannerIfNeeded(s);
      callback(s);
    });
  }

  root.UCATProgress = {
    init: init,
    NS: NS,
    _tryLocalStorage: tryLocalStorage,
    _memoryBackend: memoryBackend,
    _makeStore: makeStore,
    _showBannerIfNeeded: showBannerIfNeeded,
    _emptyState: emptyState
  };
})(typeof window !== "undefined" ? window : this);
