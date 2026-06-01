/*
 * timer.js — per-section countdown with start / pause / auto-submit-on-zero and
 * a "warning" state under 5:00.
 *
 * UCAT section durations (exact): VR 22:00, DM 37:00, QR 26:00, SJ 26:00.
 *   - Sections are independent timers.
 *   - Under 5:00 remaining, onWarn fires (UI turns the display yellow).
 *   - On reaching 00:00 it auto-locks the section (fires onExpire).
 *   - Pausing is allowed in practice mode; mock mode passes { allowPause:false }.
 *
 * No dependencies; works over file://. Exposes window.UCATTimer.
 * Uses Date.now() deltas (not naive tick counting) so it stays accurate even if
 * the tab is throttled, and is unit-testable by injecting a `now` function.
 */
(function (root) {
  "use strict";

  // Exact UCAT 2026 section durations, in seconds.
  var SECTION_SECONDS = {
    VR: 22 * 60,
    DM: 37 * 60,
    QR: 26 * 60,
    SJ: 26 * 60
  };

  var WARN_SECONDS = 5 * 60; // turn yellow under 5:00

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /** format seconds -> "MM:SS" (or "H:MM:SS" if >= 1h). */
  function format(totalSeconds) {
    totalSeconds = Math.max(0, Math.floor(totalSeconds));
    var h = Math.floor(totalSeconds / 3600);
    var m = Math.floor((totalSeconds % 3600) / 60);
    var s = totalSeconds % 60;
    return h > 0 ? h + ":" + pad(m) + ":" + pad(s) : pad(m) + ":" + pad(s);
  }

  /**
   * createTimer
   * @param {Object} opts
   *   @param {String} [opts.section]      "VR"|"DM"|"QR"|"SJ" -> default duration
   *   @param {Number} [opts.seconds]      explicit duration (overrides section)
   *   @param {Boolean} [opts.allowPause]  default true; mock mode sets false
   *   @param {Number} [opts.warnSeconds]  warn threshold (default 300)
   *   @param {Function} [opts.onTick]     (remainingSeconds, formattedString, isWarn)
   *   @param {Function} [opts.onWarn]     called ONCE when remaining first drops below warn
   *   @param {Function} [opts.onExpire]   called once when remaining hits 0
   *   @param {Function} [opts.now]        injectable clock (default Date.now)
   *   @param {Function} [opts.setInterval] injectable (default root.setInterval)
   *   @param {Function} [opts.clearInterval] injectable
   */
  function createTimer(opts) {
    opts = opts || {};
    var total = typeof opts.seconds === "number"
      ? opts.seconds
      : (SECTION_SECONDS[opts.section] || 0);
    var allowPause = opts.allowPause !== false;
    var warnAt = typeof opts.warnSeconds === "number" ? opts.warnSeconds : WARN_SECONDS;
    var now = opts.now || function () { return Date.now(); };
    var setIntervalFn = opts.setInterval || root.setInterval.bind(root);
    var clearIntervalFn = opts.clearInterval || root.clearInterval.bind(root);

    var remaining = total;
    var endAt = null;
    var handle = null;
    var running = false;
    var expired = false;
    var warned = false;

    function currentRemaining() {
      if (!running || endAt === null) return remaining;
      return Math.max(0, (endAt - now()) / 1000);
    }

    function emitTick() {
      var rem = currentRemaining();
      var isWarn = rem > 0 && rem <= warnAt;
      if (isWarn && !warned) {
        warned = true;
        if (typeof opts.onWarn === "function") opts.onWarn();
      }
      if (typeof opts.onTick === "function") opts.onTick(rem, format(rem), isWarn);
      if (rem <= 0 && !expired) {
        expired = true;
        stopInternal();
        if (typeof opts.onExpire === "function") opts.onExpire();
      }
    }

    function stopInternal() {
      running = false;
      if (handle !== null) { clearIntervalFn(handle); handle = null; }
    }

    return {
      start: function () {
        if (running || expired) return;
        running = true;
        endAt = now() + remaining * 1000;
        emitTick();
        handle = setIntervalFn(emitTick, 250);
      },
      pause: function () {
        if (!allowPause || !running) return false;
        remaining = currentRemaining();
        endAt = null;
        stopInternal();
        emitTick();
        return true;
      },
      reset: function () {
        stopInternal();
        remaining = total;
        endAt = null;
        expired = false;
        warned = false;
        emitTick();
      },
      getRemaining: currentRemaining,
      isRunning: function () { return running; },
      isExpired: function () { return expired; },
      isWarning: function () { var r = currentRemaining(); return r > 0 && r <= warnAt; },
      canPause: function () { return allowPause; },
      _tick: emitTick
    };
  }

  root.UCATTimer = {
    create: createTimer,
    format: format,
    SECTION_SECONDS: SECTION_SECONDS,
    WARN_SECONDS: WARN_SECONDS
  };
})(typeof window !== "undefined" ? window : this);
