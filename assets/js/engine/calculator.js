/*
 * calculator.js — floating basic on-screen calculator (DM / QR only).
 *
 * Mirrors the UCAT's simple four-function calculator: + − × ÷, decimal point,
 * clear (C) and clear-entry (CE), and equals. It is mounted only for the
 * sections that allow it (Decision Making and Quantitative Reasoning) and is
 * toggled by a button and the Alt+C shortcut.
 *
 * No dependencies, no eval — arithmetic is a tiny two-operand state machine
 * (matching a real basic calculator, which has no operator precedence). Works
 * over file://. Exposes window.UCATCalculator.
 */
(function (root) {
  "use strict";

  function E(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) {
      if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }

  function create() {
    var panel = null, display = null, mounted = false;

    // Calculator state (basic, left-to-right, no precedence).
    var current = "0";    // the string shown
    var stored = null;    // the left operand
    var op = null;        // pending operator
    var resetNext = false; // next digit starts a fresh entry

    function fmt(n) {
      if (!isFinite(n)) return "Error";
      // Trim float noise; show up to 10 significant digits.
      var s = String(Math.round(n * 1e8) / 1e8);
      return s;
    }
    function show() { if (display) display.textContent = current; }

    function inputDigit(d) {
      if (resetNext || current === "0") { current = (d === "." ? "0." : d); resetNext = false; }
      else if (d === "." ) { if (current.indexOf(".") === -1) current += "."; }
      else current += d;
      show();
    }
    function applyOp(nextOp) {
      var val = parseFloat(current);
      if (op && !resetNext) {
        val = compute(stored, val, op);
        current = fmt(val);
        show();
      }
      stored = parseFloat(current);
      op = nextOp;
      resetNext = true;
    }
    function compute(a, b, o) {
      switch (o) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return b === 0 ? NaN : a / b;
        default: return b;
      }
    }
    function equals() {
      if (op === null) return;
      var val = compute(stored, parseFloat(current), op);
      current = fmt(val);
      op = null; stored = null; resetNext = true;
      show();
    }
    function clearAll() { current = "0"; stored = null; op = null; resetNext = false; show(); }
    function clearEntry() { current = "0"; resetNext = false; show(); }
    function plusMinus() { current = fmt(parseFloat(current) * -1); resetNext = false; show(); }
    function percent() { current = fmt(parseFloat(current) / 100); resetNext = false; show(); }

    function build() {
      panel = E("div", { class: "calc-panel", role: "dialog", "aria-label": "On-screen calculator", hidden: "hidden" });
      var head = E("div", { class: "calc-head" }, [
        E("span", { class: "calc-title", text: "Calculator" })
      ]);
      var closeBtn = E("button", { type: "button", class: "calc-close", "aria-label": "Close calculator", text: "✕" });
      closeBtn.addEventListener("click", function () { hide(); });
      head.appendChild(closeBtn);
      panel.appendChild(head);

      display = E("div", { class: "calc-display", "aria-live": "polite", text: "0" });
      panel.appendChild(display);

      var keys = [
        ["C", "CE", "±", "/"],
        ["7", "8", "9", "*"],
        ["4", "5", "6", "-"],
        ["1", "2", "3", "+"],
        ["0", ".", "%", "="]
      ];
      var grid = E("div", { class: "calc-grid" });
      keys.forEach(function (rowKeys) {
        rowKeys.forEach(function (k) {
          var cls = "calc-key";
          if ("+-*/=".indexOf(k) !== -1) cls += " calc-op";
          if (k === "C" || k === "CE") cls += " calc-clear";
          var btn = E("button", { type: "button", class: cls, text: (k === "*" ? "×" : k === "/" ? "÷" : k) });
          btn.addEventListener("click", function () { handleKey(k); });
          grid.appendChild(btn);
        });
      });
      panel.appendChild(grid);
      return panel;
    }

    function handleKey(k) {
      if (/^[0-9.]$/.test(k)) inputDigit(k);
      else if (k === "+" || k === "-" || k === "*" || k === "/") applyOp(k);
      else if (k === "=") equals();
      else if (k === "C") clearAll();
      else if (k === "CE") clearEntry();
      else if (k === "±") plusMinus();
      else if (k === "%") percent();
    }

    function mount(hostSelector) {
      if (mounted) return;
      var host = typeof hostSelector === "string" ? document.querySelector(hostSelector) : hostSelector;
      if (!host) host = document.body;
      host.appendChild(build());
      mounted = true;
    }
    function unmount() {
      if (panel && panel.parentNode) panel.parentNode.removeChild(panel);
      panel = null; display = null; mounted = false; clearAll();
    }
    function show_() { if (panel) { panel.hidden = false; } }
    function hide() { if (panel) panel.hidden = true; }
    function toggle() { if (panel) panel.hidden ? show_() : hide(); }
    function isMounted() { return mounted; }
    function isVisible() { return !!(panel && !panel.hidden); }

    return {
      mount: mount,
      unmount: unmount,
      toggle: toggle,
      show: show_,
      hide: hide,
      isMounted: isMounted,
      isVisible: isVisible,
      // test seams
      _press: handleKey,
      _value: function () { return current; }
    };
  }

  root.UCATCalculator = { create: create };
})(typeof window !== "undefined" ? window : this);
