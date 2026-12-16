(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (sel) { return document.querySelector(sel); };
  var $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  /* Theme */
  function initTheme() {
    var button = $('#theme-toggle');
    var meta = $('meta[name="theme-color"]');
    function apply(theme) {
      root.dataset.theme = theme;
      button.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
      meta.content = theme === 'dark' ? '#170d10' : '#fdf7f4';
    }
    apply(root.dataset.theme);
    button.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
    });
  }

  /* Mobile menu */
  function initMenu() {
    var toggle = $('#nav-toggle');
    var list = $('#nav-list');
    function setOpen(open) {
      list.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    list.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && list.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.site-header')) setOpen(false);
    });
    window.matchMedia('(min-width: 1041px)').addEventListener('change', function () { setOpen(false); });
  }

  /* Highlight the section being read */
  function initScrollSpy() {
    var links = $$('.nav__link');
    var sections = $$('main section[id]');
    var queued = false;
    function update() {
      queued = false;
      var current = 'home';
      var line = window.innerHeight * 0.35;
      sections.forEach(function (s) {
        if (s.getBoundingClientRect().top <= line) current = s.id;
      });
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) current = 'contact';
      if (current === 'activities') current = 'certifications';
      var atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
      root.style.setProperty('--read', window.scrollY / Math.max(1, root.scrollHeight - window.innerHeight));
      links.forEach(function (a) {
        var active = a.getAttribute('href') === '#' + current;
        a.classList.toggle('is-active', active);
        if (active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', function () {
      if (!queued) { queued = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* Fade-in on scroll */
  function initReveal() {
    var items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* Resume download. Browsers ignore the download attribute on file:// pages,
     so in that case build the file from the embedded copy. */
  function initResume() {
    if (window.location.protocol !== 'file:' || !window.RESUME_BASE64) return;
    var bytes = Uint8Array.from(atob(window.RESUME_BASE64), function (c) { return c.charCodeAt(0); });
    var url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
    $$('[data-resume]').forEach(function (a) { a.href = url; });
  }

  /* Short confirmation message */
  var toastTimer;
  function showToast(message) {
    var toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2500);
  }

  /* Copy email / phone */
  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = document.execCommand('copy');
    area.remove();
    return ok ? Promise.resolve() : Promise.reject(new Error('copy failed'));
  }
  function copyText(text) {
    if (!navigator.clipboard) return legacyCopy(text);
    return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
  }
  function initCopy() {
    $$('[data-copy]').forEach(function (button) {
      button.addEventListener('click', function () {
        var value = button.dataset.copy;
        copyText(value).then(
          function () { showToast('Copied ' + value); },
          function () { showToast('Copy failed. Select the text and copy it.'); }
        );
      });
    });
  }

  /* Click a skill to highlight the projects that use it */
  function initSkillFilter() {
    var buttons = $$('[data-skill]');
    var projects = $$('[data-project]');
    var result = $('#skill-result');
    var hint = result.textContent;
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var skill = button.dataset.skill;
        var turnOn = button.getAttribute('aria-pressed') !== 'true';
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(turnOn && b.dataset.skill === skill)); });
        var names = [];
        projects.forEach(function (project) {
          var match = project.dataset.uses.split(' ').indexOf(skill) !== -1;
          project.classList.toggle('is-match', turnOn && match);
          project.classList.toggle('is-dim', turnOn && !match);
          if (match) names.push(project.querySelector('h3').textContent.split(':')[0]);
        });
        result.textContent = turnOn ? button.textContent + ' is used in: ' + names.join(', ') + '. ' : hint;
        if (turnOn) {
          var link = document.createElement('a');
          link.href = '#projects';
          link.textContent = 'See the projects';
          result.appendChild(link);
        }
      });
    });
  }

  $('#year').textContent = new Date().getFullYear();
  initTheme();
  initMenu();
  initScrollSpy();
  initReveal();
  initResume();
  initCopy();
  initSkillFilter();
}());
