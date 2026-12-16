/* The illustration turns her eyes and head towards the cursor or finger */
(function () {
  'use strict';
  var svg = document.querySelector('.girl');
  if (!svg) return;
  var head = svg.querySelector('.head');
  var face = svg.querySelector('.face');
  var hair = svg.querySelector('.hair-back');
  var irises = svg.querySelectorAll('.iris');
  var x = 0, y = 0, tx = 0, ty = 0, frame = 0;

  function move(el, value) { el.setAttribute('transform', value); }
  function draw() {
    x += (tx - x) * 0.12;
    y += (ty - y) * 0.12;
    Array.prototype.forEach.call(irises, function (iris) { move(iris, 'translate(' + x * 6 + ' ' + y * 3.5 + ')'); });
    move(face, 'translate(' + x * 9 + ' ' + y * 6 + ')');
    move(head, 'translate(' + x * 6 + ' ' + y * 4 + ') rotate(' + x * 4 + ' 200 250)');
    move(hair, 'translate(' + x * -4 + ' ' + y * -2 + ')');
    frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.004 ? window.requestAnimationFrame(draw) : 0;
  }
  function follow(e) {
    var box = svg.getBoundingClientRect();
    var dx = e.clientX - (box.left + box.width / 2);
    var dy = e.clientY - (box.top + box.height * 0.4);
    var reach = Math.max(Math.hypot(dx, dy), 240);
    tx = dx / reach;
    ty = dy / reach;
    if (!frame) frame = window.requestAnimationFrame(draw);
  }
  /* Short lines she says about whatever is under the cursor */
  var bubble = document.getElementById('bubble');
  var buddy = document.getElementById('buddy');
  var LINES = [
    ['[data-resume]', 'Download my resume.'],
    ['.hero a[href="#projects"]', 'See the projects I have built.'],
    ['.hero a[href="#contact"]', 'Let’s get in touch.'],
    ['a[href*="github"]', 'My code is on GitHub.'],
    ['a[href*="linkedin"]', 'Connect with me on LinkedIn.'],
    ['a[href^="mailto:"]', 'Send me an email.'],
    ['a[href^="tel:"]', 'Give me a call.'],
    ['#theme-toggle', 'Switch between dark and light.']
  ];
  var HELLO = 'Hi, I’m Spoorthi.';
  function say(target) {
    var hit = target.closest ? LINES.filter(function (l) { return target.closest(l[0]); })[0] : null;
    bubble.textContent = hit ? hit[1] : HELLO;
    bubble.classList.toggle('is-hidden', !hit && !!target.closest && !target.closest('.stage'));
    buddy.classList.toggle('is-happy', Boolean(hit));
  }
  document.addEventListener('pointerover', function (e) { say(e.target); });
  document.addEventListener('focusin', function (e) { say(e.target); });
  document.addEventListener('focusout', function () { say(document.body); });
  window.addEventListener('pointermove', follow, { passive: true });
  window.addEventListener('pointerdown', follow, { passive: true });
  window.addEventListener('touchmove', function (e) { follow(e.touches[0]); }, { passive: true });
}());
