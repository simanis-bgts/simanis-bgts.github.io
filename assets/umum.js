// Dipakai halaman tracking dan software
function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function tgl(s){if(!s)return'-';var a=s.split('-');return +a[2]+' '+['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][a[1]-1]+' '+a[0]}
function hariIni(){return new Date(Date.now()+252e5).toISOString().slice(0,10)}
function tabel(t,b){t.textContent='';var h=el('thead'),r=el('tr'),y=el('tbody');b[0].forEach(function(v){r.append(el('th',null,v))});h.append(r);b.slice(1).forEach(function(x){var q=el('tr');x.forEach(function(v){var c=el('td');c.append(v);q.append(c)});y.append(q)});t.append(h,y)}
function lencana(s,ok){return el('span','st'+(ok?' sel':''),s)}
async function data(n){var r=await fetch('../data/'+n+'.json',{cache:'no-cache'});if(!r.ok)throw new Error('Data belum bisa dimuat. Coba lagi beberapa saat lagi.');return r.json()}
