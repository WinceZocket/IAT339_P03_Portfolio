/* Mobile menu: opens and closes the main navigation on small screens.
   Pattern: disclosure navigation (W3C WAI-ARIA Authoring Practices), written by me.
   Without JavaScript the links stay visible, so the site works either way. */
(function () {
  var header = document.querySelector('.site-header');
  var button = header && header.querySelector('.nav-toggle');
  if (!button) return;

  var label = button.querySelector('.nav-toggle__label');

  function setOpen(open) {
    header.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    label.textContent = open ? 'Close' : 'Menu';
  }

  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  /* Escape closes the menu and returns focus to the button */
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });

  /* Choosing a link closes the menu (useful for same-page links like Work) */
  header.addEventListener('click', function (event) {
    if (event.target.closest('nav a')) setOpen(false);
  });

  /* Reset when the window grows past the phone layout */
  var wide = window.matchMedia('(min-width: 40.01em)');
  var reset = function (e) { if (e.matches) setOpen(false); };
  if (wide.addEventListener) wide.addEventListener('change', reset);
})();
