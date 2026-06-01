/*
 * engine.js — MCQ renderer: render a question, let the user pick, self-mark on
 * submit, then reveal correctness + per-option rationale + worked solution.
 *
 * Generalised from the LNAT engine for the unified UCAT question object:
 *   - variable option count (3 for tfct, 4 for most, 5 for qrData);
 *   - works for VR best-answer/T-F-CT and DM/QR MCQ items.
 *
 * CRITICAL (answer privacy): the correct answer must NOT be present in the
 * rendered DOM / accessibility tree before submission. We therefore:
 *   - render options as plain radios with NO correctness hint and NO rationale;
 *   - keep answerIndex / perOptionRationale / workedSolution only in the closure,
 *     never written to the DOM until the user submits.
 * Feedback uses colour + shape + text (never colour alone).
 *
 * No external dependencies; works over file://. Exposes window.UCATEngine.
 */
(function (root) {
  "use strict";

  var LETTERS = ["A", "B", "C", "D", "E"];

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") node.className = attrs[k];
        else if (k === "text") node.textContent = attrs[k];
        else if (k === "html") node.innerHTML = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  /**
   * buildPassagePanel — build the reading-passage panel for a passage object.
   * @param {Object} passage  passage object (id, title, body)
   * @returns {HTMLElement}
   */
  function buildPassagePanel(passage) {
    var panel = el("div", { class: "passage-panel", "aria-label": "Reading passage: " + passage.title }, [
      el("h3", { class: "passage-title", text: passage.title }),
      el("div", { class: "passage-genre", text: "Original practice passage — written to UCAT 2026 format" })
    ]);
    String(passage.body).split(/\n\n+/).forEach(function (para) {
      panel.appendChild(el("p", { class: "passage-body", text: para }));
    });
    return panel;
  }

  /**
   * gradeMcq — PURE marking for an MCQ. No DOM. Used by BOTH the practice submit
   * handler and the deferred mock scoring so the marking logic lives in one place.
   * @param {Object} question  interaction === "mcq"
   * @param {Number} choice    chosen option index (-1 / null / undefined = no answer)
   * @returns {Object} { correct:boolean, chosenIndex:Number, earned:Number, marks:Number }
   */
  function gradeMcq(question, choice) {
    var marks = typeof question.marks === "number" ? question.marks : 1;
    var idx = (typeof choice === "number") ? choice : -1;
    var correct = idx === question.answerIndex;
    return { correct: correct, chosenIndex: idx, earned: correct ? marks : 0, marks: marks };
  }

  /**
   * renderQuestion — mount an MCQ into `container`.
   *
   * Two modes:
   *   - PRACTICE (default): self-marking. The user picks, submits, and the engine
   *     reveals correctness + per-option rationale + worked solution.
   *   - CAPTURE-ONLY (opts.captureOnly === true): for the timed mock runner. Renders
   *     selectable radios, reports the current choice via opts.onChange(index), and
   *     builds NO Submit button and reveals NOTHING (deferred marking). A prior
   *     choice is restored via opts.restore (an index) or the returned _choose.
   *
   * @param {HTMLElement} container  target element (cleared before render)
   * @param {Object} question        a question object with interaction === "mcq"
   * @param {Object} [opts]
   *   @param {Object} [opts.passage]     passage object to show above the question
   *   @param {Boolean} [opts.skipPassage] when true, do NOT render opts.passage
   *   @param {Function} [opts.onSubmit]  practice mode: called (result, question)
   *   @param {Boolean} [opts.captureOnly] mock mode: defer marking, no reveal
   *   @param {Function} [opts.onChange]  capture mode: called (chosenIndex) on every pick
   *   @param {Number} [opts.restore]     capture mode: a previously stored index to preselect
   *   @param {Number} [opts.index]       1-based display index, e.g. "Question 3"
   *   @param {String} [opts.sectionLabel] optional label shown by the heading
   * @returns {Object} controller { isSubmitted(), getChosenIndex(), _choose, _submit }
   */
  function renderQuestion(container, question, opts) {
    opts = opts || {};
    container.innerHTML = "";
    var captureOnly = opts.captureOnly === true;

    var submitted = false;
    var chosenIndex = -1;
    var inputs = [];
    var options = question.options || [];
    var marks = typeof question.marks === "number" ? question.marks : 1;

    if (opts.passage && !opts.skipPassage) {
      container.appendChild(buildPassagePanel(opts.passage));
    }

    var card = el("section", { class: "question-card", "data-question-id": question.id });

    var heading = opts.index ? "Question " + opts.index : "Question";
    if (opts.sectionLabel) heading = opts.sectionLabel + " · " + heading;
    card.appendChild(el("h3", { class: "question-heading", text: heading }));
    // Stem may contain newlines (QR data tables); preserve them with a pre-wrap class.
    card.appendChild(el("p", { class: "question-stem", text: question.stem }));

    // Radiogroup. No correctness data is attached here (answer privacy).
    var group = el("div", { class: "options", role: "radiogroup", "aria-label": "Answer options" });
    var groupName = "opt-" + question.id;

    // Submit button exists ONLY in practice mode.
    var submitBtn = captureOnly ? null : el("button", {
      type: "button",
      class: "btn btn-primary submit-answer",
      text: "Submit answer",
      disabled: "disabled"
    });

    options.forEach(function (optText, i) {
      var inputId = groupName + "-" + i;
      var input = el("input", {
        type: "radio",
        name: groupName,
        id: inputId,
        value: String(i),
        class: "option-input"
      });
      var label = el("label", { class: "option-label", "for": inputId }, [
        el("span", { class: "option-letter", text: LETTERS[i] || String(i + 1) }),
        el("span", { class: "option-text", text: optText })
      ]);
      input.addEventListener("change", function () {
        chosenIndex = i;
        if (submitBtn) submitBtn.disabled = false;
        if (captureOnly && typeof opts.onChange === "function") opts.onChange(chosenIndex);
      });
      inputs.push(input);
      group.appendChild(el("div", { class: "option-row" }, [input, label]));
    });
    card.appendChild(group);

    var feedback = el("div", { class: "feedback", "aria-live": "polite", hidden: "hidden" });

    if (submitBtn) {
      submitBtn.addEventListener("click", function () {
        if (submitted || chosenIndex < 0) return;
        submitted = true;
        submitBtn.disabled = true;
        inputs.forEach(function (inp) { inp.disabled = true; });
        reveal();
        if (typeof opts.onSubmit === "function") {
          opts.onSubmit(gradeMcq(question, chosenIndex), question);
        }
      });
      card.appendChild(submitBtn);
    }
    card.appendChild(feedback);
    container.appendChild(card);

    // reveal — injects correctness + rationale + worked solution ONLY now.
    function reveal() {
      var correct = chosenIndex === question.answerIndex;
      var rows = group.querySelectorAll(".option-row");
      for (var i = 0; i < rows.length; i++) {
        var row = rows[i];
        var isKey = i === question.answerIndex;
        var isChosen = i === chosenIndex;
        if (isKey) row.classList.add("is-correct");
        if (isChosen && !isKey) row.classList.add("is-incorrect");
        var tag = "";
        if (isKey) tag = "✓ Correct answer";
        else if (isChosen) tag = "✗ Your answer";
        if (tag) row.appendChild(el("span", { class: "option-marker", text: tag }));
        if (question.perOptionRationale && question.perOptionRationale[i]) {
          row.appendChild(el("p", { class: "option-rationale", text: question.perOptionRationale[i] }));
        }
      }

      feedback.hidden = false;
      var L = LETTERS[chosenIndex] || String(chosenIndex + 1);
      var LK = LETTERS[question.answerIndex] || String(question.answerIndex + 1);
      feedback.appendChild(el("p", {
        class: correct ? "verdict verdict-correct" : "verdict verdict-incorrect",
        text: correct
          ? "Correct. You chose " + L + "."
          : "Incorrect. You chose " + L + "; the answer is " + LK + "."
      }));
      feedback.appendChild(el("h4", { class: "solution-heading", text: "Worked solution" }));
      feedback.appendChild(el("p", { class: "worked-solution", text: question.workedSolution }));
    }

    function choose(i) {
      if (inputs[i]) {
        inputs[i].checked = true;
        chosenIndex = i;
        if (submitBtn) submitBtn.disabled = false;
        if (captureOnly && typeof opts.onChange === "function") opts.onChange(chosenIndex);
      }
    }

    // Restore a prior choice in capture mode (silently, without firing onChange).
    if (captureOnly && typeof opts.restore === "number" && opts.restore >= 0 && inputs[opts.restore]) {
      inputs[opts.restore].checked = true;
      chosenIndex = opts.restore;
    }

    return {
      isSubmitted: function () { return submitted; },
      getChosenIndex: function () { return chosenIndex; },
      _choose: choose,
      _submit: function () { if (submitBtn) submitBtn.click(); }
    };
  }

  /**
   * revealQuestion — read-only, fully-revealed MCQ for end-of-mock review.
   * Shows every option with the correct key marked, the candidate's stored choice
   * flagged, per-option rationale, and the worked solution. Nothing is interactive.
   * @param {HTMLElement} container
   * @param {Object} question  interaction === "mcq"
   * @param {Number} choice    the candidate's stored index (-1 = unanswered)
   * @param {Object} [opts]    { passage, index, sectionLabel }
   */
  function revealQuestion(container, question, choice, opts) {
    opts = opts || {};
    container.innerHTML = "";
    var options = question.options || [];
    var chosenIndex = (typeof choice === "number") ? choice : -1;

    if (opts.passage && !opts.skipPassage) container.appendChild(buildPassagePanel(opts.passage));

    var card = el("section", { class: "question-card is-review", "data-question-id": question.id });
    var heading = opts.index ? "Question " + opts.index : "Question";
    if (opts.sectionLabel) heading = opts.sectionLabel + " · " + heading;
    card.appendChild(el("h3", { class: "question-heading", text: heading }));
    card.appendChild(el("p", { class: "question-stem", text: question.stem }));

    var group = el("div", { class: "options", role: "list", "aria-label": "Answer options (reviewed)" });
    options.forEach(function (optText, i) {
      var isKey = i === question.answerIndex;
      var isChosen = i === chosenIndex;
      var row = el("div", { class: "option-row" + (isKey ? " is-correct" : "") + (isChosen && !isKey ? " is-incorrect" : "") }, [
        el("span", { class: "option-letter", text: LETTERS[i] || String(i + 1) }),
        el("span", { class: "option-text", text: optText })
      ]);
      var tag = isKey ? "✓ Correct answer" : (isChosen ? "✗ Your answer" : "");
      if (tag) row.appendChild(el("span", { class: "option-marker", text: tag }));
      if (question.perOptionRationale && question.perOptionRationale[i]) {
        row.appendChild(el("p", { class: "option-rationale", text: question.perOptionRationale[i] }));
      }
      group.appendChild(row);
    });
    card.appendChild(group);

    var correct = chosenIndex === question.answerIndex;
    var L = chosenIndex < 0 ? "—" : (LETTERS[chosenIndex] || String(chosenIndex + 1));
    var LK = LETTERS[question.answerIndex] || String(question.answerIndex + 1);
    var feedback = el("div", { class: "feedback" });
    feedback.appendChild(el("p", {
      class: correct ? "verdict verdict-correct" : "verdict verdict-incorrect",
      text: chosenIndex < 0
        ? "Not answered. The answer is " + LK + "."
        : (correct ? "Correct. You chose " + L + "." : "Incorrect. You chose " + L + "; the answer is " + LK + ".")
    }));
    feedback.appendChild(el("h4", { class: "solution-heading", text: "Worked solution" }));
    feedback.appendChild(el("p", { class: "worked-solution", text: question.workedSolution }));
    card.appendChild(feedback);
    container.appendChild(card);
  }

  root.UCATEngine = {
    renderQuestion: renderQuestion,
    revealQuestion: revealQuestion,
    gradeMcq: gradeMcq,
    buildPassagePanel: buildPassagePanel,
    LETTERS: LETTERS,
    _el: el
  };
})(typeof window !== "undefined" ? window : this);
