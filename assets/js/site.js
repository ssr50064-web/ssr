(function () {
  var btn = document.querySelector('.menu'), nav = document.getElementById('nav');
  function close() { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.textContent = 'Menu'; }
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close' : 'Menu';
  });
  var drops = [].slice.call(document.querySelectorAll('.drop'));
  drops.forEach(function (d) {
    d.addEventListener('toggle', function () { if (d.open) drops.forEach(function (o) { if (o !== d) o.open = false; }); });
  });
  document.addEventListener('click', function (e) { drops.forEach(function (d) { if (!d.contains(e.target)) d.open = false; }); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    drops.forEach(function (d) { if (d.open) { d.open = false; d.querySelector('summary').focus(); } });
    if (nav.classList.contains('open')) { close(); btn.focus(); }
  });
  var toc = document.querySelector('.toc');
  if (toc && window.matchMedia('(max-width: 899px)').matches) toc.open = false;

  // The enquiry form builds a WhatsApp message. Change the number here and in the form's action.
  var form = document.querySelector('[data-enquiry]');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var msg = 'Hello Secure Max EHS, I need a quote.\nName: ' + f.name.value.trim() + '\nPhone: ' + f.phone.value.trim() +
      '\nService: ' + f.service.value + '\nArea: ' + f.area.value.trim() + (f.text.value.trim() ? '\nDetails: ' + f.text.value.trim() : '');
    var url = 'https://wa.me/919891970090?text=' + encodeURIComponent(msg);
    var w = window.open(url, '_blank');
    if (w) w.opener = null; else location.href = url;
  });
})();
