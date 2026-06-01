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
    statements.forEach(function (text, i) {
      var row = E("div", { class: "yn-row" });
      var label = E("p", { class: "yn-statement", text: text });
      var btns = E("div", { class: "yn-buttons" });
      var yesBtn = E("button", { type: "button", class: "btn yn-btn yn-yes", "aria-pressed": "false", text: "Yes" });
      var noBtn = E("button", { type: "button", class: "btn yn-btn yn-no", "aria-pressed": "false", text: "No" });
      function pick(val) {
        if (submitted) return;
        chosen[i] = val;
        yesBtn.setAttribute("aria-pressed", val === true ? "true" : "false");
        noBtn.setAttribute("aria-pressed", val === false ? "true" : "false");
        yesBtn.classList.toggle("is-selected", val === true);
        noBtn.classList.toggle("is-selected", val === false);
        maybeEnableSubmit();
      }
      yesBtn.addEventListener("click", function () { pick(true); });
      noBtn.addEventListener("click", function () { pick(false); });
      btns.appendChild(yesBtn);
      btns.appendChild(noBtn);
      row.appendChild(label);
      row.appendChild(btns);
      list.appendChild(row);
      rows.push({ row: row, yesBtn: yesBtn, noBtn: noBtn });
    });
    card.appendChild(list);

    var submitBtn = E("button", { type: "button", class: "btn btn-primary submit-answer", text: "Submit answer", disabled: "disabled" });
    function maybeEnableSubmit() {
      var all = chosen.every(function (c) { return c !== null; });
      submitBtn.disabled = !all;
    }
    submitBtn.addEventListener("click", function () {
      if (submitted) return;
      submitted = true;
      submitBtn.disabled = true;

      var correctCount = 0;
      rows.forEach(function (r, i) {
        var isRight = chosen[i] === key[i];
        if (isRight) correctCount += 1;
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

      var all = correctCount === statements.length;
      // Up to `marks`; 1 for partially correct (>=1 right but not all); else 0.
      var earned = all ? marks : (correctCount >= 1 ? marks - 1 : 0);
      var summary = (all ? "All correct" : correctCount + " of " + statements.length + " correct") +
        " — " + earned + " / " + marks + " mark" + (marks === 1 ? "" : "s") + ".";
      appendWorkedSolution(card, question, all, summary);

      if (typeof opts.onSubmit === "function") {
        opts.onSubmit({ correct: all, earned: earned, marks: marks }, question);
      }
    });
    card.appendChild(submitBtn);

    return {
      isSubmitted: function () { return submitted; },
      _choose: function (arr) { (arr || []).forEach(function (v, i) { if (rows[i]) { chosen[i] = v; } }); maybeEnableSubmit(); },
      _submit: function () { submitBtn.click(); }
    };
  }

  /* ====================================================================== *
   * ratingScale — assign one of 4 fixed scale buttons per item.            *
   * Per item: exact = full share, adjacent (±1) = half share (partial).    *
   * `earned`/`marks` are normalised so the item is worth question.marks.   *
   * ====================================================================== */
  function renderRatingScale(container, question, opts) {
    opts = opts || {};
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
    items.forEach(function (text, i) {
      var row = E("div", { class: "rating-row" });
      row.appendChild(E("p", { class: "rating-item", text: text }));
      var scaleWrap = E("div", { class: "rating-scale", role: "radiogroup", "aria-label": "Rating for: " + text });
      var btns = [];
      labels.forEach(function (label, s) {
        var btn = E("button", { type: "button", class: "btn rating-btn", "aria-pressed": "false", "data-scale": String(s) }, [
          E("span", { class: "rating-num", text: String(s + 1) }),
          E("span", { class: "rating-label-text", text: label })
        ]);
        btn.addEventListener("click", function () {
          if (submitted) return;
          chosen[i] = s;
          btns.forEach(function (b, bi) {
            var on = bi === s;
            b.setAttribute("aria-pressed", on ? "true" : "false");
            b.classList.toggle("is-selected", on);
          });
          maybeEnableSubmit();
        });
        btns.push(btn);
        scaleWrap.appendChild(btn);
      });
      row.appendChild(scaleWrap);
      list.appendChild(row);
      rows.push({ row: row, btns: btns });
    });
    card.appendChild(list);

    var submitBtn = E("button", { type: "button", class: "btn btn-primary submit-answer", text: "Submit answer", disabled: "disabled" });
    function maybeEnableSubmit() {
      submitBtn.disabled = !chosen.every(function (c) { return c !== null; });
    }
    submitBtn.addEventListener("click", function () {
      if (submitted) return;
      submitted = true;
      submitBtn.disabled = true;

      var share = marks / items.length; // each item's contribution to the item's marks
      var earned = 0;
      var fullCount = 0;
      rows.forEach(function (r, i) {
        var want = key[i];
        var got = chosen[i];
        var dist = Math.abs(got - want);
        var itemEarned = dist === 0 ? share : (dist === 1 ? share / 2 : 0);
        if (dist === 0) fullCount += 1;
        earned += itemEarned;
        r.btns.forEach(function (b, s) {
          b.disabled = true;
          if (s === want) { b.classList.add("is-correct"); b.appendChild(E("span", { class: "rating-mark", text: " ✓" })); }
          else if (s === got) { b.classList.add("is-incorrect"); b.appendChild(E("span", { class: "rating-mark", text: " ✗" })); }
        });
        var verdict = dist === 0 ? "Correct" : (dist === 1 ? "Adjacent — partial credit" : "Incorrect");
        r.row.appendChild(E("p", { class: "rating-verdict " + (dist === 0 ? "verdict-correct" : (dist === 1 ? "verdict-partial" : "verdict-incorrect")),
          text: verdict + " (answer: " + labels[want] + ")" }));
      });
      earned = Math.round(earned * 100) / 100;
      var all = fullCount === items.length;
      var summary = fullCount + " of " + items.length + " exactly correct — " +
        earned + " / " + marks + " mark" + (marks === 1 ? "" : "s") + " (adjacent ratings earn partial credit).";
      appendWorkedSolution(card, question, all, summary);

      if (typeof opts.onSubmit === "function") {
        opts.onSubmit({ correct: all, earned: earned, marks: marks }, question);
      }
    });
    card.appendChild(submitBtn);

    return {
      isSubmitted: function () { return submitted; },
      _choose: function (arr) { (arr || []).forEach(function (v, i) { if (rows[i]) chosen[i] = v; }); maybeEnableSubmit(); },
      _submit: function () { submitBtn.click(); }
    };
  }

  /* ====================================================================== *
   * mostLeast — pick MOST and LEAST appropriate of 3 options.              *
   * Full marks only if BOTH are correct (UCAT-style). No answer in DOM      *
   * until submit.                                                           *
   * ====================================================================== */
  function renderMostLeast(container, question, opts) {
    opts = opts || {};
    var card = questionShell(container, question, opts);
    var options = question.options || [];
    var marks = typeof question.marks === "number" ? question.marks : 1;
    var mostPick = null, leastPick = null;
    var submitted = false;

    card.appendChild(E("p", { class: "interaction-hint muted small",
      text: "Choose the MOST appropriate and the LEAST appropriate action. Full marks require both." }));

    var list = E("div", { class: "ml-list", role: "group", "aria-label": "Options" });
    var rows = [];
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
      });
      leastBtn.addEventListener("click", function () {
        if (submitted) return;
        leastPick = (leastPick === i) ? null : i;
        if (mostPick === i) mostPick = null;
        refresh();
      });
      btns.appendChild(mostBtn);
      btns.appendChild(leastBtn);
      row.appendChild(btns);
      list.appendChild(row);
      rows.push({ row: row, mostBtn: mostBtn, leastBtn: leastBtn });
    });
    card.appendChild(list);

    var submitBtn = E("button", { type: "button", class: "btn btn-primary submit-answer", text: "Submit answer", disabled: "disabled" });

    function refresh() {
      rows.forEach(function (r, i) {
        var isMost = mostPick === i, isLeast = leastPick === i;
        r.mostBtn.setAttribute("aria-pressed", isMost ? "true" : "false");
        r.leastBtn.setAttribute("aria-pressed", isLeast ? "true" : "false");
        r.mostBtn.classList.toggle("is-selected", isMost);
        r.leastBtn.classList.toggle("is-selected", isLeast);
      });
      submitBtn.disabled = !(mostPick !== null && leastPick !== null);
    }

    submitBtn.addEventListener("click", function () {
      if (submitted) return;
      submitted = true;
      submitBtn.disabled = true;
      var mostRight = mostPick === question.mostIndex;
      var leastRight = leastPick === question.leastIndex;
      var bothRight = mostRight && leastRight;
      var earned = bothRight ? marks : 0;

      rows.forEach(function (r, i) {
        r.mostBtn.disabled = true;
        r.leastBtn.disabled = true;
        if (i === question.mostIndex) { r.mostBtn.classList.add("is-correct"); r.mostBtn.appendChild(E("span", { class: "ml-mark", text: " ✓" })); }
        if (i === question.leastIndex) { r.leastBtn.classList.add("is-correct"); r.leastBtn.appendChild(E("span", { class: "ml-mark", text: " ✓" })); }
        if (mostPick === i && i !== question.mostIndex) { r.mostBtn.classList.add("is-incorrect"); r.mostBtn.appendChild(E("span", { class: "ml-mark", text: " ✗" })); }
        if (leastPick === i && i !== question.leastIndex) { r.leastBtn.classList.add("is-incorrect"); r.leastBtn.appendChild(E("span", { class: "ml-mark", text: " ✗" })); }
      });

      var summary = (bothRight ? "Both correct" :
        (mostRight ? "Most correct, Least wrong" : (leastRight ? "Least correct, Most wrong" : "Both wrong"))) +
        " — " + earned + " / " + marks + " mark" + (marks === 1 ? "" : "s") + ".";
      appendWorkedSolution(card, question, bothRight, summary);

      if (typeof opts.onSubmit === "function") {
        opts.onSubmit({ correct: bothRight, earned: earned, marks: marks }, question);
      }
    });
    card.appendChild(submitBtn);

    return {
      isSubmitted: function () { return submitted; },
      _choose: function (m, l) { mostPick = m; leastPick = l; refresh(); },
      _submit: function () { submitBtn.click(); }
    };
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

  root.UCATInteractions = {
    render: renderInteraction,
    renderDragYesNo: renderDragYesNo,
    renderRatingScale: renderRatingScale,
    renderMostLeast: renderMostLeast,
    SCALE_LABELS: SCALE_LABELS
  };
})(typeof window !== "undefined" ? window : this);
