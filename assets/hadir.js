(function(){'use strict';var A='',R='',J='',F=$('f-hadir'),K='';
data('formulir').then(function(d){A=d.hadir;if(!A)tutup()}).catch(tutup);
function tutup(){F.hidden=true;$('tutup').hidden=false}
// tautan dari Jadwal membawa penanda dan judul rapat di belakang tanda #
function baca(){var h=location.hash.slice(1),i=h.indexOf('/'),j='';R=J='';if(i===7&&/^[0-9A-Z]{7}$/.test(h.slice(0,7)))try{j=decodeURIComponent(h.slice(8)).replace(/\s+/g,' ').trim().slice(0,400)}catch(e){}if(j){R=h.slice(0,7);J=j}$('h-j').value=J;$('h-j').readOnly=!!J;$('h-j').rows=Math.min(5,Math.max(2,Math.ceil(J.length/45)))}
baca();addEventListener('hashchange',baca);
function acak(){return Array.from(crypto.getRandomValues(new Uint8Array(12))).map(function(x){return('0'+x.toString(16)).slice(-2)}).join('')}
function tunggu(m){return new Promise(function(y){setTimeout(y,m)})}
F.addEventListener('input',function(){$('h-ok').textContent=''});
F.onsubmit=async function(ev){ev.preventDefault();var g=$('h-g'),b=F.querySelector('button'),v=function(i){return $(i).value.replace(/\s+/g,' ').trim()},x={judul:v('h-j'),nama:v('h-n'),unit:v('h-u'),jabatan:v('h-b'),email:v('h-e')};$('h-ok').textContent='';
 g.textContent=!x.judul?'Isi judul kegiatan rapat.':!x.nama?'Isi nama.':!x.unit?'Isi unit kerja.':!x.jabatan?'Isi jabatan.':!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.email)?'Isi email yang benar, misalnya nama@contoh.id.':'';if(g.textContent)return;
 // isian yang sama memakai nomor yang sama, supaya percobaan ulang tidak tercatat dua kali
 var s=JSON.stringify(x);if(!K||K.s!==s)K={s:s,k:acak()};
 b.disabled=true;b.textContent='Mengirim...';try{var d;for(var i=0;i<4;i++){if(i)await tunggu(1500*i+Math.random()*1500);d=null;try{var r=await fetch(A,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({aksi:'kirim',jenis:'hadir',rapat:R,kiriman:K.k},x))});d=await r.json()}catch(e){}if(d&&!d.ulang)break}
  if(!d)throw new Error('Kehadiran belum terkirim. Periksa sambungan internet, lalu coba lagi.');if(!d.ok)throw new Error(d.galat||'Kehadiran belum terkirim. Coba lagi.');
  K='';F.reset();baca();$('h-ok').textContent='Kehadiran '+x.nama+' sudah tercatat. Terima kasih.'}catch(e){g.textContent=e.message}b.disabled=false;b.textContent='Kirim kehadiran'}})();
