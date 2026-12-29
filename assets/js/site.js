/* Dabbler website behaviour: menu, sport chips, store links, public feed, forms. No dependencies. */
(function () {
  var C = window.DABBLER || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  var icon = function (n, cls) { return '<svg class="icon ' + (cls || "") + '" aria-hidden="true"><use href="assets/img/icons.svg#i-' + n + '"/></svg>'; };
  var EMOJI = { football: "⚽", padel: "🎾", gym: "🏋️", basketball: "🏀", tennis: "🎾", volleyball: "🏐", badminton: "🏸", cricket: "🏏", running: "🏃", swimming: "🏊‍♂️", cycling: "🚴" };
  var emoji = function (s) { return '<span class="emoji emoji--24" aria-hidden="true">' + (EMOJI[s] || "🏅") + "</span>"; };
  var TILE = { football: "tile--sport", basketball: "tile--active", tennis: "tile--social" };

  // mobile menu
  var nav = $("#nav"), btn = $(".nav-menu");
  if (btn) btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // hero sport chips -> hidden input of the search form
  var form = $("[data-search]");
  if (form) $$("[data-sport]", form).forEach(function (chip) {
    chip.addEventListener("click", function () {
      $$("[data-sport]", form).forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
      form.elements.sport.value = chip.getAttribute("data-sport");
    });
  });

  // store links
  var ua = navigator.userAgent || "";
  var platform = /iPhone|iPad|iPod/.test(ua) ? "ios" : /Android/.test(ua) ? "android" : "";
  $$("[data-store]").forEach(function (a) {
    var k = a.getAttribute("data-store");
    var url = k === "ios" ? C.iosUrl : k === "android" ? C.androidUrl : C.appUrl;
    if (url) a.href = url;
    else if ($("[data-download]") && k !== "web") { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); a.style.opacity = ".5"; }
  });
  if ($("[data-download]") && platform) {
    var target = platform === "ios" ? C.iosUrl : C.androidUrl;
    if (target) location.replace(target);
  }

  // public feed: a section shows only when it has at least data-min items
  var render = {
    games: function (g) {
      return '<a class="card card--white card--p24 stack g5" href="' + esc(g.url || C.appUrl) + '">' +
        '<div class="row g4"><span class="tile ' + (TILE[g.sport] || "") + '">' + emoji(g.sport) + '</span>' +
        '<div class="stack g2"><span class="t-headline">' + esc(g.title) + '</span><span class="t-footnote muted">' + esc([g.venue, g.area].filter(Boolean).join(", ")) + '</span></div></div>' +
        '<div class="row g3 t-footnote soft">' + icon("calendar-1", "icon--16") + esc(g.when) + '</div>' +
        '<div class="row between"><span class="badge badge--success">' + esc(g.count) + '</span><span class="btn btn--primary btn--sm">Join</span></div></a>';
    },
    classes: function (c) {
      return '<a class="card card--white card--p24 stack g5" href="' + esc(c.url || C.appUrl) + '">' +
        '<div class="row g4"><span class="tile">' + icon(c.kind === "Course" ? "calendar-2" : "ticket-2", "icon--24") + '</span>' +
        '<div class="stack g2"><span class="t-headline">' + esc(c.title) + '</span><span class="t-footnote muted">' + esc([c.kind, c.area].filter(Boolean).join(" · ")) + '</span></div></div>' +
        '<div class="row g5 wrap-row t-footnote soft"><span class="row g2">' + icon("calendar-1", "icon--16") + esc(c.when) + '</span>' +
        (c.length ? '<span class="row g2">' + icon("timer", "icon--16") + esc(c.length) + '</span>' : "") +
        (c.spots ? '<span class="row g2">' + icon("profile-2user", "icon--16") + esc(c.spots) + '</span>' : "") + '</div>' +
        '<div class="row between wrap-row g3"><span class="badge badge--brand">' + esc(c.price ? c.price + " · pay the coach directly" : "Pay the coach directly") + '</span><span class="btn btn--primary btn--sm">Save your spot</span></div></a>';
    },
    venues: function (v) {
      return '<div class="lrow" style="align-items:center"><span class="tile tile--ink">' + icon("location", "icon--24") + '</span>' +
        '<div class="stack g2" style="flex:1"><span class="t-headline">' + esc(v.name) + '</span><span class="t-footnote muted">' + esc(v.area) + '</span></div>' +
        '<span class="badge badge--brand">' + icon("profile-2user", "icon--14") + 'Added by players</span></div>';
    }
  };
  var feeds = $$("[data-feed]");
  if (C.feedUrl && feeds.length) {
    var when = function (iso) {
      if (!iso) return "";
      var d = new Date(iso), tz = { timeZone: "Asia/Dubai" };
      return d.toLocaleDateString("en-GB", Object.assign({ weekday: "short" }, tz)) + " · " +
        d.toLocaleTimeString("en-US", Object.assign({ hour: "numeric", minute: "2-digit" }, tz));
    };
    var shape = function (data) {
      (data.games || []).forEach(function (g) {
        g.when = g.when || when(g.start_at);
        if (!g.title) g.title = (g.sport ? g.sport.charAt(0).toUpperCase() + g.sport.slice(1) : "Open") + " game";
        if (g.count != null && g.capacity) g.count = g.count + " of " + g.capacity + " in";
        else if (g.count != null) g.count = g.count + " going";
      });
      (data.classes || []).forEach(function (c) {
        c.when = c.when || when(c.start_at);
        if (c.length_min) c.length = c.length_min + " min";
        if (c.spots_left != null) c.spots = c.spots_left + " spots left";
        if (c.price_aed != null) c.price = +c.price_aed ? "AED " + (+c.price_aed) : "Free";
      });
      return data;
    };
    var isRpc = /\/rpc\//.test(C.feedUrl);
    fetch(C.feedUrl, isRpc
      ? { method: "POST", credentials: "omit", headers: { "Content-Type": "application/json", apikey: C.formKey }, body: "{}" }
      : { credentials: "omit" }
    ).then(function (r) { return r.ok ? r.json() : {}; }).then(shape).then(function (data) {
      feeds.forEach(function (sec) {
        var key = sec.getAttribute("data-feed"), items = (data && data[key]) || [];
        if (items.length < +(sec.getAttribute("data-min") || 1)) return;
        $("[data-feed-list]", sec).innerHTML = items.slice(0, 6).map(render[key]).join("");
        sec.hidden = false;
      });
    }).catch(function () {});
  }

  // forms: post to formEndpoint, or open a filled-in email
  $$("[data-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = $("[data-form-status]", f), fields = {};
      $$("input,textarea,select", f).forEach(function (el) { if (el.name) fields[el.name] = el.value.trim(); });
      fields.form = f.getAttribute("data-form");
      if (C.formEndpoint) {
        status.textContent = "Sending…";
        var row = {};
        ["form", "name", "email", "contact", "role", "sport", "topic", "message"].forEach(function (k) { if (fields[k]) row[k] = fields[k]; });
        var headers = { "Content-Type": "application/json", "Prefer": "return=minimal" };
        if (C.formKey) { headers.apikey = C.formKey; }
        fetch(C.formEndpoint, { method: "POST", headers: headers, body: JSON.stringify(row) })
          .then(function (r) { if (!r.ok) throw 0; f.reset(); status.textContent = "Sent. We will get back to you."; })
          .catch(function () { status.textContent = "That did not send. Email us at " + C.email + "."; });
      } else {
        var subject = fields.form === "partner" ? "Partner: " + (fields.name || "") : "Help: " + (fields.topic || fields.name || "");
        var body = Object.keys(fields).filter(function (k) { return k !== "form" && fields[k]; }).map(function (k) { return k + ": " + fields[k]; }).join("\n");
        location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        status.textContent = "Your email app should open with this message.";
      }
    });
  });
})();
