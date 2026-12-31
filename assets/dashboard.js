// Dashboard dan Informasi Publik. Dibuat dari SIMANIS, jangan diubah di sini.
(async function(){
'use strict';
function $(i){return document.getElementById(i)}
var D;try{var q=await fetch('../data/dashboard.json',{cache:'no-cache'});if(!q.ok)throw 0;D=await q.json()}catch(e){$('sumber').textContent='Data belum bisa dimuat. Coba lagi beberapa saat lagi.';return}
var ISI={data:D.data.map(function(r){var w=function(i){return D.kamus[r[i]]},a={y:r[0],b:w(1),kl:w(2),lo:w(3),go:w(4),li:w(5),ja:w(6),pm:w(7),n:r[8],f:r[9],st:w(10),kt:w(11)};return{k:'',y:a.y,tt:a.b?a.b+'-01':'',kl:a.kl,lo:a.lo,go:a.go,li:a.li,ja:a.ja,pm:a.pm,s:[],p:[],rg:{n:a.n,b:a.f,st:a.st,kt:a.kt}}}),pilihan:D.pilihan,nama:{},lk:[],yatim:[]};
var BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
var AKH=ISI.akh||{};
var LOK={s:['Input Surat Permohonan Advis Teknis','Question'],p:['Input Produk Advis Teknis','Question']};
var KE=(function(){var s=['','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan'],o=['Pertama','Kedua','Ketiga','Keempat','Kelima','Keenam','Ketujuh','Kedelapan','Kesembilan','Kesepuluh','Kesebelas'];for(var i=2;i<10;i++)o.push('Ke'+s[i]+'belas');for(i=2;i<5;i++)s.forEach(function(x){o.push('Ke'+s[i]+'puluh'+x)});return o})();
function nke(s){s=(s||'').toLowerCase().replace(/\s/g,'');return KE.findIndex(function(k){return k.toLowerCase()===s})}
function $$(q,d){return [].slice.call((d||document).querySelectorAll(q))}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
// tombol disembunyikan kalau perannya tidak punya hak; server tetap memeriksa sendiri
var PERLU=[['hapus(','hapus'],['bukaPJ(','perbaruiagenda'],['ubahAgenda(','perbaruiagenda'],['isiProduk(','produk'],['produkAgenda(','produk'],['susulan(','susulan'],['ubah(a','ubah']];
function tombol(c,x,f){var b=el('button',c,x),t=String(f),p=PERLU.find(function(q){return t.indexOf(q[0])>=0});b.type='button';b.onclick=f;if(p&&HAK.indexOf(p[1])<0)b.hidden=true;return b}
function fmt(n){return n.toLocaleString('id-ID')}
function tgl(s){if(!s)return'';var a=s.split('-');return +a[2]+' '+BLN[a[1]-1]+' '+a[0]}
function hitung(a,f){var m={};a.forEach(function(x){var k=f(x);m[k]=(m[k]||0)+1});return m}
function jumlah(a,f){return a.reduce(function(s,x){return s+f(x)},0)}
function hariIni(){var d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
// ---------- data ----------
ISI.data.forEach(function(a){['no','ag','ph','pm','go','lo','kl','ja','li','py','st','tt'].forEach(function(f){a[f]=a[f]||''});
  a.s.forEach(function(x){['n','s','t','h'].forEach(function(f){x[f]=x[f]||''})});a.p.forEach(function(x){['j','n','t','g','i','c','kp','st','ke'].forEach(function(f){x[f]=x[f]||''});x.l=x.l||[]})});
var MURNI=JSON.stringify(ISI.data),MURNILK=JSON.stringify(ISI.lk),LK=ISI.lk,ALK={},DATA=ISI.data,UT=[],TH=[],PIL={go:'Klasifikasi Pemohon',lo:'Lokasi',kl:'Klasifikasi Permasalahan',li:'Lingkup',ja:'Jenis Agenda',g:'Kegiatan',j:'Produk',kp:'Kategori Produk',c:'Keterangan'},ISIPIL={};
var TIM={Geoteknik:'Tim Geoteknik dan Terowongan',Struktur:'Tim Struktur'};
function tidak(p){return /^tidak ditindaklanjuti/i.test(p.g)}
function tl(a){return a.p.filter(function(p){return !tidak(p)})}
// Satu tindak lanjut bisa menghasilkan beberapa produk; yang dihitung urutannya, bukan baris produknya.
function noKe(a,p){var i=nke(p.ke);return i>=0?i:tl(a).indexOf(p)}
function nTl(a){if(a.rg)return a.rg.n;var m={};tl(a).forEach(function(p){m[noKe(a,p)]=1});return Object.keys(m).length}
function kosongProduk(p){return !tidak(p)&&(!p.j||/^dalam proses/i.test(p.j))}
function aktif(k){return(ALK[k]||[]).filter(function(x){return x.st!=='Dibatalkan'})}
function status(a){if(a.rg)return a.rg.st;var t=tl(a),g=aktif(a.k);if(!t.length&&!g.length)return a.p.length?'Tidak ditindaklanjuti':a.st||'Belum ada tindak lanjut';return t.concat(g).some(function(p){return p.st==='Berlangsung'||p.st==='Ditunda'})?'Berlangsung':'Selesai'}
function bulan(a){if(!a.tt)return 0;var y=+a.tt.slice(0,4);return y<a.y?1:y>a.y?12:+a.tt.slice(5,7)}
function hidup(u){return u.filter(function(x){return x!=='mati'&&x[0]!=='h'}).length}
function berkasA(a){if(a.rg)return a.rg.b;return jumlah(a.s.concat(a.p),function(x){return hidup(x.u)})}
function cocok(x,a){if(!a)return[];var i=nke(x.ke),r=i<0?[]:a.p.filter(function(p){return nke(p.ke)===i});return r.length?r:a.p.filter(function(p){return p.t===x.t})}
// satu orang satu ejaan, supaya hitungan per nama tidak terpecah
var ALIAS=ISI.alias||{};
function bakuL(l){return l.map(function(n){return ALIAS[n]||n}).filter(function(n,i,a){return a.indexOf(n)===i})}
function bakuS(t){return bakuL((t||'').split(',').map(function(n){return n.trim()}).filter(Boolean)).join(', ')}
var TP={};
function timPic(){var m={},o={};DATA.forEach(function(a){a.p.forEach(function(p){if(!p.i||p.i.indexOf(',')>=0||!TIM[p.kp])return;var v=m[p.i]||(m[p.i]={Geoteknik:0,Struktur:0});v[p.kp]++})});Object.keys(m).forEach(function(n){var g=m[n].Geoteknik,s=m[n].Struktur;if(g+s>=3&&Math.max(g,s)/(g+s)>=.8)o[n]=g>s?'Geoteknik':'Struktur'});return Object.assign(o,ISI.tim)}
function daftarG(s){return(s||'').split(',').map(function(g){var m=g.trim().match(/^(\d{3,5}20\d\d[A-Za-z]{4,5})\s*(.*)$/);return m&&{k:m[1].toUpperCase(),ke:KE[nke(m[2])]||''}}).filter(Boolean)}
function rapiG(s){return daftarG(s).map(function(g){return(g.k+' '+g.ke).trim()}).join(', ')}
function salahG(s,k){var b=(s||'').split(',').map(function(q){return q.trim()}).filter(Boolean),d=daftarG(s);if(b.length!==d.length)return'Tulis kode tracking kegiatannya, dipisah koma. Contoh: 70012026ABCDE Kedua.';var x=d.find(function(g){return g.k===k||!cariKode(g.k)});return x?(x.k===k?'Kode ini sama dengan kode agendanya.':'Kode '+x.k+' tidak ada di rekap.'):''}
function siapkan(){DATA.forEach(function(a){a.p.forEach(function(p){p.l=bakuL(p.l);p.i=bakuS(p.i)})});LK.forEach(function(x){x.l=bakuL(x.l);x.i=bakuS(x.i);if(/^-+$/.test(x.i))x.i=''});LK=LK.filter(function(x){return x.id[0]!=='R'||!LK.some(function(y){return y.id[0]!=='R'&&y.k===x.k&&nke(y.ke)===nke(x.ke)})});ALK={};LK.forEach(function(x){(ALK[x.k]=ALK[x.k]||[]).push(x);daftarG(x.gb).forEach(function(g){if(g.k===x.k)return;var y=Object.create(x);y.k=g.k;y.ke=g.ke||x.ke;y.p=[];y.induk=x;(ALK[g.k]=ALK[g.k]||[]).push(y)})});DATA.forEach(function(a){(ALK[a.k]||[]).forEach(function(x){x.p=cocok(x,a)})});Object.keys(ALK).forEach(function(k){ALK[k].forEach(function(y){if(y.induk)y.induk.p=(y.induk.p||[]).concat(y.p.filter(function(p){return(y.induk.p||[]).indexOf(p)<0}))})});Object.keys(ALK).forEach(function(k){ALK[k].forEach(function(y){if(y.induk)y.p=y.induk.p})});LK.forEach(function(x){x.p=x.p||[];x.cari=[x.k,x.gb||'',x.h,x.l.join(' '),x.i,x.n].join(' ').toLowerCase()});LK.forEach(function(x){x.oto=x.st==='Berlangsung'&&!x.i&&!x.tetap&&x.t&&x.t<hariIni()&&!x.p.some(function(p){return p.st==='Berlangsung'})||x.oto&&x.st==='Selesai';if(x.oto)x.st='Selesai'});TP=timPic();LK.forEach(function(x){if(x.mt!==undefined||x.st!=='Berlangsung')return;var d=x.i.split(',').map(function(n){return n.trim()}).filter(Boolean),t=['Geoteknik','Struktur'].filter(function(k){return x.p.some(function(p){return p.kp===k})});if(d.length<2||t.length!==1)return;var l=t[0]==='Struktur'?'Geoteknik':'Struktur';if(d.some(function(n){return(TP[n]||l)===l}))x.mt=l});LK.forEach(function(x){if(x.st!=='Berlangsung'||x.mt||x.tetap||!x.p.length||x.p.some(function(p){return p.sengaja}))return;x.st='Selesai';x.otp=1;x.p.forEach(function(p){if(p.st!=='Ditunda')p.st='Selesai'})});UT=DATA.filter(function(a){return a.kl});TH=Object.keys(hitung(DATA,function(a){return a.y})).map(Number).sort();
  DATA.forEach(function(a){a.stt=status(a);a.cari=[a.k,Object.keys(LMA).filter(function(q){return LMA[q]===a.k}).join(' '),a.ag,a.ph,a.pm,a.lo,a.kl,a.py].concat(a.s.map(function(x){return x.n+' '+x.h}),a.p.map(function(x){return x.n+' '+x.l.join(' ')+' '+x.i+' '+x.j})).join(' ').toLowerCase()})}
var LMA=ISI.lama||{};
function cariKode(k){k=k.trim().toUpperCase();k=LMA[k]||k;return DATA.find(function(a){return a.k===k})}
// ---------- unduh ----------
function simpanBerkas(nama,isi,tipe){var a=el('a');a.href=URL.createObjectURL(new Blob([isi],{type:tipe}));a.download=nama;document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},5e3)}
function csv(nama,b){simpanBerkas(nama,'\ufeff'+b.map(function(r){return r.map(function(v){return'"'+String(v==null?'':v).replace(/"/g,'""')+'"'}).join(';')}).join('\r\n'),'text/csv')}
function isiTabel(t,r,tot){t.textContent='';var h=el('thead'),tr=el('tr'),b=el('tbody');r[0].forEach(function(v){tr.append(el('th',null,v))});h.append(tr);r.slice(1).forEach(function(x,i){var q=el('tr',tot&&i===r.length-2?'tot':'');x.forEach(function(v){q.append(el('td',v===0?'nol':'',typeof v==='number'?fmt(v):v))});b.append(q)});t.append(h,b)}
// ---------- saringan ----------
var S={y:'',kl:'',lo:'',go:'',st:''},hal=0,NAMA={y:'Tahun',kl:'Klasifikasi',lo:'Lokasi',go:'Pemohon',st:'Status'},NIL={y:function(a){return String(a.y)},st:function(a){return a.stt}};
function nil(a,k){return NIL[k]?NIL[k](a):a[k]}
$$('[data-saring]').forEach(function(w){  Object.keys(NAMA).forEach(function(k){if(w.dataset.saring&&k==='y')return;var l=el('label',null,NAMA[k]),s=el('select');s.dataset.k=k;s.onchange=function(){S[k]=s.value;hal=0;gambar()};l.append(s);w.append(l)});
  w.append(tombol('tbl','Hapus saringan',function(){Object.keys(S).forEach(function(k){S[k]=''});hal=0;gambar()}))});
function lolos(kec,semua){return(semua?DATA:UT).filter(function(a){return Object.keys(S).every(function(k){return k===kec||!S[k]||nil(a,k)===S[k]})})}
function isiSaring(){$$('select[data-k]').forEach(function(s){var k=s.dataset.k;s.textContent='';s.append(new Option('Semua',''));Object.keys(hitung(UT,function(a){return nil(a,k)})).sort().forEach(function(v){s.append(new Option(v,v))});s.value=S[k]});
  $$('[data-pil]').forEach(function(w){w.textContent='';[''].concat(TH).forEach(function(y){var b=tombol('',y||'Semua tahun',function(){S.y=String(y);hal=0;gambar()});b.setAttribute('aria-pressed',S.y===String(y));w.append(b)})})}
var tip=$('tip');
function pasangTip(b,t){b.setAttribute('aria-label',t);b.onmousemove=function(e){tip.textContent=t;tip.hidden=false;tip.style.left=Math.min(e.clientX+14,innerWidth-tip.offsetWidth-8)+'px';tip.style.top=(e.clientY+16)+'px'};b.onmouseleave=function(){tip.hidden=true}}
function klik(k,v){tip.hidden=true;S[k]=S[k]===v?'':v;hal=0;gambar()}
// ---------- dashboard ----------
function mendatar(id,k,maks){var m=hitung(lolos(k),function(a){return a[k]}),u=$(id);u.textContent='';var a=Object.keys(m).map(function(v){return[v,m[v]]}).sort(function(p,q){return q[1]-p[1]||(p[0]<q[0]?-1:1)}).filter(function(v,i){return i<maks||v[0]===S[k]}),x=Math.max.apply(null,a.map(function(v){return v[1]}).concat(1));
  if(!a.length)u.append(el('li','kosong','Tidak ada kegiatan untuk saringan ini.'));
  a.forEach(function(v){var li=el('li'),b=tombol(S[k]&&S[k]!==v[0]?'redam':'',null,function(){klik(k,v[0])}),w=el('span'),i=el('i');i.style.width=v[1]/x*100+'%';w.append(i);b.append(el('span',null,v[0]),w,el('em',null,fmt(v[1])));pasangTip(b,v[0]+': '+fmt(v[1])+' kegiatan');li.append(b);u.append(li)})}
function tabelTahun(){var d=lolos(),f=function(e){return[e.length,jumlah(e,nTl),jumlah(e,berkasA),e.filter(function(a){return a.stt==='Selesai'}).length,e.filter(function(a){return a.stt==='Berlangsung'}).length,e.filter(function(a){return a.stt==='Belum ada tindak lanjut'}).length,e.filter(function(a){return a.stt==='Tidak ditindaklanjuti'}).length]};
  return[['Tahun','Kegiatan','Tindak lanjut','Berkas','Selesai','Berlangsung','Belum ada tindak lanjut','Tidak ditindaklanjuti']].concat(TH.filter(function(y){return d.some(function(a){return a.y===y})}).map(function(y){return[String(y)].concat(f(d.filter(function(a){return a.y===y})))}),[['Total'].concat(f(d))])}
function dash(){var d=lolos(),n=jumlah(d,nTl),A=$('angka');A.textContent='';
  [[d.length,'kegiatan advis teknis'],[n,'tindak lanjut'],[jumlah(d,berkasA),'berkas surat dan produk'],[d.filter(function(a){return a.stt==='Berlangsung'}).length,'kegiatan masih berlangsung']].forEach(function(v){var k=el('div','kotak');k.append(el('b',null,fmt(v[0])),el('span',null,v[1]));A.append(k)});
  var dy=lolos('y'),m=hitung(dy,function(a){return a.y}),x=Math.max.apply(null,TH.map(function(y){return m[y]||0}).concat(1)),g=$('g-y'),G=$('g-tl');g.textContent=G.textContent='';
  TH.forEach(function(y){var c=m[y]||0,b=tombol(S.y&&S.y!==String(y)?'redam':'',null,function(){klik('y',String(y))}),i=el('i');i.style.height=c/x*76+'%';b.append(el('em',null,fmt(c)),i,el('span',null,y));pasangTip(b,y+': '+fmt(c)+' kegiatan');g.append(b)});
  var T=TH.map(function(y){var e=dy.filter(function(a){return a.y===y&&nTl(a)}),t=jumlah(e,nTl);return[y,e.length,t-e.length]}),mx=Math.max.apply(null,T.map(function(v){return v[1]+v[2]}).concat(1));
  T.forEach(function(v){var b=tombol(S.y&&S.y!==String(v[0])?'redam':'',null,function(){klik('y',String(v[0]))}),p=el('i','b'),q=el('i');p.style.height=v[2]/mx*72+'%';q.style.height=v[1]/mx*72+'%';b.append(el('em',null,fmt(v[1]+v[2])),p,q,el('span',null,v[0]));pasangTip(b,v[0]+': '+fmt(v[1])+' pertama, '+fmt(v[2])+' berikutnya');G.append(b)});
  mendatar('g-kl','kl',10);mendatar('g-lo','lo',10);isiTabel($('tth'),tabelTahun(),true);}
// ---------- informasi publik ----------
function bulanan(j,d,f,daftar,persen){var m={};d.forEach(function(a){var k=f(a);if(!k)return;m[k]=m[k]||Array(13).fill(0);m[k][bulan(a)]++});var K=(daftar||[]).slice();Object.keys(m).sort(function(a,b){return jumlah(m[b],Number)-jumlah(m[a],Number)||(a<b?-1:1)}).forEach(function(k){if(K.indexOf(k)<0)K.push(k)});
  var tot=Array(13).fill(0);K.forEach(function(k){(m[k]||[]).forEach(function(n,i){tot[i]+=n})});var J=jumlah(tot,Number),tt=tot[0]>0,brs=function(n,v){v=v||Array(13).fill(0);var s=jumlah(v,Number);return[n].concat(v.slice(1),tt?[v[0]]:[],[s],persen?[(J?s/J*100:0).toLocaleString('id-ID',{maximumFractionDigits:1})+'%']:[])};
  return{j:j,r:[['',].concat(BLN,tt?['Tanpa tanggal']:[],['Jumlah'],persen?['Persentase']:[])].concat(K.map(function(k){return brs(k,m[k])}),[brs('Total',tot)])}}
function kategori(a){if(a.rg)return a.rg.kt;var c=tl(a).map(function(p){return p.c});return c.indexOf('Tindaklanjut Dirbintek')>=0?'Kategori 1: produk resmi BGTS, ditindaklanjuti Dirbintek':c.indexOf('Produk ditandatangani Pemohon')>=0?'Kategori 2: produk resmi dari pemohon':c.indexOf('Arsip SIMANIS')>=0?'Kategori 3: arsip internal':'Belum ada kategori'}
function daftarPub(){var d=lolos(),t=[S.y?'Tahun '+S.y:TH[0]+'–'+TH[TH.length-1]].concat(Object.keys(NAMA).filter(function(k){return k!=='y'&&S[k]}).map(function(k){return S[k]})).join(', '),P=function(k){return pilihan(k)},o=[
  bulanan('Klasifikasi permasalahan',d,function(a){return a.kl},P('kl')),bulanan('Lokasi',d,function(a){return a.lo},P('lo')),bulanan('Klasifikasi pemohon',d,function(a){return a.go},P('go'),1),bulanan('Status pelaksanaan',d,function(a){return a.stt},['Berlangsung','Selesai'],1),
  bulanan('Pemohon dari unit kerja DJBM',d,function(a){return a.go==='DJBM'&&(a.pm||'Tidak tercatat')}),bulanan('Jenis agenda',d,function(a){return a.ja||'Tidak tercatat'},null,1)];
  var e=d.filter(function(a){return a.y>=2026});if(e.length){o.push(bulanan('Lingkup agenda'+(S.y?'':' (mulai 2026)'),e,function(a){return a.li||'Tidak tercatat'},P('li'),1),bulanan('Kategori produk'+(S.y?'':' (mulai 2026)'),e,kategori,null,1))}
  o.forEach(function(x){x.j+=', '+t});return o}
function publik(){var w=$('pub');w.textContent='';daftarPub().forEach(function(x){var k=el('section','kotak'),g=el('div','gulir'),t=el('table','num');k.style.marginTop='16px';isiTabel(t,x.r,true);g.append(t);k.append(el('h2',null,x.j),g);w.append(k)})}
$('cetak').onclick=function(){print()};
$('x-pub').onclick=function(){var r=[];daftarPub().forEach(function(x){r.push([x.j]);r=r.concat(x.r,[[]])});csv('Informasi Publik Advis Teknis'+(S.y?' '+S.y:'')+'.csv',r)};
function aman(v){return String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
$('word').onclick=function(){simpanBerkas('Informasi Publik Advis Teknis'+(S.y?' '+S.y:'')+'.doc','\ufeff<html xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>@page S{size:841.9pt 595.3pt;mso-page-orientation:landscape;margin:50pt}div.S{page:S}body{font-family:Arial;font-size:9pt}table{border-collapse:collapse;width:100%}th{background:#0b1e36;color:#fff}td,th{font-size:9pt}td{text-align:right}td.a{text-align:left}</style></head><body><div class="S"><h1>Informasi Publik Layanan Advis Teknis BGTS</h1><p>Dibuat '+tgl(hariIni())+' dari SIMANIS-BGTS</p>'+daftarPub().map(function(x){return'<h2>'+aman(x.j)+'</h2><table border="1" cellspacing="0" cellpadding="3">'+x.r.map(function(b,i){return'<tr>'+b.map(function(v,n){return i?'<td'+(n?'':' class="a"')+'>'+aman(typeof v==='number'?fmt(v):v)+'</td>':'<th>'+aman(v)+'</th>'}).join('')+'</tr>'}).join('')+'</table>'}).join('')+'</div></body></html>','application/msword')};
var DASAR={};Object.keys(PIL).forEach(function(k){DASAR[k]=(ISI.pilihan[PIL[k]]||[]).slice()});DASAR.c=['Tindaklanjut Dirbintek','Produk ditandatangani Pemohon','Arsip SIMANIS'];DASAR.g.push('Tidak Ditindaklanjuti');DASAR.j.push('Dalam proses');DASAR.kp=DASAR.kp.filter(function(x){return x!=='-'});
function pilihan(k){return DASAR[k].concat(ISIPIL[k]||[])}
function gambar(){isiSaring();dash();publik()}
siapkan();gambar();$('isi').hidden=false;
$('sumber').textContent='Data per '+tgl(D.per)+'. Klik grafik untuk menyaring.';
})();
