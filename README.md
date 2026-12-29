# Portal SIMANIS - BGTS

Pengganti portal Power Pages. Situs statis (HTML, CSS, dan sedikit JavaScript untuk jam), tanpa database dan tanpa proses build.

## Menayangkan di GitHub Pages

1. Buat repositori baru, misalnya `simanis-bgts`, di akun atau organisasi milik balai. Pada paket GitHub gratis, repositori harus publik agar Pages dapat dipakai.
2. Pilih **Add file > Upload files**, lalu unggah seluruh *isi* folder ini. `index.html` harus berada di tingkat teratas.
3. Buka **Settings > Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Situs tayang di `https://NAMA-AKUN.github.io/simanis-bgts/`. Uji semua menu.
5. Di pengelola tautan s.pu.go.id, ubah tujuan `OTc1/simanisbgts` ke alamat baru itu.

Folder yang sama dapat diunggah ke hosting web lain, termasuk server kementerian.

## Mengubah isi

- Menu: `index.html`, `modul-internal/index.html`, `peminjaman-software/index.html`
- Warna dan tata letak: `assets/style.css`
- Logo: ganti `assets/logo-bgts.png`

Jangan menyimpan data, dokumen, atau kata sandi di repositori ini. Data tetap di SharePoint dan formulir.
