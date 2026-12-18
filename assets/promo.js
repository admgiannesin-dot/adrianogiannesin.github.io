// Amazon free promotions run from midnight to midnight, Pacific time.
(function () {
  var start = Date.parse('2026-12-20T00:00:00-08:00');
  var end = Date.parse('2026-12-25T00:00:00-08:00');
  var now = Date.now();

  if (now >= end) {
    document.querySelectorAll('[data-promo]').forEach(function (el) { el.remove(); });
    var card = document.querySelector('[data-promo-card]');
    if (card) card.style.borderColor = '';
  } else if (now < start) {
    document.querySelectorAll('[data-promo-link]').forEach(function (a) {
      a.textContent = 'Starts December 20';
      a.removeAttribute('href');
    });
  }
})();
