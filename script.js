/* Small extras. The page works without this file. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-inner a'));

  // Smooth scroll, only when the visitor allows motion.
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link || reduceMotion) return;

    var id = link.getAttribute('href');
    if (!id || id === '#') return;

    var target = document.querySelector(id);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Keep the keyboard focus in step with the movement.
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });

    if (history.replaceState) history.replaceState(null, '', id);
  });

  // Mark the section in view in the nav.
  if (!('IntersectionObserver' in window) || !navLinks.length) return;

  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      navLinks.forEach(function (link) {
        var on = link.getAttribute('href') === '#' + entry.target.id;
        link.classList.toggle('is-active', on);
        if (on) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(function (section) { observer.observe(section); });
})();

/* Contact form: build the email, show the text, offer a copy button. */
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  var compose = document.getElementById('compose');
  var composeText = document.getElementById('compose-text');
  var copyButton = document.getElementById('copy-message');
  var copyState = document.getElementById('copy-state');
  var address = 'sirajmapla33@gmail.com';

  function field(name) {
    var el = form.elements[name];
    return el ? el.value.trim() : '';
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = field('name');
    var email = field('email');
    var message = field('message');
    if (!name || !email || !message) return;

    var subject = 'Start a project with Muhammad Siraj - ' + name;
    var body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
    var href = 'mailto:' + address +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    composeText.textContent = 'To: ' + address +
      '\nSubject: ' + subject +
      '\n\n' + message +
      '\n\nName: ' + name +
      '\nEmail: ' + email;
    compose.hidden = false;
    if (copyState) copyState.textContent = '';

    // Try the mail app. If it does not open, the text above is still usable.
    window.location.href = href;
  });

  if (!copyButton) return;

  function report(ok) {
    if (!copyState) return;
    copyState.textContent = ok
      ? 'Message copied. Paste it into an email or a WhatsApp chat.'
      : 'Copy did not work. Select the text above and copy it by hand.';
  }

  function selectText() {
    var range = document.createRange();
    range.selectNodeContents(composeText);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (error) { ok = false; }
    report(ok);
  }

  copyButton.addEventListener('click', function () {
    var text = composeText.textContent;
    if (!text) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        report(true);
      }, selectText);
      return;
    }
    selectText();
  });
})();
