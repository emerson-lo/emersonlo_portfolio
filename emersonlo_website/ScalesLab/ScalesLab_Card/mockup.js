/* Scales Lab Architects: desktop monitor mockup for the home page card.
   The page is rebuilt from scaleslab-site (header, hero slideshow, Work,
   Services, About, Contact and thanks.html) at the site's real size, a
   1600 x 1000 window. No React here: the markup is built once, and each frame
   only sets transforms, opacity and the text typed into the form.
   Runtime messages are the same as the other cards ({pikspot:'play'|'pause'}),
   so the home page's .tile__mock script drives this one too.
   ?autoplay plays straight away; ?t=<seconds> shows one frame. */
(function () {

  /* ── timing ─────────────────────────────────────────────────────────── */
  var TOTAL = 23;          // seconds per loop

  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var prog = function (T, a, b) { return clamp((T - a) / (b - a), 0, 1); };
  var mix = function (a, b, p) { return a + (b - a) * p; };
  var inOutCubic = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var inOutQuart = function (t) { return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2; };
  var outQuint = function (t) { return 1 - Math.pow(1 - t, 5); };   // close to the site's cubic-bezier(0.23, 1, 0.32, 1)
  var ease = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };

  /* ── content (copied from the site) ─────────────────────────────────── */
  var T_ = {
    logos: ['t-logos.jpg', 520, 614, 'Logos Evangelical Seminary, Building A', 'Institutional'],
    arcadia: ['t-arcadia.jpg', 520, 352, 'Arcadia Medical Offices', 'Healthcare'],
    holiday: ['t-holiday.jpg', 520, 293, 'Holiday Inn', 'Hospitality'],
    pico: ['t-pico.jpg', 520, 325, 'Pico Fairfax Mixed-use', 'Housing'],
    strathmore: ['t-strathmore.jpg', 520, 325, 'Strathmore Place', 'Housing'],
    robinson: ['t-robinson.jpg', 520, 290, 'Robinson 3×3', 'Housing'],
    rye: ['t-rye.jpg', 520, 772, 'Rye Canyon Medical Center', 'Healthcare'],
    prospect: ['t-prospect.jpg', 520, 290, 'Prospect Villa', 'Housing'],
    cooffice: ['t-cooffice.jpg', 520, 347, 'CoOffice', 'Commercial'],
    duarte: ['t-duarte.jpg', 520, 241, 'Duarte Road Medical Building', 'Healthcare'],
    furniture: ['t-furniture.jpg', 520, 347, 'Furniture Showroom', 'Commercial'],
    dg: ['t-dg.jpg', 520, 290, 'D &amp; G Mixed-use', 'Housing']
  };
  var DK_COLS = [['logos', 'arcadia', 'holiday', 'dg'], ['pico', 'rye', 'cooffice', 'strathmore'], ['prospect', 'furniture', 'robinson', 'duarte']];
  var FILTERS = ['All', 'Housing', 'Commercial', 'Hospitality', 'Healthcare', 'Institutional'];
  var CARDS = [
    ['Housing', ['Multifamily', 'Mixed-use', 'Single-family residences', 'Small lot subdivisions', 'Townhomes', 'ADUs and pre-approved plans']],
    ['Commercial', ['Shopping centers', 'Street retail', 'Entertainment', 'Office buildings', 'Coworking', 'Office renovations']],
    ['Hospitality', ['Hotels', 'Hotel renovations', 'Restaurants']],
    ['Industrial', ['Industrial buildings', 'Showrooms']],
    ['Healthcare', ['Medical office buildings', 'Medical centers']],
    ['Institutional', ['Educational', 'Religious']]
  ];
  var PHASES = [
    ['01', 'Planning &amp; Approvals', 'Find out what you can build, then get it approved.', ['Entitlement', 'Master planning', 'Feasibility studies', 'Programming and space planning', 'Conceptual and schematic design', 'Density bonus strategies']],
    ['02', 'Delivery', 'Drawings, permits and support through construction.', ['Construction documents', 'Bidding assistance', 'Permit processing', 'Equipment layout and utilities', 'ADA accessibility', 'Construction administration', 'Design-build with our construction partner']],
    ['03', 'Presentation &amp; Brand', 'Visuals that win approvals, tenants and buyers.', ['RFP / RFQ design presentations', '3D modeling and animation', 'Branding', 'Environmental graphics', 'Sign programs']]
  ];
  var ROLES = ['Select one', 'Property owner / landlord', 'Developer', 'Business owner / tenant', 'Healthcare provider', 'Institution / nonprofit', 'Homeowner', 'Other'];
  var PICK = 1;   // the role the cursor picks

  var MARK = 'M3 103 L20 129 Q24 135 32 135 L105 135 Q125 135 125 115 L125 85 Q125 65 105 65 L25 65 Q5 65 5 45 L5 25 Q5 5 25 5 L118 5 Q138 5 138 25 L138 112 Q138 135 162 135 L226 135 Q246 135 251 115 L275 22 Q279 5 297 5 L342 5 Q358 5 362 20 L388 135 L322 135 Q314 135 309 128 L297 108';
  var logo = function (w) {
    return '<svg width="' + w + '" height="' + (w * 0.495) + '" viewBox="-6 -6 404 200"><path d="' + MARK + '" fill="none" stroke="#E2382F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<text x="196" y="182" text-anchor="middle" textLength="392" lengthAdjust="spacing" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="300" font-size="40" fill="#6B6B6B">scale(s) lab architects</text></svg>';
  };
  var ICONS = [
    '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'
  ];
  var icon = function (d, s, w) { return '<svg width="' + (s || 20) + '" height="' + (s || 20) + '" viewBox="0 0 24 24" fill="none" stroke="#E2382F" stroke-width="' + (w || 1.5) + '" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
  var PIN = '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>';
  var PHONE = '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>';
  var MAIL = '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>';
  var chev = function (back) { return '<svg width="9" height="16" viewBox="0 0 9 16"><path d="' + (back ? 'M8 1L1 8l7 7' : 'M1 1l7 7-7 7') + '" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
  var ARROW = '<svg width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 1.5v12.5M1.8 8.8 7 14l5.2-5.2"/></svg>';
  var BACK = '<svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 7H1.5M7.2 1.8 2 7l5.2 5.2"/></svg>';
  var DOWN = '<svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="rgba(0,0,0,.7)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1.5l5 5 5-5"/></svg>';
  var dots = function (list) { return list.join(' <span class="dot"></span> '); };

  function hero() {
    return '<div class="hero">' +
      '<div class="slide" data-s="a"><img src="sl/hero-pico.jpg" alt=""></div>' +
      '<div class="slide" data-s="b" style="--focus:43%"><img src="sl/hero-arcadia.jpg" alt=""></div>' +
      '<div class="scrim"></div>' +
      '<div class="claim"><h1><span class="blend">Design together,</span> <span class="blend">Build for growth.</span></h1>' +
      '<div class="glass"><div class="gh lg"><span>' + chev(true) + '</span><span>' + chev(false) + '</span></div>' +
      '<div class="how lg">How we work' + ARROW + '</div></div></div></div>';
  }
  function grid(cols) {
    return '<div class="grid">' + cols.map(function (col) {
      return '<div class="col">' + col.map(function (k) {
        var t = T_[k];
        return '<div class="tile rv" data-k="' + k + '"><img src="sl/' + t[0] + '" width="' + t[1] + '" height="' + t[2] + '" alt="">' +
          '<span class="cap"><b>' + t[3] + '</b><i>' + t[4] + '</i></span></div>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  }
  function work(cols) {
    return '<section class="work"><div class="head"><p class="eyebrow">Work</p><div class="filters">' +
      FILTERS.map(function (f, i) { return '<span' + (i ? '' : ' class="on"') + '>' + f + '</span>'; }).join('') +
      '</div></div>' + grid(cols) + '</section>';
  }
  function services() {
    return '<section class="svc" data-at="svc"><div class="svc__inner">' +
      '<div class="svc__intro rv"><div class="svc__intro-head"><p class="eyebrow">Services</p>' +
      '<h2 class="disp svc__title">What we design, <span class="quiet">and how we get it built.</span></h2></div>' +
      '<p class="svc__lede">We take projects from the first feasibility study through permits and construction, across six building types.</p></div>' +
      '<div class="svc__block"><div class="svc__block-head rv"><h3 class="disp svc__block-title">Architecture</h3></div><div class="svc__cards">' +
      CARDS.map(function (c) { return '<div class="svc__card rv"><h4>' + c[0] + '</h4><p>' + dots(c[1]) + '</p></div>'; }).join('') + '</div></div>' +
      '<div class="svc__block" data-at="proc"><div class="svc__block-head rv"><h3 class="disp svc__block-title">The Process</h3></div><div class="svc__phases">' +
      PHASES.map(function (p) {
        return '<div class="svc__phase rv"><span class="svc__phase-num">' + p[0] + '</span><h4>' + p[1] + '</h4><p>' + p[2] + '</p><ul>' +
          p[3].map(function (li) { return '<li>' + li + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div></div>' +
      '<div class="svc__banner rv"><div class="svc__banner-text"><p class="eyebrow">Existing facilities</p>' +
      '<h3 class="disp svc__banner-title">Get more from the building you already have.</h3>' +
      '<p>We help property owners and tenants add value and improve performance without starting over.</p></div>' +
      '<span class="btn">View services +</span></div>' +
      '</div></section>';
  }
  function about() {
    return '<section class="about" data-at="about"><div class="about__inner"><div class="about__col">' +
      '<div class="about__blk rv"><p class="eyebrow">About</p><h2 class="disp about__title">We engage the built environment <span class="quiet">from multiple angles and at every scale.</span></h2></div>' +
      '<div class="about__blk rv"><p class="about__lead">We don’t start from a set aesthetic; we start from research and collaboration, and work toward solutions that are both pragmatic and elegant. Our clients are our partners: together we shape the program, the design direction and the plan for growth.</p></div>' +
      '</div><div class="about__bento rv"><img src="sl/a-arcadia.jpg" alt=""><img src="sl/a-prospect.jpg" alt=""><img src="sl/a-rye.jpg" alt=""></div>' +
      '</div></section>';
  }
  function field(label, cls, wide, extra) {
    return '<div class="fl' + (wide ? ' fl--wide' : '') + '">' + label + '<div class="fld ' + cls + '"><span class="txt"></span><span class="caret"></span>' + (extra || '') + '</div></div>';
  }
  function contact() {
    var menu = '<div class="menu">' + ROLES.map(function (r, i) { return '<div' + (i ? '' : ' class="mute"') + '>' + r + '</div>'; }).join('') + '</div>';
    return '<section class="contact" data-at="contact"><div class="contact__inner">' +
      '<div class="contact__left rv"><img class="silhouette" src="sl/c-silhouette.webp" alt="">' +
      '<div class="addr"><div class="addr__lines">' +
      '<div>' + icon(PIN, 15, 2) + '<span>970 N. Broadway, Suite 107<br>Los Angeles, CA 90012</span></div>' +
      '<div>' + icon(PHONE, 15, 2) + '<span>(323) 688-3318</span></div>' +
      '<div>' + icon(MAIL, 15, 2) + '<span>info@scaleslab.com</span></div></div>' +
      '<div class="addr__social">' + ICONS.map(function (d) { return icon(d, 24, 2); }).join('') + '</div></div></div>' +
      '<div class="contact__right rv"><div class="contact__head"><p class="eyebrow">Contact us</p>' +
      '<h3 class="disp about__title">We look forward to <span class="quiet">hearing about your project.</span></h3></div>' +
      '<div class="form">' +
      field('Name', 'f-name') + field('Email', 'f-email') +
      field('I am a', 'fld--sel f-role', false, DOWN + menu) + field('Site address or city', 'f-site') +
      field('About the project', 'fld--area f-msg', true) +
      '<div class="send-row"><span class="send">Send</span></div></div></div>' +
      '</div><p class="foot">scale(s) lab architects © 2026</p></section>';
  }
  function thanks() {
    return '<div class="ty"><img class="ty__photo" src="sl/hero-pico.jpg" alt=""><div class="scrim"></div>' +
      '<div class="ty__body"><div class="ty__text"><h1 class="ty__title">Thank you.</h1>' +
      '<p class="ty__lede">We received your message and will be in touch soon.</p></div>' +
      '<div class="ty__back lg"><i>' + BACK + '</i>Back to the site</div></div></div>';
  }

  function desktop() {
    return '<div class="site dk">' +
      '<div class="page">' + hero() + work(DK_COLS) + services() + about() + contact() + '</div>' +
      thanks() +
      '<header class="bar"><div class="bar__in">' + logo(120) + '<nav class="nav"><span>Services</span><span>Work</span><span>About</span><span>Contact</span>' +
      '<span class="social">' + ICONS.map(function (d) { return icon(d); }).join('') + '</span></nav></div></header>' +
      '<div class="totop"><span></span>TOP</div>' +
      '<svg class="cursor" width="26" height="34" viewBox="0 0 26 34"><path d="M3 2v25l6.5-6 4.3 9.8 4-1.8-4.2-9.6H22z" fill="#000" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>' +
      '</div>';
  }
  /* ── build ──────────────────────────────────────────────────────────── */
  var stage = document.getElementById('stage');
  stage.innerHTML =
    '<div class="mon"><div class="mon__frame"><div class="mon__screen">' + desktop() + '</div></div>' +
    '<div class="mon__neck"></div><div class="mon__foot"></div></div>';

  var root = stage.querySelector('.dk');
  var q = function (s) { return root.querySelector(s); };
  var D = {
    page: q('.page'), work: q('.work'), bar: q('.bar'),
    a: q('[data-s="a"]'), b: q('[data-s="b"]'),
    tile: q('.tile[data-k="pico"]'), tileImg: q('.tile[data-k="pico"] img'), cap: q('.tile[data-k="pico"] .cap'),
    rv: [].slice.call(root.querySelectorAll('.rv')),
    fl: [].slice.call(root.querySelectorAll('.fl')),
    menu: q('.menu'), opts: [].slice.call(root.querySelectorAll('.menu div')),
    send: q('.send'),
    ty: q('.ty'), tyPhoto: q('.ty__photo'), tyText: q('.ty__text'), tyBack: q('.ty__back'), tyArrow: q('.ty__back i'),
    cursor: q('.cursor'), top: q('.totop')
  };
  var FIELDS = D.fl.map(function (el) { return { label: el, box: el.querySelector('.fld'), txt: el.querySelector('.txt'), caret: el.querySelector('.caret'), shown: null }; });

  // position of el inside anchor, in the site's own (unscaled) pixels
  function offsetIn(el, anchor) {
    var x = 0, y = 0;
    for (var n = el; n && n !== anchor; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight };
  }
  var centre = function (r, dx, dy) { return { x: r.x + (dx == null ? r.w / 2 : dx), y: r.y + (dy == null ? r.h / 2 : dy) }; };

  /* ── the script: where the page scrolls, and what the cursor does ───── */
  // scroll stops, each [start, end, stop name]; the page glides between them
  var MOVES = [[2.4, 3.6, 'work'], [5.0, 5.9, 'work2'], [6.4, 7.4, 'svc'], [8.2, 9.1, 'proc'], [9.7, 10.7, 'about'], [11.6, 12.7, 'contact']];
  var THANKS = 19.8;           // Send lands on the thank-you page
  var HOME = 22.45;            // "Back to the site" returns to the top
  // the form: each field is clicked, then typed into over [from, to]
  var TYPE = [
    { at: 13.05, from: 13.15, to: 13.7, text: 'Maya Chen' },
    { at: 14.15, from: 14.25, to: 15.0, text: 'maya@chenproperties.com' },
    { at: 15.45, pick: 15.95 },                                              // the "I am a" menu
    { at: 16.4, from: 16.5, to: 17.1, text: 'Pico Blvd, Los Angeles' },
    { at: 17.55, from: 17.65, to: 18.9, text: 'Two floors of apartments above our retail building, about 24 units.' }
  ];
  var SEND = 19.55;

  var G = {};
  function measure() {
    var bar = D.bar.offsetHeight, view = 1000;
    var max = D.page.offsetHeight - view;
    var top = function (sel) { return offsetIn(q(sel), D.page).y; };
    G.stops = {
      work: offsetIn(D.work, D.page).y + 96 - bar - 28,
      svc: top('[data-at="svc"]') + 112 - bar - 32,
      proc: top('[data-at="proc"]') - bar - 40
    };
    G.stops.work2 = G.stops.work + 760;
    var ab = q('[data-at="about"]');
    G.stops.about = top('[data-at="about"]') + ab.offsetHeight / 2 - (bar + (view - bar) / 2);
    G.stops.contact = Math.min(max, top('[data-at="contact"]') + 64 - bar);
    G.dTile = offsetIn(D.tile, D.page);
    G.fields = FIELDS.map(function (f) { return offsetIn(f.box, D.page); });
    G.send = offsetIn(D.send, D.page);
    G.opt = offsetIn(D.opts[PICK], D.page);
    G.back = offsetIn(D.tyBack, root);
    // when each block comes into view: sample the scroll as an IntersectionObserver
    // would (the bottom 6% trimmed, 4% of the block showing), and stagger the ones
    // that arrive on the same frame by 40ms, at most 160ms, as the site does
    var tops = D.rv.map(function (el) { var r = offsetIn(el, D.page); return r.y + r.h * 0.04; });
    G.rvAt = tops.map(function () { return Infinity; });
    for (var f = 0, t = 0; t < THANKS; f++, t = f / 60) {
      var sc = scrollAt(t), n = 0;
      for (var i = 0; i < tops.length; i++) {
        if (G.rvAt[i] === Infinity && tops[i] - sc < view * 0.94) G.rvAt[i] = t + Math.min(n++ * 0.04, 0.16);
      }
    }
  }
  function scrollAt(t) {
    if (t >= THANKS + 0.3) return 0;   // behind the thank-you page: back at the top for the loop
    var y = 0;
    for (var i = 0; i < MOVES.length; i++) {
      var m = MOVES[i];
      y = mix(y, G.stops[m[2]] || 0, inOutQuart(prog(t, m[0], m[1])));
    }
    return y;
  }

  /* ── beats ──────────────────────────────────────────────────────────── */
  function heroSlides(t) {
    var away = t > 4.2;   // scrolled out of sight: reset to the opening frame for a seamless loop
    var fade = away ? 0 : ease(prog(t, 1.2, 3.0));
    D.a.style.opacity = 1;
    D.a.style.transform = 'scale(' + (away ? 1.14 : 1.14 - 0.14 * t / 9) + ')';
    D.b.style.opacity = fade;
    D.b.style.transform = 'scale(' + (1.14 - 0.14 * Math.max(0, t - 1.2) / 9) + ')';
  }
  // the site's reveal: opacity over 400ms and a 12px rise over 450ms, both on its ease-out
  function reveals(t) {
    for (var i = 0; i < D.rv.length; i++) {
      var at = G.rvAt[i], el = D.rv[i];
      if (t >= THANKS + 0.3 || t < at) { el.style.opacity = 0; el.style.transform = 'translateY(12px)'; continue; }
      el.style.opacity = outQuint(prog(t, at, at + 0.4));
      el.style.transform = 'translateY(' + 12 * (1 - outQuint(prog(t, at, at + 0.45))) + 'px)';
    }
  }
  function setText(f, s) { if (f.shown !== s) { f.txt.textContent = s; f.shown = s; } }
  function form(t) {
    var focus = -1;
    for (var i = 0; i < TYPE.length; i++) if (t >= TYPE[i].at && t < SEND) focus = i;
    if (t >= THANKS + 0.3) focus = -1;
    FIELDS.forEach(function (f, i) {
      var k = TYPE[i], on = i === focus;
      f.label.classList.toggle('on', on);
      if (k.pick != null) setText(f, t >= k.pick && t < THANKS + 0.3 ? ROLES[PICK] : ROLES[0]);
      else {
        var n = t >= THANKS + 0.3 ? 0 : Math.round(k.text.length * prog(t, k.from, k.to));
        setText(f, k.text.slice(0, n));
      }
      // the caret holds steady while typing and blinks once it stops
      var typing = k.from != null && t >= k.from && t <= k.to + 0.1;
      f.caret.style.opacity = on && k.pick == null && (typing || Math.floor(t * 2) % 2 === 0) ? 1 : 0;
    });
    // the "I am a" menu drops open on the click, the cursor runs down to the pick, and it closes
    var role = TYPE[2], open = t >= role.at && t < role.pick + 0.08;
    var mo = open ? outQuint(prog(t, role.at, role.at + 0.18)) : 0;
    D.menu.style.opacity = mo;
    D.menu.style.transform = 'translateY(' + -4 * (1 - mo) + 'px) scale(' + (0.98 + 0.02 * mo) + ')';
    D.opts.forEach(function (o, i) {
      var hi = i === PICK ? t >= role.at + 0.4 : (i === 0 && t < role.at + 0.4);
      o.classList.toggle('hi', open && hi && i !== 0);
    });
    // Send turns red on hover, as on the site
    var hov = prog(t, SEND - 0.25, SEND - 0.07) * (t < THANKS ? 1 : 0);
    D.send.style.background = hov ? 'rgba(226,56,47,' + hov + ')' : '';
    D.send.style.borderColor = hov ? 'rgb(' + Math.round(mix(0, 226, hov)) + ',' + Math.round(mix(0, 56, hov)) + ',' + Math.round(mix(0, 47, hov)) + ')' : '';
    D.send.style.color = hov > 0.5 ? '#fff' : '';
    var press = Math.max(0, 1 - Math.abs(t - SEND) / 0.12);
    D.send.style.transform = 'scale(' + (1 - 0.03 * press) + ')';
  }
  // thanks.html: the photo eases out of a 1.06 zoom over 9s, the words rise in
  // after 120ms and the button after 220ms (600ms each)
  function thanksPage(t) {
    var vis = prog(t, THANKS, THANKS + 0.3) * (1 - prog(t, HOME + 0.05, HOME + 0.35));
    D.ty.style.visibility = vis > 0 ? 'visible' : 'hidden';
    D.ty.style.opacity = vis;
    if (!vis) return;
    var s = t - THANKS;
    D.tyPhoto.style.transform = 'scale(' + (1.06 - 0.06 * clamp(s / 9, 0, 1)) + ')';
    var a = outQuint(prog(s, 0.12, 0.72)), b = outQuint(prog(s, 0.22, 0.82));
    D.tyText.style.opacity = a; D.tyText.style.transform = 'translateY(' + 12 * (1 - a) + 'px)';
    D.tyBack.style.opacity = b;
    var hov = prog(t, HOME - 0.55, HOME - 0.35), press = Math.max(0, 1 - Math.abs(t - HOME) / 0.12);
    D.tyBack.style.background = 'rgba(' + Math.round(mix(22, 255, hov)) + ',' + Math.round(mix(22, 255, hov)) + ',' + Math.round(mix(22, 255, hov)) + ',' + mix(0.34, 0.22, hov) + ')';
    D.tyBack.style.transform = 'scale(' + (1 - 0.03 * press) + ')';
    D.tyArrow.style.transform = 'translateX(' + -3 * hov + 'px)';
  }

  /* ── monitor ── */
  var REST = { x: 1500, y: 640 };   // where the cursor waits while the page scrolls, in the right margin
  function monitor(T) {
    heroSlides(T);
    var sc = scrollAt(T);
    D.page.style.transform = 'translateY(' + -sc + 'px)';
    reveals(T);
    form(T);
    thanksPage(T);
    // TOP fades and rises in once the page is 200px down
    var tp = clamp((sc - 200) / 160, 0, 1) * (T < THANKS ? 1 : 0);
    D.top.style.opacity = tp;
    D.top.style.transform = 'translateY(' + 8 * (1 - tp) + 'px)';

    // hover on Pico Fairfax in the grid: the photo zooms inside its frame and the caption rises
    var hov = T < 5.2 ? 1 : 0;
    D.tileImg.style.transform = 'scale(' + (1 + 0.03 * outQuint(prog(T, 4.3, 4.65)) * hov) + ')';
    var cp = outQuint(prog(T, 4.3, 4.52)) * hov;
    D.cap.style.opacity = cp;
    D.cap.style.transform = 'translateY(' + 8 * (1 - cp) + 'px)';

    // cursor: a chain of glides, each from wherever the last one left it
    var cs = G.stops.contact;
    var at = function (r, dx, dy) { var c = centre(r, dx, dy); return { x: c.x, y: c.y - cs }; };
    var path = [
      [3.7, 4.3, { x: G.dTile.x + G.dTile.w / 2, y: G.dTile.y - G.stops.work + G.dTile.h / 2 }],
      [4.9, 5.4, REST],
      [12.7, 13.0, at(G.fields[0], 60)],
      [13.8, 14.1, at(G.fields[1], 80)],
      [15.1, 15.4, at(G.fields[2], 90)],
      [15.55, 15.85, at(G.opt, 90)],
      [16.05, 16.35, at(G.fields[3], 90)],
      [17.2, 17.5, at(G.fields[4], 120, 40)],
      [19.0, 19.35, at(G.send)],
      [21.4, 21.9, centre(G.back)],
      [HOME + 0.1, HOME + 0.5, { x: 1300, y: 760 }]
    ];
    var x = 1250, y = 860;
    path.forEach(function (p) { var m = inOutCubic(prog(T, p[0], p[1])); x = mix(x, p[2].x, m); y = mix(y, p[2].y, m); });
    var clicks = TYPE.map(function (k) { return k.at; }).concat([TYPE[2].pick, SEND, HOME]);
    var press = 0;
    clicks.forEach(function (c) { press = Math.max(press, 1 - Math.abs(T - c) / 0.12); });
    D.cursor.style.opacity = prog(T, 3.55, 3.75) * (1 - prog(T, HOME + 0.1, HOME + 0.45));
    D.cursor.style.transform = 'translate(' + (x - 3) + 'px,' + (y - 2) + 'px) scale(' + (press > 0.3 ? 0.9 : 1) + ')';
  }

  /* ── runtime ────────────────────────────────────────────────────────── */
  var STAGE_W = 1400, STAGE_H = 1000;
  function fit() {
    var s = Math.max(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
    stage.style.transform = 'translate(-50%, -50%) scale(' + s + ')';
  }
  window.addEventListener('resize', fit);
  fit();

  var clock = 0, last = 0, raf = 0;
  function draw() { monitor(clock); }
  function tick(now) {
    if (last) clock = (clock + Math.min(now - last, 100) / 1000) % TOTAL;
    last = now;
    draw();
    raf = requestAnimationFrame(tick);
  }
  function play() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }
  function pause() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

  window.addEventListener('message', function (e) {
    if (!e.data || typeof e.data !== 'object') return;
    if (e.data.pikspot === 'play') play();
    if (e.data.pikspot === 'pause') pause();
  });

  measure();
  // fonts and photos change the page's height, so measure again once they land
  var again = function () { measure(); draw(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
  window.addEventListener('load', again);

  var at = location.search.match(/[?&]t=([\d.]+)/);
  if (at) clock = parseFloat(at[1]) % TOTAL;
  draw();
  if (/[?&]autoplay\b/.test(location.search)) play();

})();
