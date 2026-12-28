/**
 * beenabled.org — progressive enhancement only.
 *
 * Everything on this site works with JavaScript disabled. Nothing here creates
 * content, navigation, or state that the page needs in order to function; it
 * only improves things that already work.
 *
 *   1. Display settings   — the mechanism for SC 1.4.8 (user-selectable colors,
 *                           text size, line spacing) and SC 2.3.3 (motion).
 *   2. Nav disclosure     — <details> already opens and closes natively; this
 *                           adds only Escape-to-close and resize cleanup.
 *   3. Forms              — inline validation plus the review-and-confirm step
 *                           required by SC 3.3.6 Error Prevention (All), for
 *                           every form marked [data-confirm-before-send].
 *   4. Resource Hub        — filtering, topic browsing, and the List/Day/Month
 *                           toggle on /resources/. All of it re-arranges
 *                           <li class="listing-card"> markup that is already
 *                           in the page; nothing here can be read only with
 *                           JavaScript on.
 *   5. Blue Envelope search — every state is already in the page; this only
 *                           hides the ones that do not match.
 *   6. Scroll buttons     — opt-in on-screen Up/Down buttons for anyone who
 *                           finds a scroll gesture hard to control precisely.
 *
 * Deliberately absent: carousels, modals, scroll animation, smooth scrolling,
 * tooltips, analytics, and cookie banners. Each of those breaks a Level AAA
 * criterion outright.
 */
(function () {
  "use strict";

  /* Storage can throw outright in some privacy modes, not merely return null. */
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} },
  };

  var root = document.documentElement;

  /* ------------------------------------------------------------------ 1 --
     Display settings.

     Each control maps to one data-* attribute on <html>; the stylesheet does
     the rest. Radio inputs rather than a slider or a <select>, because
     SC 2.5.7 forbids requiring a drag, and SC 3.2.5 forbids a control that
     changes context the moment it is touched.                             */
  var SETTINGS = [
    { name: "theme",       key: "beaa-theme",       attr: "data-theme",       fallback: "auto", label: "Color theme" },
    { name: "text-size",   key: "beaa-text-size",   attr: "data-text-size",   fallback: "100",  label: "Text size" },
    { name: "line-height", key: "beaa-line-height", attr: "data-line-height", fallback: "160",  label: "Line spacing" },
    { name: "motion",      key: "beaa-motion",      attr: "data-motion",      fallback: "auto", label: "Movement" },
  ];

  var panel = document.getElementById("display-settings");

  function apply(setting, value, announce) {
    if (value === setting.fallback) {
      root.removeAttribute(setting.attr);
      store.del(setting.key);
    } else {
      root.setAttribute(setting.attr, value);
      store.set(setting.key, value);
    }
    if (announce) say(setting.label + " set to " + announce);
  }

  var statusEl = panel && panel.querySelector("[data-settings-status]");
  var sayTimer;
  function say(message) {
    if (!statusEl) return;
    /* Clearing first makes repeat announcements actually re-announce. */
    statusEl.textContent = "";
    clearTimeout(sayTimer);
    sayTimer = setTimeout(function () { statusEl.textContent = message; }, 60);
  }

  if (panel) {
    SETTINGS.forEach(function (setting) {
      var inputs = panel.querySelectorAll('input[name="' + setting.name + '"]');
      if (!inputs.length) return;

      /* Reflect what the inline <head> script already applied, so the controls
         agree with the page on first paint. */
      var saved = store.get(setting.key) || setting.fallback;
      Array.prototype.forEach.call(inputs, function (input) {
        input.checked = input.value === saved;
        input.addEventListener("change", function () {
          if (!input.checked) return;
          var text = (input.parentNode.textContent || input.value).trim();
          apply(setting, input.value, text);
        });
      });
    });

    var reset = panel.querySelector("[data-settings-reset]");
    if (reset) {
      reset.addEventListener("click", function () {
        SETTINGS.forEach(function (setting) {
          apply(setting, setting.fallback);
          var input = panel.querySelector(
            'input[name="' + setting.name + '"][value="' + setting.fallback + '"]'
          );
          if (input) input.checked = true;
        });
        say("Display settings reset to their starting values.");
      });
    }
  }

  /* ------------------------------------------------------------------ 2 --
     Nav disclosure. <details>/<summary> is already a keyboard-accessible,
     no-JS disclosure with correct semantics. These are the two behaviors it
     does not give us.                                                     */
  var navToggle = document.querySelector(".nav-toggle");

  if (navToggle) {
    var summary = navToggle.querySelector("summary");

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !navToggle.open) return;
      navToggle.open = false;
      /* Focus must come back to the control that opened it, or the user is
         dropped at the top of the document. */
      if (summary) summary.focus();
    });

    /* Without this the menu can be left open in a layout that no longer shows
       the toggle, stranding it. */
    if (window.matchMedia) {
      var wide = window.matchMedia("(min-width: 56.0625rem)");
      var onChange = function (event) { if (event.matches) navToggle.open = false; };
      if (wide.addEventListener) wide.addEventListener("change", onChange);
      else if (wide.addListener) wide.addListener(onChange);
    }
  }

  /* ------------------------------------------------------------------ 3 --
     Forms with a review-before-send step.

     SC 3.3.6 Error Prevention (All) requires that a submission be reversible,
     checked, or confirmed. We do the latter two: fields are validated with
     visible inline messages, then the whole message is read back for explicit
     confirmation before anything is sent. Nothing here is timed, and nothing
     submits on its own (SC 2.2.3, SC 3.2.5).

     Every field this checks is discovered from the markup — a required input,
     select, or textarea inside a .field, or an input[type=email] — rather
     than a fixed list of ids, so the same code covers every form on the site
     that opts in with [data-confirm-before-send]: currently the contact form,
     the "submit a program" form, the corrections form, and the Blue Envelope form.               */
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-confirm-before-send]"), function (form) {
    var statusBox = form.querySelector("[data-form-status]");
    if (!statusBox) return;
    var confirmed = false;

    /* The browser's own required-field checks stay on for anyone without
       JavaScript. Once this code is running, the inline messages below do
       that job with better wording, so the native bubbles are switched off. */
    form.setAttribute("novalidate", "");

    /* A listing's own "Did we get it wrong?" link carries the listing's name
       in the address, so nobody has to retype it. Set as plain text only. */
    Array.prototype.forEach.call(form.querySelectorAll("[data-prefill]"), function (input) {
      var given = new URLSearchParams(window.location.search).get(input.getAttribute("data-prefill"));
      if (given && !input.value) input.value = given.slice(0, 200);
    });

    function rulesFor() {
      var rules = [];
      Array.prototype.forEach.call(form.querySelectorAll(".field [required]"), function (input) {
        rules.push({
          id: input.id,
          test: function (v) { return v.trim().length > 0; },
          message: input.getAttribute("data-required-message") || "Please fill in this box before sending.",
        });
      });
      Array.prototype.forEach.call(form.querySelectorAll('.field input[type="email"]'), function (input) {
        rules.push({
          id: input.id,
          /* Empty is fine when the field is optional. Only a filled-in address is checked. */
          test: function (v) { return v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
          message: "That email address does not look complete. Check it, or clear the box if you do not want a reply by email.",
        });
      });
      return rules;
    }

    function setError(rule, ok) {
      var input = document.getElementById(rule.id);
      var errorEl = document.getElementById(rule.id + "-error");
      var field = input && input.closest(".field");
      if (!input || !errorEl || !field) return;

      if (ok) {
        field.classList.remove("field--invalid");
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
        input.setAttribute("aria-describedby", rule.id + "-hint");
      } else {
        field.classList.add("field--invalid");
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = rule.message;
        input.setAttribute("aria-describedby", rule.id + "-hint " + rule.id + "-error");
      }
    }

    function validate() {
      var firstBad = null;
      rulesFor().forEach(function (rule) {
        var input = document.getElementById(rule.id);
        if (!input) return;
        var ok = rule.test(input.value);
        setError(rule, ok);
        if (!ok && !firstBad) firstBad = input;
      });
      return firstBad;
    }

    /* Re-check a field once the user has left it, but never while they are
       still typing — mid-typing errors are noise. */
    Array.prototype.forEach.call(form.querySelectorAll(".field input, .field select, .field textarea"), function (input) {
      input.addEventListener("blur", function () {
        if (input.value.trim() === "" && !input.hasAttribute("required")) return;
        /* Deferred one tick: showing or hiding the error text changes this
           field's height. Doing that synchronously, inside blur, lands
           mid-click when the blur was itself caused by pressing a nearby
           button (e.g. "Send") — the button moves between mousedown and
           mouseup and the click is silently lost. A tick later, the click
           has already finished landing on a still-stable layout. */
        setTimeout(function () {
          rulesFor().forEach(function (rule) {
            if (rule.id === input.id) setError(rule, rule.test(input.value));
          });
        }, 0);
      });
    });

    /* Reads every .field and checked checkbox group back in document order,
       so the review step needs no per-form list of what to show. */
    function fieldRows() {
      var rows = [];
      Array.prototype.forEach.call(form.querySelectorAll(".field"), function (field) {
        var label = field.querySelector("label");
        var control = field.querySelector("input, select, textarea");
        if (!label || !control) return;
        var text = label.textContent.replace(/\s*\((optional|required)\)\s*$/i, "").trim();
        var value = control.tagName === "SELECT"
          ? (control.selectedIndex > -1 ? control.options[control.selectedIndex].text : "")
          : control.value.trim();
        rows.push([text, value || "Not given"]);
      });
      Array.prototype.forEach.call(form.querySelectorAll("fieldset"), function (fieldset) {
        var legend = fieldset.querySelector("legend");
        var boxes = fieldset.querySelectorAll("input[type=checkbox]:checked");
        if (!legend || !boxes.length) return;
        var value = Array.prototype.map.call(boxes, function (box) {
          var label = box.closest("label");
          return (label ? label.textContent : box.value).trim();
        }).join(", ");
        rows.push([legend.textContent.replace(/\s*\([^)]*\)\s*$/, "").trim(), value]);
      });
      return rows;
    }

    function review() {
      var headingId = form.id + "-review-heading";
      statusBox.innerHTML =
        '<div class="in-short" role="group" aria-labelledby="' + headingId + '">' +
        '<h3 id="' + headingId + '" tabindex="-1">Check this before you send it</h3>' +
        "<p>Nothing has been sent yet. Read it over, then choose.</p>" +
        '<dl class="def-list">' +
        fieldRows().map(function (r) {
          return "<div><dt>" + escapeHtml(r[0]) + "</dt><dd>" +
                 escapeHtml(r[1]).replace(/\n/g, "<br>") + "</dd></div>";
        }).join("") +
        "</dl>" +
        '<p class="btn-row">' +
        '<button type="submit" class="btn btn--primary" data-really-send>Yes, send this</button>' +
        '<button type="button" class="btn btn--secondary" data-go-back>No, go back and edit it</button>' +
        "</p></div>";

      confirmed = true;

      var heading = document.getElementById(headingId);
      if (heading) heading.focus();

      var back = statusBox.querySelector("[data-go-back]");
      if (back) {
        back.addEventListener("click", function () {
          confirmed = false;
          statusBox.innerHTML = "";
          var firstField = form.querySelector(".field input, .field select, .field textarea");
          if (firstField) firstField.focus();
        });
      }
    }

    form.addEventListener("submit", function (event) {
      var firstBad = validate();

      if (firstBad) {
        event.preventDefault();
        confirmed = false;
        statusBox.innerHTML = "";
        firstBad.focus();
        return;
      }

      /* First valid submit shows the review. The second one is the real send. */
      if (!confirmed) {
        event.preventDefault();
        review();
      }
    });
  });

  /* ------------------------------------------------------------------ 4 --
     Resource Hub & Calendar (/resources/): filtering, topic browsing, and
     the List / Day / Month toggle. Every program is already a plain
     <li class="listing-card" data-county="…" data-dates="…" …> in the
     page; this only sorts, shows, hides, and regroups that existing markup — it
     never fetches or invents content of its own. */
  var hubList = document.getElementById("hubList");

  if (hubList) {
    var hubEmpty = document.getElementById("hubEmpty");
    var hubCount = document.getElementById("hubCount");
    var hubCountTimer;
    var hubPast = document.getElementById("hubPast");
    var hubPastList = document.getElementById("hubPastList");
    var hubPastCount = document.getElementById("hubPastCount");
    var hubMoreWrap = document.getElementById("hubMoreWrap");
    var hubMoreText = document.getElementById("hubMoreText");
    var hubMore = document.getElementById("hubMore");
    var PAGE_SIZE = 20;
    var shownLimit = PAGE_SIZE;
    var allCards = Array.prototype.slice.call(document.querySelectorAll("#hubList .listing-card, #hubPastList .listing-card"));

    var hubFilters = { topic: "", county: "", agencyType: "", disabilityType: "", search: "" };

    function splitList(s) {
      return (s || "").split(",").map(function (v) { return v.trim(); });
    }

    function cardMatchesFilters(card) {
      var d = card.dataset;
      if (hubFilters.topic && splitList(d.category).indexOf(hubFilters.topic) === -1) return false;
      if (hubFilters.county && splitList(d.county).indexOf(hubFilters.county) === -1) return false;
      if (hubFilters.agencyType && d.agencyType !== hubFilters.agencyType) return false;
      if (hubFilters.disabilityType && d.disabilityType !== hubFilters.disabilityType) return false;
      if (hubFilters.search) {
        var hay = ((d.title || "") + " " + (card.textContent || "")).toLowerCase();
        if (hay.indexOf(hubFilters.search.toLowerCase()) === -1) return false;
      }
      return true;
    }

    function pad(n) { return n < 10 ? "0" + n : String(n); }
    function isoOf(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
    function datesOf(card) { return (card.dataset.dates || "").split(" ").filter(Boolean); }

    /* A listing is past once its last date is behind us. Repeating and
       ongoing programs only end if they carry a data-until date. */
    var todayIso = isoOf(new Date());
    function isPast(card) {
      var d = card.dataset;
      if (d.until) return d.until < todayIso;
      if (d.ongoing === "true" || d.recurring === "true") return false;
      var dates = datesOf(card);
      return dates.length > 0 && dates[dates.length - 1] < todayIso;
    }
    function nextDate(card) {
      return datesOf(card).filter(function (x) { return x >= todayIso; })[0] || "9999";
    }
    /* No known date left to show, but still running. */
    function isUndated(card) { return !isPast(card) && nextDate(card) === "9999"; }

    /* The page was sorted on the day it was built. Sort again for today:
       soonest first, and anything that has passed since moves to Past events. */
    var currentCards = allCards.filter(function (c) { return !isPast(c); }).sort(function (a, b) {
      return nextDate(a) < nextDate(b) ? -1 : nextDate(a) > nextDate(b) ? 1 : 0;
    });
    var pastCards = allCards.filter(isPast);
    currentCards.forEach(function (c) { hubList.appendChild(c); });
    if (hubPastList) pastCards.forEach(function (c) { if (c.parentNode !== hubPastList) hubPastList.insertBefore(c, hubPastList.firstChild); });

    var LONG_DATE = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    var MONTH_YEAR = { month: "long", year: "numeric" };

    /* A plain-text copy of a listing card for the Day/Month agenda views.
       Its own <h3> is demoted to bold text there, so the page never carries
       the same heading twice at once (SC 1.3.1). */
    function agendaCardHtml(card) {
      var clone = card.cloneNode(true);
      clone.hidden = false;
      var heading = clone.querySelector("h3");
      if (heading) {
        var p = document.createElement("p");
        p.innerHTML = "<strong>" + heading.innerHTML + "</strong>";
        heading.replaceWith(p);
      }
      return clone.outerHTML;
    }

    function filtersActive() {
      return Object.keys(hubFilters).some(function (k) { return hubFilters[k] !== ""; });
    }

    function renderList() {
      var visible = 0;
      currentCards.forEach(function (card) {
        var match = cardMatchesFilters(card);
        if (match) visible++;
        card.hidden = !match || visible > shownLimit;
      });
      var pastVisible = 0;
      pastCards.forEach(function (card) {
        card.hidden = !cardMatchesFilters(card);
        if (!card.hidden) pastVisible++;
      });
      if (hubPast) hubPast.hidden = pastVisible === 0;
      if (hubPastCount) hubPastCount.textContent = pastVisible;
      if (hubMoreWrap) {
        hubMoreWrap.hidden = visible <= shownLimit;
        hubMoreText.textContent = "Showing " + Math.min(visible, shownLimit) + " of " + visible + ".";
        hubMore.textContent = "Show " + Math.min(PAGE_SIZE, Math.max(visible - shownLimit, 0)) + " more programs";
      }
      /* Sighted users watch the list change; this is the same news for a
         screen reader (SC 4.1.3). Silent until a filter is in play, so the
         page does not announce itself on load, and held back a moment so
         typing in the search box does not announce once per keystroke. */
      if (hubCount) {
        clearTimeout(hubCountTimer);
        hubCountTimer = setTimeout(function () {
          hubCount.textContent = filtersActive() && currentCards.length
            ? visible + " of " + currentCards.length + " programs match."
            : "";
        }, 400);
      }
      if (!hubEmpty) return;
      if (!allCards.length) {
        hubEmpty.innerHTML = 'No programs are listed here yet. <a href="/resources/submit/">Submit a program</a> to help us start filling this in.';
        hubEmpty.hidden = false;
      } else if (visible === 0 && pastVisible > 0) {
        hubEmpty.innerHTML = 'Nothing coming up matches those filters. Look under Past events, just below, or <a href="/resources/submit/">tell us about a program we are missing</a>.';
        hubEmpty.hidden = false;
      } else if (visible === 0) {
        hubEmpty.innerHTML = 'Nothing matches those filters. <a href="/resources/submit/">Tell us about a program we are missing</a>, or try different filters.';
        hubEmpty.hidden = false;
      } else {
        hubEmpty.hidden = true;
      }
    }

    var dayLabel = document.getElementById("hubDayLabel");
    var dayAgenda = document.getElementById("hubDayAgenda");
    var currentDay = new Date();

    function renderDay() {
      if (!dayLabel || !dayAgenda) return;
      dayLabel.textContent = new Intl.DateTimeFormat("en-US", LONG_DATE).format(currentDay);
      var iso = isoOf(currentDay);
      var onDay = allCards.filter(function (c) {
        return cardMatchesFilters(c) && datesOf(c).indexOf(iso) !== -1;
      });
      var ongoing = allCards.filter(function (c) {
        return cardMatchesFilters(c) && isUndated(c);
      });
      dayAgenda.innerHTML =
        "<p><strong>That day</strong></p>" +
        (onDay.length
          ? '<ul class="listing-list">' + onDay.map(agendaCardHtml).join("") + "</ul>"
          : "<p>Nothing scheduled for this day.</p>") +
        (ongoing.length
          ? '<details class="hub-past"><summary>Programs without a set date (' + ongoing.length + ')</summary><ul class="listing-list">' + ongoing.map(agendaCardHtml).join("") + "</ul></details>"
          : "");
    }

    var monthLabel = document.getElementById("hubMonthLabel");
    var monthAgenda = document.getElementById("hubMonthAgenda");
    var currentMonth = new Date();

    function renderMonth() {
      if (!monthLabel || !monthAgenda) return;
      monthLabel.textContent = new Intl.DateTimeFormat("en-US", MONTH_YEAR).format(currentMonth);
      var y = currentMonth.getFullYear();
      var m = currentMonth.getMonth();
      var ym = y + "-" + pad(m + 1);
      function firstInMonth(c) {
        return datesOf(c).filter(function (x) { return x.slice(0, 7) === ym; })[0];
      }
      var inMonth = allCards.filter(function (c) {
        return cardMatchesFilters(c) && firstInMonth(c);
      }).sort(function (a, b) { return firstInMonth(a) < firstInMonth(b) ? -1 : 1; });
      monthAgenda.innerHTML = inMonth.length
        ? '<ul class="listing-list">' + inMonth.map(agendaCardHtml).join("") + "</ul>"
        : "<p>Nothing scheduled this month.</p>";
    }

    function rerender() { shownLimit = PAGE_SIZE; renderList(); renderDay(); renderMonth(); }

    /* Move focus to the first newly shown listing, so a keyboard or screen
       reader user carries on from where they were, not from the button. */
    if (hubMore) hubMore.addEventListener("click", function () {
      var before = currentCards.filter(function (c) { return !c.hidden; }).length;
      shownLimit += PAGE_SIZE;
      renderList();
      var first = currentCards.filter(function (c) { return !c.hidden; })[before];
      var heading = first && first.querySelector("h3");
      if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus(); }
    });

    var countySel = document.getElementById("hubCounty");
    var agencySel = document.getElementById("hubAgencyType");
    var disabilitySel = document.getElementById("hubDisability");
    var searchInput = document.getElementById("hubSearch");

    if (countySel) countySel.addEventListener("change", function () { hubFilters.county = countySel.value; rerender(); });
    if (agencySel) agencySel.addEventListener("change", function () { hubFilters.agencyType = agencySel.value; rerender(); });
    if (disabilitySel) disabilitySel.addEventListener("change", function () { hubFilters.disabilityType = disabilitySel.value; rerender(); });
    if (searchInput) searchInput.addEventListener("input", function () { hubFilters.search = searchInput.value; rerender(); });

    var topicButtons = document.querySelectorAll("#hubTopics .chip");
    Array.prototype.forEach.call(topicButtons, function (btn) {
      btn.addEventListener("click", function () {
        var wasActive = btn.getAttribute("aria-pressed") === "true";
        Array.prototype.forEach.call(topicButtons, function (b) { b.setAttribute("aria-pressed", "false"); });
        hubFilters.topic = wasActive ? "" : btn.getAttribute("data-topic");
        if (!wasActive) btn.setAttribute("aria-pressed", "true");
        rerender();
      });
    });

    var viewButtons = document.querySelectorAll(".view-toggle button");
    var panels = {
      list: document.getElementById("hubListPanel"),
      day: document.getElementById("hubDayPanel"),
      month: document.getElementById("hubMonthPanel"),
    };
    var focusTargets = { list: null, day: dayLabel, month: monthLabel };

    Array.prototype.forEach.call(viewButtons, function (btn) {
      btn.addEventListener("click", function () {
        var view = btn.getAttribute("data-view");
        Array.prototype.forEach.call(viewButtons, function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        Object.keys(panels).forEach(function (key) {
          if (panels[key]) panels[key].hidden = key !== view;
        });
        if (focusTargets[view]) focusTargets[view].focus();
      });
    });

    var dayPrev = document.getElementById("hubDayPrev");
    var dayNext = document.getElementById("hubDayNext");
    if (dayPrev) dayPrev.addEventListener("click", function () { currentDay.setDate(currentDay.getDate() - 1); renderDay(); });
    if (dayNext) dayNext.addEventListener("click", function () { currentDay.setDate(currentDay.getDate() + 1); renderDay(); });

    var monthPrev = document.getElementById("hubMonthPrev");
    var monthNext = document.getElementById("hubMonthNext");
    if (monthPrev) monthPrev.addEventListener("click", function () { currentMonth.setMonth(currentMonth.getMonth() - 1); renderMonth(); });
    if (monthNext) monthNext.addEventListener("click", function () { currentMonth.setMonth(currentMonth.getMonth() + 1); renderMonth(); });

    rerender();
  }

  /* ------------------------------------------------------------------ 5 --
     Blue Envelope directory search. Every state is already rendered in the
     page; this only hides the ones that do not match the search box, and
     nothing depends on it — with JavaScript off, the full list stays
     visible and browsable.                                              */
  var beSearch = document.getElementById("be-search");
  if (beSearch) {
    var beCards = Array.prototype.slice.call(
      document.querySelectorAll("#be-state-list .state-card")
    );
    var beCount = document.getElementById("be-result-count");
    var beHint = document.querySelector("[data-be-hint]");
    if (beHint) {
      beHint.textContent = "Type to filter the list below by state, city, county, or agency.";
    }

    beSearch.addEventListener("input", function () {
      var q = beSearch.value.trim().toLowerCase();
      var shown = 0;
      beCards.forEach(function (card) {
        var match = !q || (card.dataset.search || "").indexOf(q) !== -1;
        card.hidden = !match;
        if (match) shown++;
      });
      if (beCount) {
        if (q) {
          beCount.hidden = false;
          beCount.textContent = "Showing " + shown + " of " + beCards.length + " states.";
        } else {
          beCount.hidden = true;
          beCount.textContent = "";
        }
      }
    });
  }

  /* ------------------------------------------------------------------ 6 --
     On-screen scroll buttons. Opt-in from Display settings, for anyone who
     finds a scroll gesture (wheel, trackpad, touch drag) hard to control
     precisely — a tap or click steps the page a fixed amount instead. No
     scroll animation, same as the rest of the site (see the file header).
     The buttons are only ever created when the setting is on, not hidden
     with CSS, so nothing extra sits in the page for anyone who leaves this
     off — which is everyone, until they turn it on. */
  var scrollToggle = document.getElementById("scroll-buttons-toggle");
  var SCROLL_KEY = "beaa-scroll-buttons";
  var scrollNav = null;

  function stepPage(direction) {
    window.scrollBy(0, window.innerHeight * 0.85 * direction);
  }

  function buildScrollNav() {
    var nav = document.createElement("div");
    nav.className = "scroll-nav";
    nav.innerHTML =
      '<button type="button" class="scroll-nav__btn" data-dir="-1" aria-label="Scroll up">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 15l6-6 6 6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>' +
      "</button>" +
      '<button type="button" class="scroll-nav__btn" data-dir="1" aria-label="Scroll down">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>' +
      "</button>";
    Array.prototype.forEach.call(nav.querySelectorAll("button"), function (btn) {
      btn.addEventListener("click", function () {
        stepPage(Number(btn.getAttribute("data-dir")));
      });
    });
    return nav;
  }

  function setScrollButtons(on) {
    if (on && !scrollNav) {
      scrollNav = buildScrollNav();
      document.body.appendChild(scrollNav);
    } else if (!on && scrollNav) {
      scrollNav.remove();
      scrollNav = null;
    }
    /* The stylesheet reads this to keep focus-scrolled elements clear of the
       fixed buttons (SC 2.4.12). */
    if (on) root.setAttribute("data-scroll-buttons", "on");
    else root.removeAttribute("data-scroll-buttons");
  }

  if (scrollToggle) {
    var scrollOn = store.get(SCROLL_KEY) === "on";
    scrollToggle.checked = scrollOn;
    setScrollButtons(scrollOn);
    scrollToggle.addEventListener("change", function () {
      setScrollButtons(scrollToggle.checked);
      if (scrollToggle.checked) store.set(SCROLL_KEY, "on");
      else store.del(SCROLL_KEY);
      say("On-screen scroll buttons " + (scrollToggle.checked ? "shown" : "hidden") + ".");
    });
  }
})();
