/*
 * app.js — page bootstrap and view wiring for the UCAT study site.
 *
 * Wires six areas (Home, Learn, Practice, Mocks, Progress, Reference) to the
 * engine modules and the production data on window.UCAT_DATA. No fetch, no CDN,
 * works over file://.
 *
 * Load order on the page: loader.js -> data scripts (data/manifest.js order) ->
 * engine modules (engine, interactions, calculator, timer, scoring, mock,
 * progress, nav) -> this file. Runs after DOMContentLoaded.
 *
 * This file renders chrome and content; it never re-implements engine logic:
 *   - MCQ render via UCATEngine; non-MCQ via UCATInteractions.render
 *   - mocks resolve/score via UCATMock + UCATScoring; timers via UCATTimer;
 *     calculator via UCATCalculator; progress via UCATProgress; nav/shortcuts
 *     via UCATNav.
 */
(function (root) {
  "use strict";

  var SECTION_ORDER = ["VR", "DM", "QR", "SJ"];
  var SECTION_NAMES = {
    VR: "Verbal Reasoning", DM: "Decision Making",
    QR: "Quantitative Reasoning", SJ: "Situational Judgement"
  };
  var TYPE_LABELS = {
    tfct: "True / False / Can't Tell", bestAnswer: "Best answer",
    syllogism: "Syllogism", logicPuzzle: "Logic puzzle", venn: "Venn / sets",
    probability: "Probability", evalArgument: "Evaluating argument",
    interpretInfo: "Interpreting information", qrData: "Data / calculation",
    sjAppropriate: "Appropriateness", sjImportant: "Importance", sjMostLeast: "Most / least"
  };
  var CALC_SECTIONS = { DM: true, QR: true };

  var progressStore = null;
  var navCtl = null;
  var calculator = null;

  function byId(id) { return document.getElementById(id); }
  var E = (root.UCATEngine && root.UCATEngine._el) ? root.UCATEngine._el : basicEl;

  function basicEl(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) {
      if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }
  function clear(node) { if (node) node.innerHTML = ""; }

  // Render any question by interaction, recording the attempt to progress.
  function renderItem(host, question, opts) {
    opts = opts || {};
    var userOnSubmit = opts.onSubmit;
    opts.onSubmit = function (result, q) {
      if (progressStore) progressStore.recordAttempt(q, result);
      if (typeof userOnSubmit === "function") userOnSubmit(result, q);
    };
    return root.UCATInteractions.render(host, question, opts);
  }

  /* ====================================================================== *
   * Bootstrap                                                              *
   * ====================================================================== */
  function start() {
    var DATA = root.UCAT_DATA;
    if (!DATA || typeof DATA.assertBuckets !== "function") {
      (root.console || {}).error("[UCAT] window.UCAT_DATA missing — loader.js did not run.");
      return;
    }
    DATA.assertBuckets();

    calculator = root.UCATCalculator ? root.UCATCalculator.create() : null;

    navCtl = root.UCATNav.injectNav("#site-header", onNavigate);

    root.UCATProgress.init(function (store) {
      progressStore = store;
      reflectStorageStatus(store);

      renderHome();
      renderLearn();
      renderReference();
      wirePracticeControls();
      wireMocks();
      wireProgressControls();
      wireSubtabs();

      navCtl.activate(root.UCATNav.viewFromHash(), { updateHash: false, focus: false });
    });
  }

  function onNavigate(viewId) {
    if (viewId === "progress") renderProgress();
    // Tear down the calculator only when leaving both Mocks and Practice (the two
    // sections that can mount it). Leaving to any other view unmounts it cleanly.
    var calcViews = { mocks: true, practice: true };
    if (!calcViews[viewId] && calculator && calculator.isMounted()) calculator.unmount();
  }

  function reflectStorageStatus(store) {
    var el = byId("storage-status");
    if (!el) return;
    el.textContent = "Storage backend: " + store.backendKind +
      (store.isReloadConfirmed ? " (progress persists across reloads)."
        : " (reload-persistence unconfirmed — use Export to be safe).");
  }

  /* ====================================================================== *
   * HOME / ORIENTATION                                                     *
   * ====================================================================== */
  function renderHome() {
    var DATA = root.UCAT_DATA;
    var o = DATA.orientation || {};

    var ov = byId("home-overview");
    if (ov) { clear(ov); ov.appendChild(E("p", { text: o.overview || "" })); }

    var fmt = byId("home-format");
    if (fmt && o.format) {
      clear(fmt);
      var table = E("table", { class: "bands-table" });
      table.appendChild(E("caption", { text: "The four sections, in test order" }));
      table.appendChild(E("thead", {}, [E("tr", {}, [
        E("th", { scope: "col", text: "Section" }),
        E("th", { scope: "col", text: "Questions" }),
        E("th", { scope: "col", text: "Time" }),
        E("th", { scope: "col", text: "Calculator" })
      ])]));
      var tb = E("tbody");
      (o.format.sections || []).forEach(function (s) {
        tb.appendChild(E("tr", {}, [
          E("td", {}, [E("strong", { text: s.name }), E("p", { class: "small muted", text: s.note })]),
          E("td", { text: String(s.questions) }),
          E("td", { text: s.minutes + " min" }),
          E("td", { text: s.calculator ? "Yes" : "No" })
        ]));
      });
      table.appendChild(tb);
      fmt.appendChild(table);
      if (o.format.negativeMarkingNote) fmt.appendChild(E("p", { class: "muted small", text: o.format.negativeMarkingNote }));
    }

    var note = byId("home-source-note");
    if (note) note.textContent = o._sourceNote || "";

    // Diagnostic: one VR seed item with its passage.
    var host = byId("home-diagnostic");
    if (host) {
      var q = (DATA.questions || []).filter(function (x) { return x.section === "VR" && x.interaction === "mcq"; })[0];
      var passage = q ? (DATA.passages || []).filter(function (p) { return p.id === q.passageId; })[0] : null;
      if (!q) host.textContent = "No diagnostic question available.";
      else renderItem(host, q, {
        passage: passage, index: 1,
        onSubmit: function (result) {
          var rec = byId("diagnostic-recommendation");
          if (rec) {
            rec.hidden = false;
            rec.textContent = result.correct
              ? "Nice start. Recommended next step: drill a mix of types in Practice, then sit the Diagnostic Mini-Mock."
              : "Good first attempt. Recommended next step: open the Learn orientation for this section, then return to Practice.";
          }
        }
      });
    }
  }

  /* ====================================================================== *
   * LEARN — one orientation lesson per section                            *
   * ====================================================================== */
  function renderLearn() {
    var DATA = root.UCAT_DATA;
    var lessons = DATA.lessons || [];
    var indexHost = byId("lesson-index");
    var detailHost = byId("lesson-detail");
    if (!indexHost || !detailHost) return;

    clear(indexHost);
    SECTION_ORDER.forEach(function (code) {
      var inSec = lessons.filter(function (l) { return l.section === code; });
      if (!inSec.length) return;
      indexHost.appendChild(E("h3", { class: "cluster-heading", text: SECTION_NAMES[code] }));
      var ul = E("ul", { class: "lesson-links" });
      inSec.forEach(function (l) {
        var btn = E("button", { type: "button", class: "lesson-link", "data-lesson-id": l.id, text: l.title });
        btn.addEventListener("click", function () { openLesson(l.id); });
        ul.appendChild(E("li", {}, [btn]));
      });
      indexHost.appendChild(ul);
    });

    if (lessons[0]) openLesson(lessons[0].id, { focus: false });
  }

  function openLesson(lessonId, opts) {
    opts = opts || {};
    var DATA = root.UCAT_DATA;
    var lesson = (DATA.lessons || []).filter(function (l) { return l.id === lessonId; })[0];
    var detailHost = byId("lesson-detail");
    if (!lesson || !detailHost) return;

    var links = document.querySelectorAll(".lesson-link");
    for (var i = 0; i < links.length; i++) {
      var on = links[i].getAttribute("data-lesson-id") === lessonId;
      if (on) links[i].setAttribute("aria-current", "true");
      else links[i].removeAttribute("aria-current");
    }

    clear(detailHost);
    var article = E("article", { class: "lesson-article" });
    article.appendChild(E("p", { class: "lesson-cluster-tag", text: SECTION_NAMES[lesson.section] || lesson.section }));
    article.appendChild(E("h3", { class: "lesson-title", text: lesson.title }));
    article.appendChild(E("div", { class: "rich", html: lesson.html }));
    if (lesson.skillTags && lesson.skillTags.length) {
      article.appendChild(E("p", { class: "small muted", text: "Skills: " + lesson.skillTags.join(", ") }));
    }
    detailHost.appendChild(article);

    if (progressStore) progressStore.recordLessonView(lessonId);
    if (opts.focus !== false) {
      try { var t = detailHost.querySelector(".lesson-title"); t.setAttribute("tabindex", "-1"); t.focus(); } catch (e) {}
    }
  }

  /* ====================================================================== *
   * PRACTICE — drills (filter by section + type + difficulty)             *
   * ====================================================================== */
  function wirePracticeControls() {
    var form = byId("practice-filters");
    var secSel = byId("filter-section");
    var typeSel = byId("filter-type");
    if (!form || !secSel || !typeSel) return;

    function refreshTypes() {
      clear(typeSel);
      typeSel.appendChild(E("option", { value: "all", text: "All types" }));
      var DATA = root.UCAT_DATA;
      var sec = secSel.value;
      var types = {};
      (DATA.questions || []).forEach(function (q) {
        if (sec === "all" || q.section === sec) types[q.type] = true;
      });
      Object.keys(types).forEach(function (t) {
        typeSel.appendChild(E("option", { value: t, text: TYPE_LABELS[t] || t }));
      });
    }
    secSel.addEventListener("change", function () {
      refreshTypes();
      // Calculator availability follows the chosen section.
      reflectCalcForSection(secSel.value);
    });
    refreshTypes();
    reflectCalcForSection(secSel.value);

    // Wire the Practice calculator toggle button. The button is always present in
    // the DOM (just hidden for VR/SJ); mount happens in reflectCalcForSection when
    // a calc-allowed section is selected, then the button shows/hides the panel.
    var calcToggleBtn = byId("practice-calc-toggle");
    if (calcToggleBtn && calculator) {
      calcToggleBtn.addEventListener("click", function () {
        if (!calculator.isMounted()) calculator.mount("#practice");
        calculator.toggle();
      });
    }

    form.addEventListener("submit", function (e) { e.preventDefault(); runDrill(); });
  }

  // Mount/unmount the floating calculator into the Practice panel for DM/QR.
  function reflectCalcForSection(sec) {
    var calcBtn = byId("practice-calc-toggle");
    var allowed = sec === "all" ? true : !!CALC_SECTIONS[sec];
    if (calcBtn) calcBtn.hidden = !allowed;
    if (!calculator) return;
    if (allowed) {
      if (!calculator.isMounted()) calculator.mount("#practice");
    } else if (calculator.isMounted()) {
      calculator.unmount();
    }
  }

  function runDrill() {
    var DATA = root.UCAT_DATA;
    var sec = byId("filter-section").value;
    var type = byId("filter-type").value;
    var diff = byId("filter-difficulty").value;
    var statusEl = byId("practice-status");
    var host = byId("practice-questions");
    clear(host);

    var passagesById = {}; (DATA.passages || []).forEach(function (p) { passagesById[p.id] = p; });
    var scenariosById = {}; (DATA.scenarios || []).forEach(function (s) { scenariosById[s.id] = s; });

    var pool = (DATA.questions || []).filter(function (q) {
      return (sec === "all" || q.section === sec) &&
        (type === "all" || q.type === type) &&
        (diff === "all" || q.difficulty === diff);
    });

    if (!pool.length) {
      statusEl.textContent = "No questions match that filter. Try a different section, type, or difficulty.";
      return;
    }

    statusEl.textContent = "Showing " + pool.length + " matching question" + (pool.length === 1 ? "" : "s") +
      (sec === "all" ? "" : " · " + SECTION_NAMES[sec]) +
      (type === "all" ? "" : " · " + (TYPE_LABELS[type] || type)) +
      (diff === "all" ? "" : " · " + diff) + ".";

    pool.forEach(function (q, idx) {
      var block = E("div", { class: "qb-item" });
      host.appendChild(block);
      var scenario = q.scenarioId ? scenariosById[q.scenarioId] : null;
      if (scenario) block.appendChild(buildScenarioPanel(scenario));
      renderItem(block, q, {
        passage: q.passageId ? passagesById[q.passageId] : null,
        index: idx + 1,
        sectionLabel: SECTION_NAMES[q.section]
      });
    });
  }

  function buildScenarioPanel(scenario) {
    return E("div", { class: "passage-panel scenario-panel", "aria-label": "Scenario" }, [
      E("h3", { class: "passage-title", text: "Scenario" }),
      E("div", { class: "passage-genre", text: "Original practice scenario — written to UCAT 2026 format" }),
      E("p", { class: "passage-body", text: scenario.context })
    ]);
  }

  /* ====================================================================== *
   * MOCKS — list mocks, run the 4-section timed runner, estimated report   *
   * ====================================================================== */
  var mockState = null;

  function wireMocks() { renderMockList(); }

  function renderMockList() {
    var DATA = root.UCAT_DATA;
    var host = byId("mock-list");
    if (!host) return;
    clear(host);
    var mocks = DATA.mocks || [];
    if (!mocks.length) { host.textContent = "No mocks loaded."; return; }

    mocks.forEach(function (mock) {
      var resolved = root.UCATMock.resolveMock(mock);
      var counts = SECTION_ORDER.map(function (c) { return c + " " + ((resolved && resolved.sections[c]) ? resolved.sections[c].length : 0); }).join(" · ");
      var card = E("div", { class: "mock-card" }, [
        E("div", { class: "mock-card-main" }, [
          E("h3", { text: mock.name || mock.id }),
          E("p", { class: "muted small", text: (mock.sample ? "Sample mock · " : "") + counts })
        ])
      ]);
      var btn = E("button", { type: "button", class: "btn btn-primary", text: "Start mock" });
      btn.addEventListener("click", function () { startMock(mock); });
      card.appendChild(btn);
      host.appendChild(card);
    });
  }

  function startMock(mock) {
    var resolved = root.UCATMock.resolveMock(mock);
    if (!resolved) return;

    if (mockState && mockState.timer) mockState.timer.reset();
    if (mockState && mockState.unbindKeys) mockState.unbindKeys();

    mockState = {
      mock: mock,
      resolved: resolved,
      earnedById: {},
      answeredById: {},
      phaseIndex: 0,            // index into SECTION_ORDER
      timer: null,
      flags: root.UCATNav.createFlagModel(),
      controllers: [],         // per-question controllers in the current section
      cursor: 0,               // focused question index in the current section
      unbindKeys: null
    };

    byId("mock-list").hidden = true;
    var runner = byId("mock-runner");
    runner.hidden = false;
    byId("mock-runner-title").textContent = mock.name || mock.id;
    clear(byId("mock-report"));

    byId("mock-quit").onclick = quitMock;

    // Keyboard shortcuts for the whole run.
    mockState.unbindKeys = root.UCATNav.bindMockShortcuts({
      onNext: function () { moveCursor(1); },
      onPrev: function () { moveCursor(-1); },
      onFlag: function () { toggleFlagAtCursor(); },
      onCalc: function () { if (calculator) calculator.toggle(); },
      onSelectOption: function (idx) { selectOptionAtCursor(idx); }
    });

    startSection(0);
    var title = byId("mock-runner-title");
    if (title) { title.setAttribute("tabindex", "-1"); try { title.focus(); } catch (e) {} }
  }

  function startSection(phaseIndex) {
    mockState.phaseIndex = phaseIndex;
    var code = SECTION_ORDER[phaseIndex];
    var DATA = root.UCAT_DATA;
    var questions = mockState.resolved.sections[code] || [];
    mockState.controllers = [];
    mockState.cursor = 0;
    mockState.flags.clear();

    var phaseLabel = byId("mock-phase-label");
    phaseLabel.textContent = SECTION_NAMES[code] + " — " + questions.length + " question" +
      (questions.length === 1 ? "" : "s") + " · " + (root.UCATTimer.SECTION_SECONDS[code] / 60) +
      " min · " + (CALC_SECTIONS[code] ? "calculator available (Alt+C)." : "no calculator.");

    // Calculator only for DM/QR.
    if (calculator) {
      if (CALC_SECTIONS[code]) {
        if (!calculator.isMounted()) calculator.mount("#mock-runner");
      } else if (calculator.isMounted()) {
        calculator.unmount();
      }
    }
    var calcBtn = byId("mock-calc-toggle");
    if (calcBtn) {
      calcBtn.hidden = !CALC_SECTIONS[code];
      // Wire the toggle button once per section start (replace any prior handler
      // by cloning the node, then re-attaching a fresh listener).
      var newCalcBtn = calcBtn.cloneNode(true);
      calcBtn.parentNode.replaceChild(newCalcBtn, calcBtn);
      newCalcBtn.addEventListener("click", function () {
        if (calculator) {
          if (!calculator.isMounted()) calculator.mount("#mock-runner");
          calculator.toggle();
        }
      });
    }

    var qHost = byId("mock-questions");
    qHost.hidden = false;
    clear(qHost);

    var passagesById = mockState.resolved.passagesById;
    var scenariosById = mockState.resolved.scenariosById;

    questions.forEach(function (q, i) {
      var block = E("div", { class: "qb-item", "data-q-index": String(i) });
      qHost.appendChild(block);

      // Flag button per question.
      var flagBtn = E("button", { type: "button", class: "btn flag-btn", "aria-pressed": "false", text: "Flag for review" });
      flagBtn.addEventListener("click", function () {
        var on = mockState.flags.toggle(q.id);
        flagBtn.setAttribute("aria-pressed", on ? "true" : "false");
        flagBtn.classList.toggle("is-flagged", on);
        flagBtn.textContent = on ? "Flagged ✓" : "Flag for review";
      });
      block.appendChild(flagBtn);

      var qMount = E("div", {});
      block.appendChild(qMount);
      if (q.scenarioId && scenariosById[q.scenarioId]) qMount.appendChild(buildScenarioPanel(scenariosById[q.scenarioId]));

      var ctl = renderItem(qMount, q, {
        passage: q.passageId ? passagesById[q.passageId] : null,
        index: i + 1,
        sectionLabel: SECTION_NAMES[code],
        onSubmit: function (result) {
          mockState.earnedById[q.id] = result.earned;
          mockState.answeredById[q.id] = true;
        }
      });
      mockState.controllers.push({ ctl: ctl, id: q.id, block: block, flagBtn: flagBtn });
    });

    var endBtn = E("button", {
      type: "button", class: "btn btn-primary section-end-btn", id: "mock-end-section",
      text: phaseIndex < SECTION_ORDER.length - 1 ? "End section & continue" : "End section & see estimated score"
    });
    endBtn.addEventListener("click", function () { endSection(); });
    qHost.appendChild(endBtn);

    // Timer (auto-submit -> end section). Mock mode: no pause; yellow under 5:00.
    var timerDisplay = byId("mock-timer");
    mockState.timer = root.UCATTimer.create({
      section: code,
      allowPause: false,
      onTick: function (rem, str, isWarn) {
        timerDisplay.textContent = SECTION_NAMES[code] + ": " + str;
        timerDisplay.classList.toggle("is-warn", !!isWarn);
      },
      onExpire: function () { endSection(true); }
    });
    mockState.timer.start();
    highlightCursor();
  }

  function endSection(auto) {
    if (!mockState) return;
    if (mockState.timer) mockState.timer.reset();

    // Warn about flagged/incomplete before leaving (skip when auto-expired).
    var code = SECTION_ORDER[mockState.phaseIndex];
    var ids = (mockState.resolved.sections[code] || []).map(function (q) { return q.id; });
    var pend = mockState.flags.pending(ids, function (id) { return !!mockState.answeredById[id]; });
    if (!auto && (pend.flagged.length || pend.incomplete.length)) {
      var msg = "Before ending " + SECTION_NAMES[code] + ":\n" +
        pend.incomplete.length + " unanswered, " + pend.flagged.length + " flagged.\nEnd the section anyway?";
      if (root.confirm && !root.confirm(msg)) { mockState.timer.start(); return; }
    }

    var next = mockState.phaseIndex + 1;
    if (next < SECTION_ORDER.length) {
      startSection(next);
    } else {
      finishMock();
    }
  }

  function finishMock() {
    var timerDisplay = byId("mock-timer");
    if (timerDisplay) { timerDisplay.textContent = "Mock complete"; timerDisplay.classList.remove("is-warn"); }
    byId("mock-questions").hidden = true;
    if (calculator && calculator.isMounted()) calculator.unmount();
    if (mockState.unbindKeys) { mockState.unbindKeys(); mockState.unbindKeys = null; }

    var raw = root.UCATMock.tallyRaw(mockState.resolved, mockState.earnedById);
    var report = root.UCATScoring.scoreMock(raw);
    if (progressStore) progressStore.recordMockScore(mockState.mock.id, report);

    var reportHost = byId("mock-report");
    clear(reportHost);
    reportHost.appendChild(root.UCATMock.buildScoreReport(report));
    reportHost.appendChild(E("p", { class: "muted", text: "Scroll up to review every question with its rationale and worked solution, or quit to return to the mock list." }));
    reportHost.scrollIntoView ? reportHost.scrollIntoView({ block: "start" }) : null;
  }

  function quitMock() {
    if (mockState && mockState.timer) mockState.timer.reset();
    if (mockState && mockState.unbindKeys) mockState.unbindKeys();
    if (calculator && calculator.isMounted()) calculator.unmount();
    mockState = null;
    byId("mock-runner").hidden = true;
    byId("mock-list").hidden = false;
    clear(byId("mock-questions"));
    clear(byId("mock-report"));
    var t = byId("mock-timer"); if (t) { t.textContent = ""; t.classList.remove("is-warn"); }
  }

  /* ---- mock cursor + keyboard helpers ----------------------------------- */
  function highlightCursor() {
    if (!mockState) return;
    mockState.controllers.forEach(function (c, i) {
      c.block.classList.toggle("is-cursor", i === mockState.cursor);
    });
    var cur = mockState.controllers[mockState.cursor];
    if (cur && cur.block.scrollIntoView) cur.block.scrollIntoView({ block: "nearest" });
  }
  function moveCursor(delta) {
    if (!mockState || !mockState.controllers.length) return;
    mockState.cursor = Math.max(0, Math.min(mockState.controllers.length - 1, mockState.cursor + delta));
    highlightCursor();
  }
  function toggleFlagAtCursor() {
    if (!mockState) return;
    var cur = mockState.controllers[mockState.cursor];
    if (cur && cur.flagBtn) cur.flagBtn.click();
  }
  function selectOptionAtCursor(idx) {
    if (!mockState) return;
    var cur = mockState.controllers[mockState.cursor];
    if (cur && cur.ctl && cur.ctl._choose) {
      try { cur.ctl._choose(idx); } catch (e) { /* interactions with multi-arg _choose ignore single idx */ }
    }
  }

  /* ====================================================================== *
   * PROGRESS — estimated dashboard (recomputed each time it is shown)      *
   * ====================================================================== */
  function renderProgress() {
    if (!progressStore) return;
    var st = progressStore.getState();

    var overall = byId("progress-overall");
    if (overall) {
      clear(overall);
      var attemptIds = Object.keys(st.attempts || {});
      var totalEarned = 0, totalMarks = 0;
      attemptIds.forEach(function (k) { totalEarned += st.attempts[k].earned; totalMarks += st.attempts[k].marks; });
      var pct = totalMarks ? Math.round((totalEarned / totalMarks) * 100) : 0;
      overall.appendChild(E("ul", { class: "facts-list" }, [
        E("li", {}, [E("strong", { text: String(attemptIds.length) }), document.createTextNode(" questions attempted")]),
        E("li", {}, [E("strong", { text: totalEarned + " / " + totalMarks }), document.createTextNode(" marks earned (" + pct + "%)")]),
        E("li", {}, [E("strong", { text: String((st.mockScores || []).length) }), document.createTextNode(" mock" + ((st.mockScores || []).length === 1 ? "" : "s") + " completed")])
      ]));
      if (!attemptIds.length) overall.appendChild(E("p", { class: "muted", text: "No attempts yet — try a drill in Practice." }));
    }

    // Estimated scaled score by section (live, from accumulated marks).
    var bySec = byId("progress-bysection");
    if (bySec) {
      clear(bySec);
      var stats = st.sectionStats || {};
      var anyData = SECTION_ORDER.some(function (c) { return stats[c] && stats[c].marks; });
      if (!anyData) {
        bySec.appendChild(E("p", { class: "muted", text: "No per-section data yet. Drills and mock questions both feed this." }));
      } else {
        var t = E("table", { class: "bands-table" });
        t.appendChild(E("caption", { text: "Estimated section performance (all attempts so far)" }));
        t.appendChild(E("thead", {}, [E("tr", {}, [
          E("th", { scope: "col", text: "Section" }),
          E("th", { scope: "col", text: "Marks" }),
          E("th", { scope: "col", text: "Estimated" })
        ])]));
        var tb = E("tbody");
        SECTION_ORDER.forEach(function (code) {
          var s = stats[code];
          if (!s || !s.marks) return;
          var est;
          if (code === "SJ") {
            var b = root.UCATScoring.sjBandEstimate(s.earned, s.marks);
            est = b ? b.label : "—";
          } else {
            var sc = root.UCATScoring.scaledEstimate(s.earned, s.marks);
            est = sc === null ? "—" : sc + " / 900 (est.)";
          }
          tb.appendChild(E("tr", {}, [
            E("td", {}, [E("strong", { text: SECTION_NAMES[code] })]),
            E("td", { text: s.earned + " / " + s.marks }),
            E("td", { text: est })
          ]));
        });
        t.appendChild(tb);
        bySec.appendChild(t);
        bySec.appendChild(E("p", { class: "muted small", text: "All scaled scores and bands are estimates from a fixed approximation — not official results." }));
      }
    }

    // Mock history.
    var mocksEl = byId("progress-mocks");
    if (mocksEl) {
      clear(mocksEl);
      var scores = (st.mockScores || []).slice();
      if (!scores.length) mocksEl.appendChild(E("p", { class: "muted", text: "No mocks taken yet." }));
      else {
        var mt = E("table", { class: "bands-table" });
        mt.appendChild(E("thead", {}, [E("tr", {}, [
          E("th", { scope: "col", text: "Mock" }),
          E("th", { scope: "col", text: "Est. total" }),
          E("th", { scope: "col", text: "Est. SJ band" }),
          E("th", { scope: "col", text: "When" })
        ])]));
        var mtb = E("tbody");
        scores.forEach(function (s) {
          mtb.appendChild(E("tr", {}, [
            E("td", { text: s.mockId }),
            E("td", { text: (s.totalScaledEst === null ? "—" : s.totalScaledEst + " / 2700") }),
            E("td", { text: (s.sjBandEst === null ? "—" : "Band " + s.sjBandEst) }),
            E("td", { class: "small muted", text: new Date(s.ts).toLocaleDateString() })
          ]));
        });
        mt.appendChild(mtb);
        mocksEl.appendChild(mt);
      }
    }
  }

  function wireProgressControls() {
    var exportBtn = byId("export-progress");
    var importInput = byId("import-progress");
    var resetBtn = byId("reset-progress");

    if (exportBtn) exportBtn.addEventListener("click", function () {
      if (progressStore) progressStore.downloadExport("ucat-progress.json");
    });
    if (importInput) importInput.addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file || !progressStore) return;
      var reader = new FileReader();
      reader.onload = function () {
        var ok = progressStore.importJSON(String(reader.result));
        var msg = byId("import-status");
        if (msg) msg.textContent = ok ? "Progress imported." : "Import failed — file was not valid progress JSON.";
        renderProgress();
      };
      reader.readAsText(file);
    });
    if (resetBtn) resetBtn.addEventListener("click", function () {
      if (progressStore) progressStore.reset();
      renderProgress();
    });
  }

  /* ====================================================================== *
   * REFERENCE — scoring explainer, glossary (searchable), FAQ             *
   * ====================================================================== */
  function renderReference() {
    renderScoring();
    renderGlossary();
    renderFaq();
  }

  function renderScoring() {
    var DATA = root.UCAT_DATA;
    var host = byId("scoring-content");
    if (!host) return;
    var s = DATA.scoring || {};
    clear(host);
    host.appendChild(E("h3", { text: s.headline || "Scoring" }));
    host.appendChild(E("p", { class: "honesty-note", text: s.estimateDisclaimer || "" }));
    host.appendChild(E("p", { text: s.official || "" }));
    host.appendChild(E("h4", { text: "Estimated cognitive scaling (this site)" }));
    host.appendChild(E("p", { text: s.cognitiveMapping || "" }));
    host.appendChild(E("h4", { text: "Estimated SJ bands (this site)" }));
    var t = E("table", { class: "bands-table" });
    t.appendChild(E("thead", {}, [E("tr", {}, [
      E("th", { scope: "col", text: "Band (estimated)" }),
      E("th", { scope: "col", text: "Rule" }),
      E("th", { scope: "col", text: "Meaning" })
    ])]));
    var tb = E("tbody");
    (s.sjMapping || []).forEach(function (row) {
      tb.appendChild(E("tr", {}, [
        E("td", {}, [E("strong", { text: row.band })]),
        E("td", { text: row.rule }),
        E("td", { class: "small", text: row.meaning })
      ]));
    });
    t.appendChild(tb);
    host.appendChild(t);
    if (s.noPastPapers) host.appendChild(E("p", { class: "honesty-note", text: s.noPastPapers }));
    if (s.sourceNote) host.appendChild(E("p", { class: "muted small", text: s.sourceNote }));
  }

  function renderGlossary() {
    var DATA = root.UCAT_DATA;
    var list = byId("glossary-list");
    var search = byId("glossary-search");
    var countEl = byId("glossary-count");
    if (!list) return;
    var entries = (DATA.glossary || []).slice().sort(function (a, b) {
      return a.term.toLowerCase() < b.term.toLowerCase() ? -1 : 1;
    });
    function render(q) {
      q = (q || "").trim().toLowerCase();
      clear(list);
      var shown = 0;
      entries.forEach(function (e) {
        if (q && e.term.toLowerCase().indexOf(q) === -1 && e.definition.toLowerCase().indexOf(q) === -1) return;
        shown += 1;
        list.appendChild(E("dt", { text: e.term }));
        list.appendChild(E("dd", { text: e.definition }));
      });
      if (countEl) countEl.textContent = shown + " of " + entries.length + " term" + (entries.length === 1 ? "" : "s") + (q ? " matching \"" + q + "\"" : "") + ".";
      if (!shown) list.appendChild(E("dd", { class: "muted", text: "No terms match that search." }));
    }
    if (search) search.addEventListener("input", function () { render(search.value); });
    render("");
  }

  function renderFaq() {
    var DATA = root.UCAT_DATA;
    var host = byId("faq-list");
    if (!host) return;
    clear(host);
    (DATA.faq || []).forEach(function (f) {
      var details = E("details", { class: "faq-item" });
      details.appendChild(E("summary", {}, [E("strong", { text: f.question })]));
      details.appendChild(E("p", { text: f.answer }));
      host.appendChild(details);
    });
  }

  /* ====================================================================== *
   * Sub-tabs (Reference)                                                   *
   * ====================================================================== */
  function wireSubtabs() { setupSubtabGroup("data-ref-tab", "data-ref-panel"); }

  function setupSubtabGroup(tabAttr, panelAttr) {
    var tabs = document.querySelectorAll("[" + tabAttr + "]");
    if (!tabs.length) return;
    function activate(key) {
      for (var i = 0; i < tabs.length; i++) {
        tabs[i].setAttribute("aria-selected", tabs[i].getAttribute(tabAttr) === key ? "true" : "false");
      }
      var panels = document.querySelectorAll("[" + panelAttr + "]");
      for (var j = 0; j < panels.length; j++) {
        panels[j].hidden = panels[j].getAttribute(panelAttr) !== key;
      }
    }
    for (var k = 0; k < tabs.length; k++) {
      (function (tab) { tab.addEventListener("click", function () { activate(tab.getAttribute(tabAttr)); }); })(tabs[k]);
    }
  }

  /* ====================================================================== */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})(typeof window !== "undefined" ? window : this);
