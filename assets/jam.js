// Jam WIB di kepala halaman
(function () {
  var el = document.getElementById('jam');
  var jam = new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
  var tgl = new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  function perbarui() {
    var kini = new Date();
    el.children[0].textContent = jam.format(kini).replace(/\./g, ':') + ' WIB';
    el.children[1].textContent = tgl.format(kini);
  }
  perbarui();
  el.hidden = false;
  setInterval(perbarui, 1000);
})();
