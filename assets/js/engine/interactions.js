/*
 * interactions.js — the three non-MCQ UCAT interaction renderers:
 *   - dragYesNo   (DM syllogism / interpretInfo): assign Yes or No to each
 *                 statement; scores up to 2 marks, 1 if partially correct.
 *   - ratingScale (SJ appropriateness / importance): assign one of 4 fixed scale
 *                 buttons per item; an adjacent (±1) answer earns partial credit.
 *   - mostLeast   (SJ): pick the MOST and the LEAST appropriate of 3 options.
 *
 * All three follow the engine.js contract: the answer key is NEVER in the DOM
 * before submit; on submit they reveal colour + shape + text feedback and call
 *   opts.onSubmit({ correct, earned, marks }, question)
 * with `earned` = marks awarded (partial credit included).
 *
 * No dependencies; works over file://. Reuses UCATEngine._el when present.
 * Exposes window.UCATInteractions.
 */
(function (root) {
  "use strict";

  var E = (root.UCATEngine && root.UCATEngine._el) ? root.UCATEngine._el : function (tag, attrs, children) {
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
  };

  // Fixed 4-point scale wording (SCHEMA §4.2). Order = scale index 0..3.
  var SCALE_LABELS = {
    appropriateness: [
      "A very appropriate thing to do",
      "Appropriate, but not ideal",
      "Inappropriate, but not awful",
      "A very inappropriate thing to do"
    ],
    importance: [
      "Very important",
      "Important",
      "Of minor importance",
      "Not important at all"
    ]
  };

  function questionShell(container, question, opts) {
    container.innerHTML = "";
    var card = E("section", { class: "question-card", "data-question-id": question.id });
    var heading = opts.index ? "Question " + opts.index : "Question";
    if (opts.sectionLabel) heading = opts.sectionLabel + " · " + heading;
    card.appendChild(E("h3", { class: "question-heading", text: heading }));
    card.appendChild(E("p", { class: "question-stem", text: question.stem }));
    container.appendChild(card);
    return card;
  }

  /* ====================================================================== *
   * PURE marking functions (no DOM). Each is shared by BOTH the practice    *
   * submit handler AND the deferred mock scoring so the logic lives once.   *
   * `choice` is the candidate's stored answer in that interaction's shape:  *
   *   dragYesNo   -> array of (true|false|null) parallel to statements       *
   *   ratingScale -> array of (0..3|null) parallel to items                  *
   *   mostLeast   -> { most:Number|null, least:Number|null }                 *
   * All return { correct, earned, marks } (earned includes partial credit). *
   * ====================================================================== */
  function gradeDragYesNo(question, choice) {
    var statements = question.statements || [];
    var key = question.answerKey || [];
    var marks = typeof question.marks === "number" ? question.marks : 2;
    var arr = choice || [];
    var correctCount = 0;
    statements.forEach(function (_, i) { if (arr[i] === key[i]) correctCount += 1; });
    var all = correctCount === statements.length && statements.length > 0;
    // Up to `marks`; 1 (marks-1) for partially correct (>=1 right but not all); else 0.
    var earned = all ? marks : (correctCount >= 1 ? marks - 1 : 0);
    return { correct: all, earned: earned, marks: marks, correctCount: correctCount };
  }

  function gradeRatingScale(question, choice) {
    var items = question.items || [];
    var key = question.ratingKey || [];
    var marks = typeof question.marks === "number" ? question.marks : 1;
    var arr = choice || [];
    var share = items.length ? marks / items.length : 0;
    var earned = 0, fullCount = 0;
    items.forEach(function (_, i) {
      var got = arr[i];
      if (got === null || got === undefined) return; // no credit for unanswered item
      var dist = Math.abs(got - key[i]);
      if (dist === 0) { earned += share; fullCount += 1; }
      else if (dist === 1) { earned += share / 2; }
    });
    earned = Math.round(earned * 100) / 100;
    var all = fullCount === items.length && items.length > 0;
    return { correct: all, earned: earned, marks: marks, fullCount: fullCount };
  }

  function gradeMostLeast(question, choice) {
    var marks = typeof question.marks === "number" ? question.marks : 1;
    var c = choice || {};
    var mostRight = c.most === question.mostIndex;
    var leastRight = c.least === question.leastIndex;
    var bothRight = mostRight && leastRight;
    return { correct: bothRight, earned: bothRight ? marks : 0, marks: marks, mostRight: mostRight, leastRight: leastRight };
  }

  function appendWorkedSolution(card, question, correct, summary) {
    var feedback = E("div", { class: "feedback", "aria-live": "polite" });
    feedback.appendChild(E("p", {
      class: correct ? "verdict verdict-correct" : "verdict verdict-incorrect",
      text: summary
    }));
    feedback.appendChild(E("h4", { class: "solution-heading", text: "Worked solution" }));
    feedback.appendChild(E("p", { class: "worked-solution", text: question.workedSolution }));
    card.appendChild(feedback);
  }

  /* ====================================================================== *
   * dragYesNo — Yes/No per statement, up to 2 marks (1 partial).           *
   * "Drag or tap" framing: each statement has Yes / No toggle buttons. The  *
   * choice is stored only in the closure until submit (answer privacy).     *
   * ====================================================================== */
  function renderDragYesNo(container, question, opts) {
    opts = opts || {};
    var captureOnly = opts.captureOnly === true;
    var card = questionShell(container, question, opts);
    var statements = question.statements || [];
    var key = question.answerKey || [];
    var marks = typeof question.marks === "number" ? question.marks : 2;
    var chosen = statements.map(function () { return null; }); // true=Yes,false=No
    var submitted = false;

    card.appendChild(E("p", { class: "interaction-hint muted small",
      text: "Mark each statement Yes (follows / can be concluded) or No. Up to " + marks +
            " marks; a partly-correct set scores " + (marks - 1) + "." }));

    var list = E("div", { class: "yn-list", role: "group", "aria-label": "Statements to judge" });
    var rows = [];
    function emitChange() { if (captureOnly && typeof opts.onChange === "function") opts.onChange(chosen.slice()); }
    statements.forEach(function (text, i) {
      var row = E("div", { class: "yn-row" });
      var label = E("p", { class: "yn-statement", text: text });
      var btns = E("div", { class: "yn-buttons" });
      var yesBtn = E("button", { type: "button", class: "btn yn-btn yn-yes", "aria-pressed": "false", text: "Yes" });
      var noBtn = E("button", { type: "button", class: "btn yn-btn yn-no", "aria-pressed": "false", text: "No" });
      function paint(val) {
        yesBtn.setAttribute("aria-pressed", val === true ? "true" : "false");
        noBtn.setAttribute("aria-pressed", val === false ? "true" : "false");
        yesBtn.classList.toggle("is-selected", val === true);
        noBtn.classList.toggle("is-selected", val === false);
      }
      function pick(val) {
        if (submitted) return;
        chosen[i] = val;
        paint(val);
        maybeEnableSubmit();
        emitChange();
      }
      yesBtn.addEventListener("click", function () { pick(true); });
      noBtn.addEventListener("click", function () { pick(false); });
      btns.appendChild(yesBtn);
      btns.appendChild(noBtn);
      row.appendChild(label);
      row.appendChild(btns);
      list.appendChild(row);
      rows.push({ row: row, yesBtn: yesBtn, noBtn: noBtn, paint: paint });
    });
    card.appendChild(list);

    var submitBtn = captureOnly ? null : E("button", { type: "button", class: "btn btn-primary submit-answer", text: "Submit answer", disabled: "disabled" });
    function maybeEnableSubmit() {
      if (!submitBtn) return;
      var all = chosen.every(function (c) { return c !== null; });
      submitBtn.disabled = !all;
    }
    if (submitBtn) {
      submitBtn.addEventListener("click", function () {
        if (submitted) return;
        submitted = true;
        submitBtn.disabled = true;

        var graded = gradeDragYesNo(question, chosen);
        rows.forEach(function (r, i) {
          var isRight = chosen[i] === key[i];
          r.yesBtn.disabled = true;
          r.noBtn.disabled = true;
          // Mark the correct button and flag the chosen-but-wrong one (colour+shape+text).
          var rightBtn = key[i] === true ? r.yesBtn : r.noBtn;
          rightBtn.classList.add("is-correct");
          rightBtn.appendChild(E("span", { class: "yn-mark", text: " ✓" }));
          if (!isRight) {
            var pickedBtn = chosen[i] === true ? r.yesBtn : r.noBtn;
            pickedBtn.classList.add("is-incorrect");
            pickedBtn.appendChild(E("span", { class: "yn-mark", text: " ✗" }));
          }
          r.row.appendChild(E("p", { class: "yn-verdict " + (isRight ? "verdict-correct" : "verdict-incorrect"), text: isRight ? "Correct" : "Should be " + (key[i] ? "Yes" : "No") }));
        });

        var summary = (graded.correct ? "All correct" : graded.correctCount + " of " + statements.length + " correct") +
          " — " + graded.earned + " / " + marks + " mark" + (marks === 1 ? "" : "s") + ".";
        appendWorkedSolution(card, question, graded.correct, summary);

        if (typeof opts.onSubmit === "function") opts.onSubmit(graded, question);
      });
      card.appendChild(submitBtn);
    }

    function choose(arr) {
      (arr || []).forEach(function (v, i) { if (rows[i] && v !== null && v !== undefined) { chosen[i] = v; rows[i].paint(v); } });
      maybeEnableSubmit();
    }
    // Capture-mode restore: preselect a prior choice silently (no onChange).
    if (captureOnly && opts.restore) {
      (opts.restore || []).forEach(function (v, i) { if (rows[i] && v !== null && v !== undefined) { chosen[i] = v; rows[i].paint(v); } });
    }

    return {
      isSubmitted: function () { return submitted; },
      _choose: function (arr) { choose(arr); emitChange(); },
      _submit: function () { if (submitBtn) submitBtn.click(); }
    };
  }

  /* ====================================================================== *
   * ratingScale — assign one of 4 fixed scale buttons per item.            *
   * Per item: exact = full share, adjacent (±1) = half share (partial).    *
   * `earned`/`marks` are normalised so the item is worth question.marks.   *
   * ====================================================================== */
  function renderRatingScale(container, question, opts) {
    opts = opts || {};
    var captureOnly = opts.captureOnly === true;
    var card = questionShell(container, question, opts);
    var items = question.items || [];
    var labels = SCALE_LABELS[question.scale] || SCALE_LABELS.appropriateness;
    var key = question.ratingKey || [];
    var marks = typeof question.marks === "number" ? question.marks : 1;
    var chosen = items.map(function () { return null; });
    var submitted = false;

    card.appendChild(E("p", { class: "interaction-hint muted small",
      text: "Rate each statement on the " + question.scale + " scale. An adjacent rating earns partial credit." }));

    var list = E("div", { class: "rating-list", role: "group", "aria-label": "Items to rate" });
    var rows = [];
    function emitChange() { if (captureOnly && typeof opts.onChange === "function") opts.onChange(chosen.slice()); }
    items.forEach(function (text, i) {
      var row = E("div", { class: "rating-row" });
      row.appendChild(E("p", { class: "rating-item", text: text }));
      var scaleWrap = E("div", { class: "rating-scale", role: "radiogroup", "aria-label": "Rating for: " + text });
      var btns = [];
      function paint(s) {
        btns.forEach(function (b, bi) {
          var on = bi === s;
          b.setAttribute("aria-pressed", on ? "true" : "false");
          b.classList.toggle("is-selected", on);
        });
      }
      labels.forEach(function (label, s) {
        var btn = E("button", { type: "button", class: "btn rating-btn", "aria-pressed": "false", "data-scale": String(s) }, [
          E("span", { class: "rating-num", text: String(s + 1) }),
          E("span", { class: "rating-label-text", text: label })
        ]);
        btn.addEventListener("click", function () {
          if (submitted) return;
          chosen[i] = s;
          paint(s);
          maybeEnableSubmit();
          emitChange();
        });
        btns.push(btn);
        scaleWrap.appendChild(btn);
      });
      row.appendChild(scaleWrap);
      list.appendChild(row);
      rows.push({ row: row, btns: btns, paint: paint });
    });
    card.appendChild(list);

    var submitBtn = captureOnly ? null : E("button", { type: "button", class: "btn btn-primary submit-answer", text: "Submit answer", disabled: "disabled" });
    function maybeEnableSubmit() {
      if (submitBtn) submitBtn.disabled = !chosen.every(function (c) { return c !== null; });
    }
    if (submitBtn) {
      submitBtn.addEventListener("click", function () {
        if (submitted) return;
        submitted = true;
        submitBtn.disabled = true;

        var graded = gradeRatingScale(question, chosen);
        rows.forEach(function (r, i) {
          var want = key[i];
          var got = chosen[i];
          var dist = Math.abs(got - want);
          r.btns.forEach(function (b, s) {
            b.disabled = true;
            if (s === want) { b.classList.add("is-correct"); b.appendChild(E("span", { class: "rating-mark", text: " ✓" })); }
            else if (s === got) { b.classList.add("is-incorrect"); b.appendChild(E("span", { class: "rating-mark", text: " ✗" })); }
          });
          var verdict = dist === 0 ? "Correct" : (dist === 1 ? "Adjacent — partial credit" : "Incorrect");
          r.row.appendChild(E("p", { class: "rating-verdict " + (dist === 0 ? "verdict-correct" : (dist === 1 ? "verdict-partial" : "verdict-incorrect")),
            text: verdict + " (answer: " + labels[want] + ")" }));
        });
        var summary = graded.fullCount + " of " + items.length + " exactly correct — " +
          graded.earned + " / " + marks + " mark" + (marks === 1 ? "" : "s") + " (adjacent ratings earn partial credit).";
        appendWorkedSolution(card, question, graded.correct, summary);

        if (typeof opts.onSubmit === "function") opts.onSubmit(graded, question);
      });
      card.appendChild(submitBtn);
    }

    function choose(arr) {
      (arr || []).forEach(function (v, i) { if (rows[i] && v !== null && v !== undefined) { chosen[i] = v; rows[i].paint(v); } });
      maybeEnableSubmit();
    }
    if (captureOnly && opts.restore) {
      (opts.restore || []).forEach(function (v, i) { if (rows[i] && v !== null && v !== undefined) { chosen[i] = v; rows[i].paint(v); } });
    }

    return {
      isSubmitted: function () { return submitted; },
      _choose: function (arr) { choose(arr); emitChange(); },
      _submit: function () { if (submitBtn) submitBtn.click(); }
    };
  }

  /* ====================================================================== *
   * mostLeast — pick MOST and LEAST appropriate of 3 options.              *
   * Full marks only if BOTH are correct (UCAT-style). No answer in DOM      *
   * until submit.                                                           *
   * ====================================================================== */
  function renderMostLeast(container, question, opts) {
    opts = opts || {};
    var captureOnly = opts.captureOnly === true;
    var card = questionShell(container, question, opts);
    var options = question.options || [];
    var marks = typeof question.marks === "number" ? question.marks : 1;
    var mostPick = null, leastPick = null;
    var submitted = false;

    card.appendChild(E("p", { class: "interaction-hint muted small",
      text: "Choose the MOST appropriate and the LEAST appropriate action. Full marks require both." }));

    var list = E("div", { class: "ml-list", role: "group", "aria-label": "Options" });
    var rows = [];
    function emitChange() { if (captureOnly && typeof opts.onChange === "function") opts.onChange({ most: mostPick, least: leastPick }); }
    options.forEach(function (text, i) {
      var row = E("div", { class: "ml-row" });
      row.appendChild(E("p", { class: "ml-option", text: text }));
      var btns = E("div", { class: "ml-buttons" });
      var mostBtn = E("button", { type: "button", class: "btn ml-btn ml-most", "aria-pressed": "false", text: "Most" });
      var leastBtn = E("button", { type: "button", class: "btn ml-btn ml-least", "aria-pressed": "false", text: "Least" });
      mostBtn.addEventListener("click", function () {
        if (submitted) return;
        mostPick = (mostPick === i) ? null : i;
        if (leastPick === i) leastPick = null; // a row can't be both
        refresh();
        emitChange();
      });
      leastBtn.addEventListener("click", function () {
        if (submitted) return;
        leastPick = (leastPick === i) ? null : i;
        if (mostPick === i) mostPick = null;
        refresh();
        emitChange();
      });
      btns.appendChild(mostBtn);
      btns.appendChild(leastBtn);
      row.appendChild(btns);
      list.appendChild(row);
      rows.push({ row: row, mostBtn: mostBtn, leastBtn: leastBtn });
    });
    card.appendChild(list);

    var submitBtn = captureOnly ? null : E("button", { type: "button", class: "btn btn-primary submit-answer", text: "Submit answer", disabled: "disabled" });

    function refresh() {
      rows.forEach(function (r, i) {
        var isMost = mostPick === i, isLeast = leastPick === i;
        r.mostBtn.setAttribute("aria-pressed", isMost ? "true" : "false");
        r.leastBtn.setAttribute("aria-pressed", isLeast ? "true" : "false");
        r.mostBtn.classList.toggle("is-selected", isMost);
        r.leastBtn.classList.toggle("is-selected", isLeast);
      });
      if (submitBtn) submitBtn.disabled = !(mostPick !== null && leastPick !== null);
    }

    if (submitBtn) {
      submitBtn.addEventListener("click", function () {
        if (submitted) return;
        submitted = true;
        submitBtn.disabled = true;
        var graded = gradeMostLeast(question, { most: mostPick, least: leastPick });

        rows.forEach(function (r, i) {
          r.mostBtn.disabled = true;
          r.leastBtn.disabled = true;
          if (i === question.mostIndex) { r.mostBtn.classList.add("is-correct"); r.mostBtn.appendChild(E("span", { class: "ml-mark", text: " ✓" })); }
          if (i === question.leastIndex) { r.leastBtn.classList.add("is-correct"); r.leastBtn.appendChild(E("span", { class: "ml-mark", text: " ✓" })); }
          if (mostPick === i && i !== question.mostIndex) { r.mostBtn.classList.add("is-incorrect"); r.mostBtn.appendChild(E("span", { class: "ml-mark", text: " ✗" })); }
          if (leastPick === i && i !== question.leastIndex) { r.leastBtn.classList.add("is-incorrect"); r.leastBtn.appendChild(E("span", { class: "ml-mark", text: " ✗" })); }
        });

        var summary = (graded.correct ? "Both correct" :
          (graded.mostRight ? "Most correct, Least wrong" : (graded.leastRight ? "Least correct, Most wrong" : "Both wrong"))) +
          " — " + graded.earned + " / " + marks + " mark" + (marks === 1 ? "" : "s") + ".";
        appendWorkedSolution(card, question, graded.correct, summary);

        if (typeof opts.onSubmit === "function") opts.onSubmit(graded, question);
      });
      card.appendChild(submitBtn);
    }

    function choose(m, l) { mostPick = (m === undefined ? null : m); leastPick = (l === undefined ? null : l); refresh(); }
    // Capture-mode restore: accepts { most, least } silently.
    if (captureOnly && opts.restore) { choose(opts.restore.most, opts.restore.least); }

    return {
      isSubmitted: function () { return submitted; },
      // Accept either (m, l) or a single { most, least } object (capture restore path).
      _choose: function (m, l) {
        if (m !== null && typeof m === "object") choose(m.most, m.least);
        else choose(m, l);
        emitChange();
      },
      _submit: function () { if (submitBtn) submitBtn.click(); }
    };
  }

  /* ====================================================================== *
   * REVEAL renderers — read-only, fully-marked views for end-of-mock review *
   * (correct key marked, candidate's stored choice flagged, worked solution).*
   * `choice` matches the capture shape for that interaction. Nothing reacts. *
   * ====================================================================== */
  function revealDragYesNo(container, question, choice, opts) {
    opts = opts || {};
    var card = questionShell(container, question, opts);
    card.classList.add("is-review");
    var statements = question.statements || [];
    var key = question.answerKey || [];
    var arr = choice || [];
    var graded = gradeDragYesNo(question, arr);

    var list = E("div", { class: "yn-list", role: "list", "aria-label": "Statements (reviewed)" });
    statements.forEach(function (text, i) {
      var picked = arr[i];
      var isRight = picked === key[i];
      var row = E("div", { class: "yn-row" }, [E("p", { class: "yn-statement", text: text })]);
      var ans = key[i] ? "Yes" : "No";
      var your = (picked === true) ? "Yes" : (picked === false ? "No" : "—");
      row.appendChild(E("p", { class: "yn-verdict " + (isRight ? "verdict-correct" : "verdict-incorrect"),
        text: (isRight ? "Correct" : "Incorrect") + " — answer: " + ans + " · you: " + your }));
      list.appendChild(row);
    });
    card.appendChild(list);
    var summary = (graded.correct ? "All correct" : graded.correctCount + " of " + statements.length + " correct") +
      " — " + graded.earned + " / " + graded.marks + " mark" + (graded.marks === 1 ? "" : "s") + ".";
    appendWorkedSolution(card, question, graded.correct, summary);
  }

  function revealRatingScale(container, question, choice, opts) {
    opts = opts || {};
    var card = questionShell(container, question, opts);
    card.classList.add("is-review");
    var items = question.items || [];
    var labels = SCALE_LABELS[question.scale] || SCALE_LABELS.appropriateness;
    var key = question.ratingKey || [];
    var arr = choice || [];
    var graded = gradeRatingScale(question, arr);

    var list = E("div", { class: "rating-list", role: "list", "aria-label": "Items (reviewed)" });
    items.forEach(function (text, i) {
      var want = key[i];
      var got = arr[i];
      var dist = (got === null || got === undefined) ? 99 : Math.abs(got - want);
      var row = E("div", { class: "rating-row" }, [E("p", { class: "rating-item", text: text })]);
      var your = (got === null || got === undefined) ? "—" : labels[got];
      var verdict = dist === 0 ? "Correct" : (dist === 1 ? "Adjacent — partial credit" : "Incorrect");
      row.appendChild(E("p", { class: "rating-verdict " + (dist === 0 ? "verdict-correct" : (dist === 1 ? "verdict-partial" : "verdict-incorrect")),
        text: verdict + " — answer: " + labels[want] + " · you: " + your }));
      list.appendChild(row);
    });
    card.appendChild(list);
    var summary = graded.fullCount + " of " + items.length + " exactly correct — " +
      graded.earned + " / " + graded.marks + " mark" + (graded.marks === 1 ? "" : "s") + " (adjacent ratings earn partial credit).";
    appendWorkedSolution(card, question, graded.correct, summary);
  }

  function revealMostLeast(container, question, choice, opts) {
    opts = opts || {};
    var card = questionShell(container, question, opts);
    card.classList.add("is-review");
    var options = question.options || [];
    var c = choice || {};
    var graded = gradeMostLeast(question, c);

    var list = E("div", { class: "ml-list", role: "list", "aria-label": "Options (reviewed)" });
    options.forEach(function (text, i) {
      var tags = [];
      if (i === question.mostIndex) tags.push("✓ MOST appropriate");
      if (i === question.leastIndex) tags.push("✓ LEAST appropriate");
      if (c.most === i && i !== question.mostIndex) tags.push("✗ you chose Most");
      if (c.least === i && i !== question.leastIndex) tags.push("✗ you chose Least");
      var row = E("div", { class: "ml-row" }, [E("p", { class: "ml-option", text: text })]);
      if (tags.length) row.appendChild(E("p", { class: "ml-verdict small", text: tags.join(" · ") }));
      list.appendChild(row);
    });
    card.appendChild(list);
    var summary = (graded.correct ? "Both correct" :
      (graded.mostRight ? "Most correct, Least wrong" : (graded.leastRight ? "Least correct, Most wrong" : "Both wrong"))) +
      " — " + graded.earned + " / " + graded.marks + " mark" + (graded.marks === 1 ? "" : "s") + ".";
    appendWorkedSolution(card, question, graded.correct, summary);
  }

  /* ---- dispatcher: render any question by its interaction --------------- */
  function renderInteraction(container, question, opts) {
    switch (question.interaction) {
      case "dragYesNo": return renderDragYesNo(container, question, opts);
      case "ratingScale": return renderRatingScale(container, question, opts);
      case "mostLeast": return renderMostLeast(container, question, opts);
      case "mcq":
      default:
        if (root.UCATEngine && root.UCATEngine.renderQuestion) {
          return root.UCATEngine.renderQuestion(container, question, opts);
        }
        container.textContent = "Unsupported interaction: " + question.interaction;
        return null;
    }
  }

  /**
   * gradeQuestion — PURE marking for ANY question, dispatched by interaction.
   * `choice` is the stored answer in that interaction's capture shape (see the
   * grade* functions). Returns { correct, earned, marks } (partial credit incl.).
   * Single source of truth used by deferred mock scoring.
   */
  function gradeQuestion(question, choice) {
    switch (question.interaction) {
      case "dragYesNo": return gradeDragYesNo(question, choice);
      case "ratingScale": return gradeRatingScale(question, choice);
      case "mostLeast": return gradeMostLeast(question, choice);
      case "mcq":
      default:
        if (root.UCATEngine && root.UCATEngine.gradeMcq) return root.UCATEngine.gradeMcq(question, choice);
        // Fallback (engine.js not loaded): mark MCQ inline.
        var marks = typeof question.marks === "number" ? question.marks : 1;
        var correct = choice === question.answerIndex;
        return { correct: correct, earned: correct ? marks : 0, marks: marks };
    }
  }

  /**
   * revealInteraction — read-only fully-marked review for ANY question.
   * Dispatches to the matching reveal* renderer (MCQ delegates to UCATEngine).
   */
  function revealInteraction(container, question, choice, opts) {
    switch (question.interaction) {
      case "dragYesNo": return revealDragYesNo(container, question, choice, opts);
      case "ratingScale": return revealRatingScale(container, question, choice, opts);
      case "mostLeast": return revealMostLeast(container, question, choice, opts);
      case "mcq":
      default:
        if (root.UCATEngine && root.UCATEngine.revealQuestion) {
          return root.UCATEngine.revealQuestion(container, question, choice, opts);
        }
        container.textContent = "Unsupported interaction: " + question.interaction;
        return null;
    }
  }

  root.UCATInteractions = {
    render: renderInteraction,
    reveal: revealInteraction,
    gradeQuestion: gradeQuestion,
    renderDragYesNo: renderDragYesNo,
    renderRatingScale: renderRatingScale,
    renderMostLeast: renderMostLeast,
    gradeDragYesNo: gradeDragYesNo,
    gradeRatingScale: gradeRatingScale,
    gradeMostLeast: gradeMostLeast,
    SCALE_LABELS: SCALE_LABELS
  };
})(typeof window !== "undefined" ? window : this);
