/* Scales Lab Architects: MacBook + iPhone mockup for the home page card.
   The pages are rebuilt from scaleslab-site/index.html (header, hero slideshow,
   Work grid and the case study overlay) at the site's real sizes: a 1600 x 1000
   window for the laptop and a 393 x 852 phone. No React here: the markup is
   built once, and each frame only sets transforms and opacity.
   Runtime messages are the same as the other cards ({pikspot:'play'|'pause'}),
   so the home page's .tile__mock script drives this one too.
   ?autoplay plays straight away; ?t=<seconds> shows one frame. */
(function () {

  /* ── timing ─────────────────────────────────────────────────────────── */
  var TOTAL = 10;          // seconds per loop
  var O = 0.35;            // the phone runs this far behind the laptop
  var OPEN = 0.36, CLOSE = 0.24;   // the site's own overlay durations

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
  // fixed columns, so the project the cursor opens sits where the camera can see it
  var DK_COLS = [['logos', 'arcadia', 'holiday', 'dg'], ['pico', 'rye', 'cooffice'], ['prospect', 'furniture', 'robinson', 'duarte']];
  var MB_COLS = [['logos', 'holiday', 'strathmore', 'rye', 'duarte'], ['pico', 'arcadia', 'prospect', 'cooffice', 'furniture']];
  var FILTERS = ['All', 'Housing', 'Commercial', 'Hospitality', 'Healthcare', 'Institutional'];
  var DETAILS = [['Location', 'Los Angeles, California'], ['Type', 'Mixed-use, Transit Oriented Communities (TOC)'], ['Size', '78,000 SF · 48 units'], ['Status', 'Under construction']];
  var COPY = [
    'The transformation of an existing building at Pico Boulevard and Fairfax Avenue into a mixed-use development: 48 apartments rise above an existing ground floor and basement parking, with retail, restaurants and a food hall around a courtyard.',
    'The design builds on the existing structure. The ground floor and basement parking are kept and reworked, and a new six-story building rises above them. At street level, shops and restaurants open onto the sidewalk and lead to a shared courtyard and food hall for residents and the neighborhood. The apartments above form a layered volume that turns the corner and marks the intersection.'
  ];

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
  var icon = function (d) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E2382F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
  var chev = function (back) { return '<svg width="9" height="16" viewBox="0 0 9 16"><path d="' + (back ? 'M8 1L1 8l7 7' : 'M1 1l7 7-7 7') + '" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
  var ARROW = '<svg width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 1.5v12.5M1.8 8.8 7 14l5.2-5.2"/></svg>';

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
        return '<div class="tile" data-k="' + k + '"><img src="sl/' + t[0] + '" width="' + t[1] + '" height="' + t[2] + '" alt="">' +
          '<span class="cap"><b>' + t[3] + '</b><i>' + t[4] + '</i></span></div>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  }
  function work(cols) {
    return '<section class="work"><div class="head"><p class="eyebrow">Work</p><div class="filters">' +
      FILTERS.map(function (f, i) { return '<span' + (i ? '' : ' class="on"') + '>' + f + '</span>'; }).join('') +
      '</div></div>' + grid(cols) + '</section>';
  }
  function info() {
    return '<div class="slac__info"><svg class="slac__logo" viewBox="0 0 392 140"><path d="' + MARK + '" fill="none" stroke="#E2382F" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<p class="slac__eyebrow">Project</p><h2 class="slac__title">Pico Fairfax Mixed-use</h2><dl class="slac__dl">' +
      DETAILS.map(function (d) { return '<div><dt>' + d[0] + '</dt><dd>' + d[1] + '</dd></div>'; }).join('') +
      '</dl><div class="slac__copy">' + COPY.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div></div>';
  }
  var X = '<div class="slac__x lg-light">&times;</div>';

  function desktop() {
    return '<div class="site dk">' +
      '<div class="page">' + hero() + work(DK_COLS) + '</div>' +
      '<header class="bar"><div class="bar__in">' + logo(120) + '<nav class="nav"><span>Services</span><span>Work</span><span>About</span><span>Contact</span>' +
      '<span class="social">' + ICONS.map(icon).join('') + '</span></nav></div></header>' +
      '<div class="slac"><div class="slac__scrim"></div><div class="slac__card">' + X + info() +
      '<div class="slac__media"><div class="slac__rail"><img class="slac__hero" src="sl/hero-pico.jpg" alt=""><img src="sl/p-south.jpg" alt=""><img src="sl/p-west.jpg" alt=""></div></div></div></div>' +
      '<img class="flier" src="sl/hero-pico.jpg" alt="">' +
      '<svg class="cursor" width="26" height="34" viewBox="0 0 26 34"><path d="M3 2v25l6.5-6 4.3 9.8 4-1.8-4.2-9.6H22z" fill="#000" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>' +
      '</div>';
  }
  function mobile() {
    return '<div class="site mb"><div class="view">' +
      '<div class="page">' + hero() + work(MB_COLS) + '</div>' +
      '<header class="bar"><div class="bar__in">' + logo(76) +
      '<svg width="26" height="18" viewBox="0 0 26 18"><path d="M0 1h26M0 9h26M0 17h26" stroke="#000" stroke-opacity=".85" stroke-width="1.6" fill="none"/></svg></div></header>' +
      '<div class="slac"><div class="slac__card"><div class="slac__sheet"><img class="slac__hero" src="sl/hero-pico.jpg" alt="">' + info() + '</div>' + X + '</div></div>' +
      '</div>' +
      '<img class="flier" src="sl/hero-pico.jpg" alt="">' +
      '<div class="status"><span style="position:absolute;left:50px;top:18px;font:600 17px/1 -apple-system,\'Helvetica Neue\',sans-serif;color:#000">9:41</span>' +
      '<div style="position:absolute;right:30px;top:21px;display:flex;gap:5px;align-items:flex-end">' +
      [4, 6, 8, 11].map(function (h) { return '<i style="display:block;width:3px;height:' + h + 'px;border-radius:1px;background:#000"></i>'; }).join('') +
      '<i style="display:block;width:24px;height:12px;margin-left:4px;border-radius:3.5px;border:1px solid rgba(0,0,0,.4);padding:1.5px"><i style="display:block;width:100%;height:100%;border-radius:2px;background:#000"></i></i></div></div>' +
      '<div style="position:absolute;left:136px;top:11px;width:121px;height:35px;border-radius:18px;background:#000;z-index:60"></div>' +
      '<div style="position:absolute;left:130px;bottom:8px;width:134px;height:5px;border-radius:3px;background:#000;z-index:60"></div>' +
      '<div class="touch"></div>' +
      '</div>';
  }

  /* ── build ──────────────────────────────────────────────────────────── */
  var stage = document.getElementById('stage');
  stage.innerHTML =
    '<div class="mac"><div class="mac__lid"><div class="mac__screen">' + desktop() + '</div><div class="mac__cam"></div></div>' +
    '<div class="mac__base"><div class="mac__notch"></div></div></div>' +
    '<div class="phone"><div class="phone__screen">' + mobile() + '</div></div>';

  function parts(root) {
    var q = function (s) { return root.querySelector(s); };
    return {
      root: root, page: q('.page'), work: q('.work'), bar: q('.bar'),
      a: q('[data-s="a"]'), b: q('[data-s="b"]'),
      tile: q('.tile[data-k="pico"]'), tileImg: q('.tile[data-k="pico"] img'), cap: q('.tile[data-k="pico"] .cap'),
      slac: q('.slac'), scrim: q('.slac__scrim'), card: q('.slac__card'), hero: q('.slac__hero'),
      rail: q('.slac__rail') || q('.slac__sheet'), flier: q('.flier'), x: q('.slac__x'),
      cursor: q('.cursor'), touch: q('.touch')
    };
  }
  var D = parts(stage.querySelector('.dk'));
  var M = parts(stage.querySelector('.mb'));

  // position of el inside anchor, in the site's own (unscaled) pixels
  function offsetIn(el, anchor) {
    var x = 0, y = 0;
    for (var n = el; n && n !== anchor; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight };
  }
  // As on the site: the text column never scrolls, so it gives up the gap above
  // the text first, then the type shrinks (never below 12px) until it all fits.
  function fitInfo() {
    var el = D.root.querySelector('.slac__info'), eb = el.querySelector('.slac__eyebrow');
    var size = 15, drop = 48;
    var over = function () { return el.scrollHeight - el.clientHeight; };
    el.style.fontSize = size + 'px'; eb.style.marginTop = drop + 'px';
    if (over() > 0) eb.style.marginTop = Math.max(0, drop - over()) + 'px';
    while (over() > 0 && size > 12) { size -= 0.5; el.style.fontSize = size + 'px'; }
  }
  var G = {};
  function measure() {
    fitInfo();
    var view = M.root.querySelector('.view');
    G.dTile = offsetIn(D.tile, D.page);
    G.dHero = offsetIn(D.hero, D.root);
    G.dX = offsetIn(D.x, D.root);
    G.dScroll = offsetIn(D.work, D.page).y + 96 - D.bar.offsetHeight - 28;
    G.mTile = offsetIn(M.tile, M.page);
    G.mHero = offsetIn(M.hero, M.root);
    G.mX = offsetIn(M.x, M.root);
    G.mTop = view.offsetTop;
    G.mScroll = offsetIn(M.work, M.page).y + 48 - M.bar.offsetHeight - 12;
  }
  measure();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); draw(); });

  /* ── one device's beats ─────────────────────────────────────────────── */
  // t: this device's own clock (the phone's is shifted by O)
  function heroSlides(P, t) {
    var away = t > 4.2;   // scrolled out of sight: reset to the opening frame for a seamless loop
    var fade = away ? 0 : ease(prog(t, 1.2, 3.0));
    P.a.style.opacity = 1;
    P.a.style.transform = 'scale(' + (away ? 1.14 : 1.14 - 0.14 * t / 9) + ')';
    P.b.style.opacity = fade;
    P.b.style.transform = 'scale(' + (1.14 - 0.14 * Math.max(0, t - 1.2) / 9) + ')';
  }
  function scrollAt(t, dist) {
    return dist * (inOutQuart(prog(t, 2.6, 3.8)) - inOutQuart(prog(t, 8.2, 9.4)));
  }
  // overlay open/close with the thumbnail growing into place, as on the site
  function overlay(P, t, tileRect, heroRect, railShift, open, close) {
    var on = t >= open && t < close + 0.3;
    P.slac.style.visibility = on ? 'visible' : 'hidden';
    if (!on) { P.flier.style.visibility = 'hidden'; return; }
    var inP = prog(t, open, open + 0.25), outP = prog(t, close, close + 0.25);
    if (P.scrim) P.scrim.style.opacity = outQuint(inP) * (1 - outQuint(outP));
    P.card.style.opacity = outQuint(prog(t, open, open + 0.2)) * (1 - outQuint(prog(t, close, close + 0.2)));

    var flying = (t < open + OPEN) || (t >= close && t < close + CLOSE);
    P.hero.style.visibility = flying || t >= close ? 'hidden' : 'visible';
    P.flier.style.visibility = flying ? 'visible' : 'hidden';
    if (!flying) return;
    var to = { x: heroRect.x, y: heroRect.y - (t >= close ? railShift : 0), w: heroRect.w, h: heroRect.h };
    var p = t < close ? outQuint(prog(t, open, open + OPEN)) : 1 - outQuint(prog(t, close, close + CLOSE));
    var sx = tileRect.w / to.w, sy = tileRect.h / to.h;
    P.flier.style.left = to.x + 'px'; P.flier.style.top = to.y + 'px';
    P.flier.style.width = to.w + 'px'; P.flier.style.height = to.h + 'px';
    P.flier.style.transform = 'translate(' + (tileRect.x - to.x) * (1 - p) + 'px,' + (tileRect.y - to.y) * (1 - p) + 'px) scale(' + mix(sx, 1, p) + ',' + mix(sy, 1, p) + ')';
  }

  /* ── laptop ── */
  var D_CLICK = 4.8, D_OPEN = 4.85, D_X = 7.55, D_CLOSE = 7.6;
  function laptop(T) {
    heroSlides(D, T);
    var sc = scrollAt(T, G.dScroll);
    D.page.style.transform = 'translateY(' + -sc + 'px)';

    var tile = { x: G.dTile.x, y: G.dTile.y - sc, w: G.dTile.w, h: G.dTile.h };
    // hover: the photo zooms inside its frame and the caption rises
    var hov = T < 5.3 ? 1 : 0;
    D.tileImg.style.transform = 'scale(' + (1 + 0.03 * outQuint(prog(T, 4.35, 4.7)) * hov) + ')';
    var cp = outQuint(prog(T, 4.35, 4.57)) * hov;
    D.cap.style.opacity = cp;
    D.cap.style.transform = 'translateY(' + 8 * (1 - cp) + 'px)';

    // the photo column scrolls a little while the case study is open
    var rail = 330 * inOutCubic(prog(T, 5.9, 6.7)) * (T < 8 ? 1 : 0);
    D.rail.style.transform = 'translateY(' + -rail + 'px)';
    overlay(D, T, tile, G.dHero, rail, D_OPEN, D_CLOSE);

    // cursor
    var tx = tile.x + tile.w / 2, ty = G.dTile.y - G.dScroll + tile.h / 2;
    var xX = G.dX.x + G.dX.w / 2, xY = G.dX.y + G.dX.h / 2;
    var x = 1250, y = 860, m;
    m = inOutCubic(prog(T, 3.8, 4.5)); x = mix(x, tx, m); y = mix(y, ty, m);
    m = inOutCubic(prog(T, 5.35, 5.85)); x = mix(x, 1010, m); y = mix(y, 600, m);
    m = inOutCubic(prog(T, 6.8, 7.4)); x = mix(x, xX, m); y = mix(y, xY, m);
    m = inOutCubic(prog(T, 7.8, 8.15)); x = mix(x, xX - 40, m); y = mix(y, xY + 160, m);
    var press = Math.max(0, 1 - Math.abs(T - D_CLICK) / 0.12, 1 - Math.abs(T - D_X) / 0.12);
    D.cursor.style.opacity = prog(T, 3.65, 3.85) * (1 - prog(T, 7.85, 8.1));
    D.cursor.style.transform = 'translate(' + (x - 3) + 'px,' + (y - 2) + 'px) scale(' + (press > 0.3 ? 0.9 : 1) + ')';
    D.x.style.transform = 'scale(' + (1 - 0.03 * press) + ')';
  }

  /* ── phone ── */
  function phone(T) {
    var t = ((T - O) % TOTAL + TOTAL) % TOTAL;
    heroSlides(M, t);
    var sc = scrollAt(t, G.mScroll);
    M.page.style.transform = 'translateY(' + -sc + 'px)';
    var tile = { x: G.mTile.x, y: G.mTile.y - sc + G.mTop, w: G.mTile.w, h: G.mTile.h };
    var sheet = 300 * inOutQuart(prog(t, 5.75, 6.55)) * (t < 8 ? 1 : 0);
    M.rail.style.transform = 'translateY(' + -sheet + 'px)';
    overlay(M, t, tile, G.mHero, sheet, 4.85, 7.6);
    M.x.style.transform = 'scale(' + (1 - 0.03 * Math.max(0, 1 - Math.abs(t - 7.55) / 0.12)) + ')';

    // a finger: drag down the page, tap the project, swipe the case study, tap close, drag back up
    var tx = tile.x + tile.w / 2, ty = G.mTile.y - G.mScroll + G.mTop + tile.h / 2;
    var xX = G.mX.x + G.mX.w / 2, xY = G.mX.y + G.mX.h / 2;
    var G2 = [
      [2.6, 3.2, 200, 660, 200, 300], [4.72, 4.9, tx, ty, tx, ty], [5.75, 6.25, 200, 660, 200, 360],
      [7.45, 7.6, xX, xY, xX, xY], [8.2, 8.8, 200, 280, 200, 660]
    ];
    var g = null;
    for (var i = 0; i < G2.length; i++) if (t >= G2[i][0] - 0.14 && t <= G2[i][1] + 0.16) { g = G2[i]; break; }
    if (!g) { M.touch.style.opacity = 0; return; }
    var p = inOutCubic(prog(t, g[0], g[1]));
    var fade = Math.min(prog(t, g[0] - 0.14, g[0]), 1 - prog(t, g[1], g[1] + 0.16));
    M.touch.style.opacity = fade;
    M.touch.style.transform = 'translate(' + (mix(g[2], g[4], p) - 24) + 'px,' + (mix(g[3], g[5], p) - 24) + 'px) scale(' + (t >= g[0] && t <= g[1] ? 0.82 : 1) + ')';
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
  function draw() { laptop(clock); phone(clock); }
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

  var at = location.search.match(/[?&]t=([\d.]+)/);
  if (at) clock = parseFloat(at[1]) % TOTAL;
  draw();
  if (/[?&]autoplay\b/.test(location.search)) play();

})();
