/* Minimal JS: mobile menu, dropdown, RFQ form placeholder behaviour. */
(function () {
  var t = document.querySelector('.menu-toggle'), n = document.getElementById('site-nav');
  if (t && n) t.addEventListener('click', function () {
    var o = n.classList.toggle('open'); t.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  document.querySelectorAll('.dd > button').forEach(function (b) {
    b.addEventListener('click', function (e) {
      var d = b.parentNode, o = d.classList.toggle('open'); b.setAttribute('aria-expanded', o ? 'true' : 'false'); e.stopPropagation();
    });
  });
  document.addEventListener('click', function () { document.querySelectorAll('.dd.open').forEach(function (d) { d.classList.remove('open'); }); });
  var f = document.getElementById('rfq-form');
  if (f) f.addEventListener('submit', function (e) {
    // TODO: remove this block once the form action points at a real endpoint.
    if ((f.getAttribute('action') || '').indexOf('TODO') === 0) {
      e.preventDefault();
      var m = document.getElementById('form-msg'); if (m) { m.classList.add('show'); m.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    }
  });
})();
