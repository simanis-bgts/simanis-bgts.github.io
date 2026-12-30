(function(){'use strict';var A='',T=null;
data('formulir').then(function(d){A=d.monev;if(!A)tutup()}).catch(tutup);
function tutup(){$('f-monev').hidden=true;$('tutup').hidden=false}
async function sidik(k){var e=new TextEncoder(),m=await crypto.subtle.importKey('raw',e.encode(k),'PBKDF2',false,['deriveBits']),b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode(T.garam),iterations:T.putaran},m,128);return Array.from(new Uint8Array(b)).map(function(x){return('0'+x.toString(16)).slice(-2)}).join('')}
$('f-monev').addEventListener('input',function(){$('v-ok').textContent=''});
$('f-monev').onsubmit=async function(ev){ev.preventDefault();var f=this,g=$('v-g'),b=f.querySelector('button'),p=f.querySelector('input[name=vl]:checked'),k=$('v-k').value.toUpperCase().replace(/\s/g,''),n=$('v-n').value.trim(),s=$('v-s').value.trim();g.textContent=$('v-ok').textContent='';
 if(!k||!p||!n||!s){g.textContent=!k?'Isi kode tracking.':!p?'Pilih pelaksanaan rekomendasi.':!n?'Isi kendala yang dihadapi.':'Isi saran atau masukan.';return}
 b.disabled=true;b.textContent='Mengirim...';try{
  if(window.crypto&&crypto.subtle){T=T||await data('tracking');if(!T.kode[await sidik(k)])throw new Error('Kode tracking tidak ditemukan. Periksa lagi penulisannya.')}
  var r,d;try{r=await fetch(A,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({aksi:'kirim',kode:k,pelaksanaan:p.value,kendala:n,saran:s})});d=await r.json()}catch(e){throw new Error('Jawaban belum terkirim. Periksa sambungan internet, lalu coba lagi.')}
  if(!d.ok)throw new Error(d.galat||'Jawaban belum terkirim. Coba lagi.');f.reset();$('v-ok').textContent='Jawaban terkirim. Terima kasih atas masukan Anda.'}catch(e){g.textContent=e.message}b.disabled=false;b.textContent='Kirim jawaban'}})();
