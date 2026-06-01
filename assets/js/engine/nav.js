/*
 * nav.js — shared navigation chrome + hash-routed view switcher, PLUS the
 * mock-mode keyboard shortcuts and flag-for-review helper.
 *
 *   - Injects a persistent, keyboard-operable nav into a host element.
 *   - Switches between in-page <section data-view-panel="..."> panels, each
 *     mapped to a URL hash (#learn) so views are deep-linkable and Back/Forward
 *     work — client-side, no fetch, no router, works over file://.
 *   - Accessible: <nav> landmark, aria-current on the active link, focus moves to
 *     the panel heading on view change.
 *   - Mock keyboard shortcuts (bindMockShortcuts): Alt+N next, Alt+P previous,
 *     Alt+F flag, Alt+C calculator, A–E select option.
 *   - Flag-for-review (createFlagModel): track flagged + incomplete questions so a
 *     section can warn before it ends.
 *
 * No dependencies; works over file://. Exposes window.UCATNav.
 */
(function (root) {
  "use strict";

  // The 6 user-facing areas. id === data-view-panel attribute AND the URL hash.
  var VIEWS = [
    { id: "home", label: "Home" },
    { id: "learn", label: "Learn" },
    { id: "practice", label: "Practice" },
    { id: "mocks", label: "Mocks" },
    { id: "progress", label: "Progress" },
    { id: "reference", label: "Reference" }
  ];

  function viewExists(id) {
    for (var i = 0; i < VIEWS.length; i++) if (VIEWS[i].id === id) return true;
    return false;
  }

  function viewFromHash() {
    var raw = (root.location && root.location.hash ? root.location.hash : "").replace(/^#/, "");
    return viewExists(raw) ? raw : VIEWS[0].id;
  }

  function injectNav(hostSelector, onNavigate) {
    var host = typeof hostSelector === "string" ? document.querySelector(hostSelector) : hostSelector;
    if (!host) return null;

    var nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.setAttribute("aria-label", "Primary");

    var ul = document.createElement("ul");
    ul.className = "nav-list";

    VIEWS.forEach(function (v) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.className = "nav-link";
      a.href = "#" + v.id;
      a.textContent = v.label;
      a.setAttribute("data-view", v.id);
      li.appendChild(a);
      ul.appendChild(li);
    });
    nav.appendChild(ul);
    host.appendChild(nav);

    function activate(viewId, opts) {
      opts = opts || {};
      if (!viewExists(viewId)) viewId = VIEWS[0].id;

      var links = nav.querySelectorAll(".nav-link");
      for (var i = 0; i < links.length; i++) {
        var isActive = links[i].getAttribute("data-view") === viewId;
        if (isActive) links[i].setAttribute("aria-current", "page");
        else links[i].removeAttribute("aria-current");
      }
      var panels = document.querySelectorAll("[data-view-panel]");
      var active = null;
      for (var j = 0; j < panels.length; j++) {
        var match = panels[j].getAttribute("data-view-panel") === viewId;
        panels[j].hidden = !match;
        if (match) active = panels[j];
      }
      if (root.location && opts.updateHash !== false) {
        try { root.location.hash = viewId; } catch (e) { /* file:// */ }
      }
      if (opts.focus !== false && root.scrollTo) {
        try { root.scrollTo(0, 0); } catch (e) { /* ignore */ }
      }
      if (active && opts.focus !== false) {
        var h = active.querySelector("h2");
        if (h) {
          if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1");
          try { h.focus({ preventScroll: false }); } catch (e) { h.focus(); }
        }
      }
      if (typeof onNavigate === "function") onNavigate(viewId);
    }

    if (root.addEventListener) {
      root.addEventListener("hashchange", function () {
        activate(viewFromHash(), { updateHash: false });
      });
    }

    return { activate: activate, views: VIEWS, viewFromHash: viewFromHash };
  }

  /* ====================================================================== *
   * Flag-for-review model. Tracks which question ids are flagged and lets a   *
   * caller compute the flagged/incomplete set before a section ends.          *
   * ====================================================================== */
  function createFlagModel() {
    var flagged = {};   // id -> true
    return {
      toggle: function (id) { if (flagged[id]) delete flagged[id]; else flagged[id] = true; return !!flagged[id]; },
      set: function (id, on) { if (on) flagged[id] = true; else delete flagged[id]; },
      isFlagged: function (id) { return !!flagged[id]; },
      flaggedIds: function () { return Object.keys(flagged); },
      /**
       * pending — given the section's question ids and a predicate that says
       * whether an id has been answered, return { flagged:[], incomplete:[] }.
       */
      pending: function (allIds, isAnswered) {
        var inc = [];
        (allIds || []).forEach(function (id) { if (!isAnswered(id)) inc.push(id); });
        return { flagged: Object.keys(flagged), incomplete: inc };
      },
      clear: function () { flagged = {}; }
    };
  }

  /* ====================================================================== *
   * Mock-mode keyboard shortcuts.                                            *
   *   Alt+N next · Alt+P previous · Alt+F flag · Alt+C calculator ·          *
   *   A–E select the matching option (1-based letter -> index).              *
   * Returns an unbind() function. Handlers are no-ops if not supplied.       *
   * ====================================================================== */
  function bindMockShortcuts(handlers) {
    handlers = handlers || {};
    function onKey(e) {
      // Ignore when typing in a text field (essay practice etc.).
      var t = e.target;
      if (t && (t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && t.type !== "radio"))) return;

      if (e.altKey) {
        var k = (e.key || "").toLowerCase();
        if (k === "n") { e.preventDefault(); if (handlers.onNext) handlers.onNext(); return; }
        if (k === "p") { e.preventDefault(); if (handlers.onPrev) handlers.onPrev(); return; }
        if (k === "f") { e.preventDefault(); if (handlers.onFlag) handlers.onFlag(); return; }
        if (k === "c") { e.preventDefault(); if (handlers.onCalc) handlers.onCalc(); return; }
        return;
      }
      // A–E option selection (no modifier).
      if (!e.ctrlKey && !e.metaKey) {
        var ch = (e.key || "").toUpperCase();
        if (ch.length === 1 && ch >= "A" && ch <= "E") {
          var idx = ch.charCodeAt(0) - 65; // A->0 .. E->4
          if (handlers.onSelectOption) { e.preventDefault(); handlers.onSelectOption(idx); }
        }
      }
    }
    if (root.addEventListener) root.addEventListener("keydown", onKey);
    return function unbind() { if (root.removeEventListener) root.removeEventListener("keydown", onKey); };
  }

  root.UCATNav = {
    injectNav: injectNav,
    VIEWS: VIEWS,
    viewFromHash: viewFromHash,
    createFlagModel: createFlagModel,
    bindMockShortcuts: bindMockShortcuts
  };
})(typeof window !== "undefined" ? window : this);
