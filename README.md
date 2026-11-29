# PreLoved – Website E-Commerce Preloved Branded

Proyek UAS **Praktik E-Commerce**. Website statis tanpa backend dan tanpa framework.

> Seluruh rangkaian pada transaksi adalah **data contoh/simulasi**. Karena develop tidak mengintegrasikan payment gateaway. Silahkan jika anda ingin mencoba nya sendiri. Namun develop disini hanya simulasi pada transaksi.

## Fitur dan alur

1. **Beranda**: pencarian, 3 kategori (Atasan, Tas, Aksesoris), urutkan harga termurah/termahal.
2. **Detail produk**: klik produk untuk melihat deskripsi, kondisi, bahan, dan stok. Ukuran **S/M/L/XL hanya muncul untuk kategori Atasan**; Tas dan Aksesoris tanpa ukuran.
3. **Keranjang**: ubah jumlah, **hapus produk**, lihat subtotal.
4. **Checkout dan ringkasan pesanan**: data penerima, kurir, metode pembayaran, rincian harga dan total bayar.
5. **Delivery**: simulasi pengantaran (10 detik), lalu muncul **notifikasi** "Pesanan sudah diantarkan".
6. **Ulasan**: beri bintang dan komentar, lalu **Selesai**.

Keranjang dan status pesanan tersimpan di `localStorage`, jadi tidak hilang saat halaman di-refresh.

## Struktur file

```
index.html   → kerangka halaman
style.css    → tampilan (gradient #84E0F5 → #FFFFFF)
app.js       → data produk dan seluruh logika
README.md
```

## Menjalankan di komputer

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python -m http.server 8000
# lalu buka http://localhost:8000
```

## Publish ke GitHub Pages

1. Buat repository baru di GitHub (mis. `preloved-lux-store`), set **Public**.
2. Unggah keempat file ke root repository (tombol **Add file → Upload files**), lalu **Commit changes**.
3. Buka **Settings → Pages**. Pada *Build and deployment*, pilih **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, lalu **Save**.
4. Tunggu 1–2 menit. Alamat situs: `https://<username>.github.io/preloved-store/`.

Atau lewat terminal:

```bash
git init
git add .
git commit -m "Website PreLoved UAS E-Commerce"
git branch -M main
git remote add origin https://github.com/<username>/preloved-lux-store.git
git push -u origin main
```
