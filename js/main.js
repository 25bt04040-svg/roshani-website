/* Roshani Technologies — interactions (no dependencies) */
(function () {
  'use strict';
  var doc = document;
  var supabaseUrl = 'https://xuzbxpygskbtnbnyfyrk.supabase.co';
  var supabasePublishableKey = 'sb_publishable_V1kdfwOdqRH-iUxbUUzUGA_IeyhlOpf';
  var supabaseTable = 'website_submissions';
  doc.documentElement.classList.add('js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Sticky header state */
  var header = doc.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile nav + dropdown */
  var toggle = doc.querySelector('.nav-toggle');
  var panel = doc.getElementById('nav-panel');
  function setNav(open) {
    if (!toggle || !panel) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    panel.classList.toggle('is-open', open);
    doc.body.classList.toggle('nav-open', open);
  }
  if (toggle) toggle.addEventListener('click', function () { setNav(toggle.getAttribute('aria-expanded') !== 'true'); });
  doc.querySelectorAll('.has-menu > .nav__link').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.parentElement, open = !li.classList.contains('is-open');
      li.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    setNav(false);
    doc.querySelectorAll('.has-menu.is-open').forEach(function (li) { li.classList.remove('is-open'); li.firstElementChild.setAttribute('aria-expanded', 'false'); });
  });
  doc.addEventListener('click', function (e) {
    if (!e.target.closest('.has-menu')) doc.querySelectorAll('.has-menu.is-open').forEach(function (li) { li.classList.remove('is-open'); li.firstElementChild.setAttribute('aria-expanded', 'false'); });
  });
  if (panel) panel.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });

  /* Reveal on scroll */
  var revealEls = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else { revealEls.forEach(function (el) { el.classList.add('is-visible'); }); }

  /* Count-up stats */
  doc.querySelectorAll('[data-count]').forEach(function (el) {
    var end = parseFloat(el.getAttribute('data-count')), suffix = el.getAttribute('data-suffix') || '', prefix = el.getAttribute('data-prefix') || '';
    var fmt = function (n) { return prefix + Math.round(n).toString() + suffix; };
    if (reduceMotion || !('IntersectionObserver' in window)) { el.textContent = fmt(end); return; }
    var obs = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return; obs.disconnect();
      var t0 = performance.now(), dur = 1400;
      (function tick(t) {
        var p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(end * eased);
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }, { threshold: 0.6 });
    obs.observe(el);
  });

  /* Hero showcase carousel */
  var show = doc.querySelector('[data-showcase]');
  if (show) {
    var slides = show.querySelectorAll('.showcase__slide'), dotsWrap = show.querySelector('.dots'), i = 0, timer = null;
    var dots = [];
    slides.forEach(function (_, n) {
      var b = doc.createElement('button'); b.className = 'dot'; b.type = 'button'; b.setAttribute('aria-label', 'Show slide ' + (n + 1));
      b.addEventListener('click', function () { go(n); restart(); }); dotsWrap.appendChild(b); dots.push(b);
    });
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); s.setAttribute('aria-hidden', String(k !== i)); });
      dots.forEach(function (d, k) { d.classList.toggle('is-active', k === i); d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    }
    function restart() { clearInterval(timer); if (!reduceMotion) timer = setInterval(function () { go(i + 1); }, 4800); }
    show.querySelector('[data-prev]').addEventListener('click', function () { go(i - 1); restart(); });
    show.querySelector('[data-next]').addEventListener('click', function () { go(i + 1); restart(); });
    show.addEventListener('mouseenter', function () { clearInterval(timer); });
    show.addEventListener('mouseleave', restart);
    go(0); restart();
  }

  /* Program track arrows */
  var track = doc.querySelector('[data-track]');
  if (track) {
    var step = function (dir) { track.scrollBy({ left: dir * Math.min(track.clientWidth * 0.8, 460), behavior: reduceMotion ? 'auto' : 'smooth' }); };
    var p = doc.querySelector('[data-track-prev]'), n = doc.querySelector('[data-track-next]');
    if (p) p.addEventListener('click', function () { step(-1); });
    if (n) n.addEventListener('click', function () { step(1); });
  }

  /* Lightbox */
  var lb = doc.querySelector('.lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img'), lastFocus = null;
    var closeLb = function () { lb.classList.remove('is-open'); doc.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };
    doc.querySelectorAll('[data-lightbox]').forEach(function (b) {
      b.addEventListener('click', function () { lastFocus = b; lbImg.src = b.getAttribute('data-lightbox'); lbImg.alt = b.getAttribute('data-alt') || ''; lb.classList.add('is-open'); doc.body.style.overflow = 'hidden'; lb.querySelector('button').focus(); });
    });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('.lightbox__close')) closeLb(); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('is-open')) closeLb(); });
  }

  /* Modal */
  doc.querySelectorAll('[data-modal-open]').forEach(function (btn) {
    var m = doc.getElementById(btn.getAttribute('data-modal-open'));
    if (!m) return;
    var close = function () { m.classList.remove('is-open'); doc.body.style.overflow = ''; btn.focus(); };
    btn.addEventListener('click', function () { m.classList.add('is-open'); doc.body.style.overflow = 'hidden'; var f = m.querySelector('input'); if (f) f.focus(); });
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.modal__close')) close(); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('is-open')) close(); });
  });

  /* Forms: validation, loading state, submit to Supabase (or an optional custom endpoint). */
  var rules = {
    required: function (v) { return v.trim() !== ''; },
    email: function (v) { return v === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); },
    phone: function (v) { return v === '' || /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')); }
  };
  function validateField(field) {
    var input = field.querySelector('input, select, textarea'); if (!input) return true;
    var v = input.value, msg = '';
    if (input.required && !rules.required(v)) msg = 'This field is required.';
    else if (input.type === 'email' && !rules.email(v)) msg = 'Enter a valid email address.';
    else if (input.type === 'tel' && !rules.phone(v)) msg = 'Enter a valid 10-digit mobile number.';
    field.classList.toggle('has-error', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    var err = field.querySelector('.error'); if (err) err.textContent = msg;
    return !msg;
  }
  doc.querySelectorAll('form[data-form]').forEach(function (form) {
    form.setAttribute('novalidate', '');
    form.querySelectorAll('.field').forEach(function (f) {
      var inp = f.querySelector('input, select, textarea'); if (!inp) return;
      inp.addEventListener('blur', function () { validateField(f); });
      inp.addEventListener('input', function () { if (f.classList.contains('has-error')) validateField(f); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, firstBad = null;
      form.querySelectorAll('.field').forEach(function (f) { if (!validateField(f)) { ok = false; if (!firstBad) firstBad = f; } });
      if (!ok) { firstBad.querySelector('input, select, textarea').focus(); return; }
      var btn = form.querySelector('button[type="submit"]'), data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      btn.classList.add('is-loading'); btn.disabled = true;
      var done = function () {
        btn.classList.remove('is-loading'); btn.disabled = false;
        var wrap = form.closest('.form-card') || form.parentElement;
        var ok = wrap.querySelector('.form-success');
        if (ok) { form.style.display = 'none'; wrap.querySelectorAll('.form-intro').forEach(function (n) { n.style.display = 'none'; }); ok.classList.add('is-visible'); ok.setAttribute('tabindex', '-1'); ok.focus(); }
      };
      var endpoint = form.getAttribute('data-endpoint');
      var isSupabase = !endpoint;
      var submitUrl = endpoint || supabaseUrl.replace(/\/+$/, '') + '/rest/v1/' + supabaseTable;
      var payload = isSupabase ? {
        form_type: form.getAttribute('data-subject') || 'Website enquiry',
        full_name: (data.full_name || '').trim() || null,
        phone: (data.phone || '').trim() || null,
        email: (data.email || '').trim() || null,
        interested_in: (data.interested_in || '').trim() || null,
        course: (data.course || '').trim() || null,
        city: (data.city || '').trim() || null,
        message: (data.message || '').trim() || null
      } : data;
      var headers = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
      if (isSupabase) {
        headers.apikey = supabasePublishableKey;
        headers.Prefer = 'return=minimal';
      }
      fetch(submitUrl, { method: 'POST', headers: headers, body: JSON.stringify(payload) })
        .then(function (response) {
          if (!response.ok) {
            return response.text().then(function (detail) {
              throw new Error('Form submission failed (' + response.status + '): ' + detail);
            });
          }
          done();
        })
        .catch(function (error) {
          console.error('Website form submission failed:', error);
          btn.classList.remove('is-loading'); btn.disabled = false;
          var message = form.querySelector('[data-form-error]');
          if (!message) {
            message = doc.createElement('p');
            message.className = 'form-error';
            message.setAttribute('role', 'alert');
            message.setAttribute('data-form-error', '');
            form.appendChild(message);
          }
          message.textContent = 'Sorry, your message could not be sent. Please try again or contact us directly.';
        });
    });
  });

  /* Footer year */
  var y = doc.querySelector('[data-year]'); if (y) y.textContent = new Date().getFullYear();
})();
