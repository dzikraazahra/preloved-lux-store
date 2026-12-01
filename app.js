'use strict';

const PRODUCTS = [
  // ---- ATASAN (pakai ukuran) ----
  { id: 1, cat: 'atasan', brand: 'Ralph Lauren', name: 'Kemeja Oxford Slim Fit', price: 245000, stock: 3, cond: '90%', material: 'Katun oxford', color: '#5b8fc7',
    desc: 'Kemeja oxford lengan panjang dengan logo pony kecil di dada. Kain tebal, adem, dan masih rapi di bagian kerah serta kancing. Cocok untuk kuliah maupun acara semi formal.', img: 'images/images1.jpg' },
  { id: 2, cat: 'atasan', brand: 'Lacoste', name: 'Polo Shirt Classic Fit', price: 320000, stock: 2, cond: '85%', material: 'Petit piqué katun', color: '#2f8f6b',
    desc: 'Polo shirt klasik dengan bahan piqué yang nyaman dipakai seharian. Ada sedikit bekas pemakaian wajar di bagian lengan, tidak mengganggu tampilan.', img: 'images/images13.jpg' },
  { id: 3, cat: 'atasan', brand: 'Tommy Hilfiger', name: 'Sweater Rajut Bergaris', price: 350000, stock: 2, cond: '88%', material: 'Katun rajut', color: '#c0443f',
    desc: 'Sweater rajut dengan motif garis dan bordir logo di dada. Hangat tapi tidak terlalu tebal, tidak bulu-bulu, dan tidak melar.', img: 'images/images3.jpg' },
  { id: 4, cat: 'atasan', brand: 'Zara', name: 'Blouse Satin Putih', price: 185000, stock: 1, cond: '92%', material: 'Satin poliester', color: '#8a7fb8',
    desc: 'Blouse satin dengan jatuh kain yang halus dan potongan longgar. Tidak ada noda dan tidak ada bagian yang sobek.', img: 'images/images4.jpg' },
  // ---- ATASAN: tambahan (id 13-20) ----
  { id: 13, cat: 'atasan', brand: 'Uniqlo', name: 'AIRism Cotton Oversized Tee', price: 95000, stock: 4, cond: '90%', material: 'Katun AIRism', color: '#e8e8e8',
    desc: 'Kaos oversized yang ringan dan adem, potongan jatuh. Tidak ada noda, kerah masih kencang dan tidak melar.', img: 'images/atasan13.jpg' },
  { id: 14, cat: 'atasan', brand: 'Nike', name: 'Dri-FIT Training Tee', price: 135000, stock: 3, cond: '88%', material: 'Poliester Dri-FIT', color: '#1f2933',
    desc: 'Kaos olahraga dengan bahan menyerap keringat dan logo swoosh di dada. Cocok untuk gym maupun harian.', img: 'images/atasan14.jpg' },
  { id: 15, cat: 'atasan', brand: 'Adidas', name: 'Originals Trefoil Tee', price: 150000, stock: 3, cond: '90%', material: 'Katun', color: '#2b4c7e',
    desc: 'Kaos dengan cetakan logo trefoil kecil di depan kanan. Sablon masih utuh dan tidak retak.', img: 'images/atasan15.jpg' },
  { id: 16, cat: 'atasan', brand: "Levi's", name: 'Western Denim Shirt', price: 285000, stock: 2, cond: '85%', material: 'Denim katun', color: '#4a6fa5',
    desc: 'Kemeja denim lengan panjang dengan kancing press. Warna sedikit pudar alami, kondisi kain masih kuat.', img: 'images/atasan16.jpg' },
  { id: 17, cat: 'atasan', brand: 'Champion', name: 'Reverse Weave Hoodie', price: 380000, stock: 2, cond: '88%', material: 'Fleece katun tebal', color: '#7a8fa6',
    desc: 'Hoodie tebal dengan logo C di lengan. Hangat, tidak berbulu, dan tali hoodie masih lengkap.', img: 'images/atasan17.jpg' },
  { id: 18, cat: 'atasan', brand: 'Massimo Dutti', name: 'Kemeja Linen Lengan Panjang', price: 310000, stock: 2, cond: '92%', material: 'Linen', color: '#c9b79c',
    desc: 'Kemeja linen dengan potongan longgar dan kerah rapi bewarna coklat susu. Ringan untuk cuaca panas dan mudah dipadukan.', img: 'images/atasan18.jpg' },
  { id: 19, cat: 'atasan', brand: 'Gap', name: 'Logo Pullover Hoodie', price: 210000, stock: 3, cond: '87%', material: 'Katun fleece', color: '#2c3e50',
    desc: 'Hoodie pullover dengan logo Gap di dada. Kantong depan masih utuh dan jahitan kuat.', img: 'images/atasan19.jpg' },
  { id: 20, cat: 'atasan', brand: 'Calvin Klein', name: 'Slim Fit Polo Shirt', price: 275000, stock: 2, cond: '90%', material: 'Katun piqué', color: '#34495e',
    desc: 'Polo slim fit dengan kerah yang masih tegak. Tampilan rapi untuk kuliah atau kerja kasual.', img: 'images/atasan20.jpg' },

  // ---- TAS ----
  { id: 5, cat: 'tas', brand: 'Longchamp', name: 'Le Pliage Tote Medium', price: 1450000, stock: 1, cond: '85%', material: 'Nilon dengan trim kulit', color: '#2b2b2b',
    desc: 'Tote lipat ringan dengan handle kulit dark grey. Resleting lancar, bagian dalam bersih, dan sudut tas masih terjaga. Muat laptop 13 inci.', img: 'images/images5.jpg' },
  { id: 6, cat: 'tas', brand: 'Michael Kors', name: 'Jet Set Travel Tote', price: 1850000, stock: 1, cond: '90%', material: 'Kulit saffiano', color: '#b07a4e',
    desc: 'Tote berstruktur dengan beberapa kompartemen dalam. Hardware emas masih mengilap, ada sedikit goresan halus di dasar tas.', img: 'images/images6.jpg' },
  { id: 7, cat: 'tas', brand: 'Coach', name: 'Shoulder Bag Tabby', price: 2350000, stock: 1, cond: '88%', material: 'Kulit sapi', color: '#7a4a35',
    desc: 'Shoulder bag kulit dengan kancing khas dan tali yang bisa disesuaikan. Kulit masih lembut, jahitan kuat.', img: 'images/images7.jpg' },
  { id: 8, cat: 'tas', brand: 'Charles & Keith', name: 'Crossbody Bag Mini', price: 390000, stock: 2, cond: '90%', material: 'Kulit sintetis', color: '#d58aa3',
    desc: 'Tas selempang mini untuk barang harian: HP, dompet kecil, dan lip balm. Rantai dan resleting masih berfungsi normal.', img: 'images/images8.jpg' },
  // ---- TAS: tambahan (id 21-28) ----
  { id: 21, cat: 'tas', brand: 'Kate Spade', name: 'Staci Small Satchel', price: 1650000, stock: 1, cond: '88%', material: 'Kulit saffiano', color: '#d97b8f',
    desc: 'Satchel kecil berstruktur dengan tali bahu yang bisa dilepas. Hardware masih mengilap dan bagian dalam bersih.', img: 'images/tas21.jpg' },
  { id: 22, cat: 'tas', brand: 'Furla', name: 'Metropolis Mini Crossbody', price: 1750000, stock: 1, cond: '90%', material: 'Kulit saffiano', color: '#c0392b',
    desc: 'Tas selempang mini dengan detail logo logam di depan. Ada sedikit goresan halus di sudut, tidak mengganggu.', img: 'images/tas22.jpg' },
  { id: 23, cat: 'tas', brand: 'Guess', name: 'Noelle Crossbody Bag', price: 750000, stock: 2, cond: '90%', material: 'Kulit sintetis', color: '#a98467',
    desc: 'Tas selempang dengan logo Guess di depan dan tali rantai. Resleting lancar dan lapisan dalam bersih.', img: 'images/tas23.jpg' },
  { id: 24, cat: 'tas', brand: 'Eastpak', name: "Padded Pak'r Backpack", price: 420000, stock: 3, cond: '88%', material: 'Nilon', color: '#34495e',
    desc: 'Ransel dengan bantalan di punggung dan kompartemen laptop. Tali dan resleting masih kuat.', img: 'images/tas24.jpg' },
  { id: 25, cat: 'tas', brand: 'Herschel', name: 'Little America Backpack', price: 650000, stock: 2, cond: '90%', material: 'Poliester', color: '#7f5539',
    desc: 'Ransel dengan penutup tali kulit sintetis dan saku depan magnetik. Muat laptop 15 inci.', img: 'images/tas25.jpg' },
  { id: 26, cat: 'tas', brand: 'Fjällräven', name: 'Kånken Classic', price: 780000, stock: 2, cond: '88%', material: 'Vinylon F', color: '#e6b422',
    desc: 'Ransel ikonik yang ringan dan tahan air. Warna masih cerah dan tidak ada bagian yang sobek.', img: 'images/tas26.jpg' },
  { id: 27, cat: 'tas', brand: 'Tory Burch', name: 'Ella Tote', price: 2900000, stock: 1, cond: '85%', material: 'Nilon dengan trim kulit', color: '#2b2b2b',
    desc: 'Tote lapang untuk keperluan harian dan laptop. Handle kulit masih kuat, ada bekas pakai wajar di dasar tas.', img: 'images/tas27.jpg' },
  { id: 28, cat: 'tas', brand: 'Anello', name: 'Mini Rucksack Polyester', price: 320000, stock: 3, cond: '92%', material: 'Poliester', color: '#6c8ea4',
    desc: 'Ransel mini dengan mulut tas lebar. Banyak saku luar sehingga barang mudah dicari.', img: 'images/tas28.jpg' },

  // ---- AKSESORIS ----
  { id: 9, cat: 'aksesoris', brand: 'Swarovski', name: 'Kalung Kristal Pendant', price: 650000, stock: 1, cond: '95%', material: 'Kristal, lapis rhodium', color: '#4aa3c9',
    desc: 'Kalung dengan liontin kristal berkilau dan rantai halus. Kristal tidak ada yang lepas, lapisan logam masih bagus.', img: 'images/images9.jpg' },
  { id: 10, cat: 'aksesoris', brand: 'Pandora', name: 'Gelang Charm Moments', price: 780000, stock: 1, cond: '92%', material: 'Perak 925', color: '#9aa7b3',
    desc: 'Gelang perak dengan kunci pengait aman, bisa ditambah charm sendiri. Sudah dibersihkan dan dipoles.', img: 'images/images10.jpg' },
  { id: 11, cat: 'aksesoris', brand: 'Fossil', name: 'Jam Tangan Analog Rose Gold', price: 720000, stock: 2, cond: '88%', material: 'Stainless steel', color: '#c78b6b',
    desc: 'Jam tangan analog dengan strap stainless dan face bersih. Mesin berjalan normal, kaca tidak retak, baterai baru diganti.', img: 'images/images11.jpg' },
  { id: 12, cat: 'aksesoris', brand: 'Ray-Ban', name: 'Kacamata Wayfarer Classic', price: 890000, stock: 1, cond: '90%', material: 'Acetate', color: '#3a3a3a',
    desc: 'Kacamata hitam model Wayfarer klasik. Lensa tanpa goresan dalam, engsel masih kencang, termasuk casing.', img: 'images/images12.jpg' },
  // ---- AKSESORIS: tambahan (id 29-36) ----
  { id: 29, cat: 'aksesoris', brand: 'Casio', name: 'G-Shock GA-2100', price: 1250000, stock: 2, cond: '90%', material: 'Resin karbon', color: '#2b2b2b',
    desc: 'Jam tangan G-Shock yang tahan benturan dan air. Fungsi masih normal dan kaca tanpa retak.', img: 'images/aksesoris29.jpg' },
  { id: 30, cat: 'aksesoris', brand: 'Daniel Wellington', name: 'Classic Petite Watch', price: 650000, stock: 2, cond: '90%', material: 'Stainless steel dan strap mesh', color: '#c9a66b',
    desc: 'Jam tangan tipis dengan strap mesh rose gold. Mesin berjalan baik dan baterai baru diganti.', img: 'images/aksesoris30.jpg' },
  { id: 31, cat: 'aksesoris', brand: 'Oakley', name: 'Holbrook Sunglasses', price: 980000, stock: 2, cond: '88%', material: 'O Matter', color: '#3a3a3a',
    desc: 'Kacamata hitam dengan frame ringan dan lensa tanpa goresan dalam. Engsel masih kencang.', img: 'images/aksesoris31.jpg' },
  { id: 32, cat: 'aksesoris', brand: 'Pandora', name: 'Timeless Ring Silver', price: 450000, stock: 2, cond: '95%', material: 'Perak 925', color: '#9aa7b3',
    desc: 'Cincin perak dengan batu zirkonia berkilau. Sudah dibersihkan dan dipoles.', img: 'images/aksesoris32.jpg' },
  { id: 33, cat: 'aksesoris', brand: 'Swarovski', name: 'Constella Stud Earrings', price: 520000, stock: 2, cond: '95%', material: 'Kristal, lapis rhodium', color: '#4aa3c9',
    desc: 'Anting stud kristal berkilau. Semua batu masih lengkap dan pengait kencang.', img: 'images/aksesoris33.jpg' },
  { id: 34, cat: 'aksesoris', brand: 'Seiko', name: 'Seiko 5 Sports Automatic', price: 2300000, stock: 1, cond: '88%', material: 'Stainless steel', color: '#34495e',
    desc: 'Jam tangan otomatis dengan tanggal dan hari. Mesin berjalan akurat, ada sedikit gores halus di strap.', img: 'images/aksesoris34.jpg' },
  { id: 35, cat: 'aksesoris', brand: 'Fossil', name: 'Dompet Kulit Bifold', price: 330000, stock: 3, cond: '90%', material: 'Kulit asli', color: '#6b4226',
    desc: 'Dompet lipat dengan slot kartu dan kompartemen uang. Kulit masih lembut dan jahitan rapi.', img: 'images/aksesoris35.jpg' },
  { id: 36, cat: 'aksesoris', brand: 'Calvin Klein', name: 'Leather Reversible Belt', price: 290000, stock: 3, cond: '90%', material: 'Kulit', color: '#2b2b2b',
    desc: 'Ikat pinggang kulit dua sisi (hitam dan cokelat) dengan kepala gesper yang bisa diputar. Gesper tidak berkarat.', img: 'images/aksesoris36.jpg' },
];

const SIZES = ['S', 'M', 'L', 'XL'];
const SHIPPING = { reguler: 15000, express: 25000 };
const DELIVERY_MS = 10000; // lama simulasi pengantaran (10 detik)

/* ---------- Helper ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rupiah = n => 'Rp' + Number(n).toLocaleString('id-ID');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = id => PRODUCTS.find(p => p.id === Number(id));
const store = {
  get(k, d) { try { const v = localStorage.getItem('preloved_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('preloved_' + k, JSON.stringify(v)); } catch (e) { /* abaikan */ } },
  del(k) { try { localStorage.removeItem('preloved_' + k); } catch (e) { /* abaikan */ } }
};

/* ---------- Ikon ---------- */
const ICONS = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>',
  bike: '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 8v6M9 11h6"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'
};
const icon = (n, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ICONS[n]}</svg>`;
const initIcons = (root = document) => $$('i[data-icon]', root).forEach(el => { el.innerHTML = icon(el.dataset.icon); });

/* ---------- Gambar produk (foto atau ilustrasi otomatis) ---------- */
const ART = {
  atasan: c => `<path d="M30 18 L42 12 Q50 22 58 12 L70 18 L88 34 L78 46 L70 40 L70 86 L30 86 L30 40 L22 46 L12 34 Z" fill="${c}"/>`,
  tas: c => `<path d="M35 42 Q35 14 50 14 Q65 14 65 42" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><rect x="20" y="38" width="60" height="48" rx="7" fill="${c}"/>`,
  aksesoris: c => `<path d="M20 16 Q50 74 80 16" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M50 60 L62 74 L50 92 L38 74 Z" fill="${c}"/>`
};
function art(p) {
  if (p.img) return `<img src="${esc(p.img)}" alt="${esc(p.brand + ' ' + p.name)}" loading="lazy">`;
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(p.brand + ' ' + p.name)}" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="g${p.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8f4fb"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>
    <rect width="100" height="100" fill="url(#g${p.id})"/>${ART[p.cat](p.color)}</svg>`;
}

/* ---------- State ---------- */
const state = {
  cat: 'semua',
  q: '',
  sort: 'default',
  cart: store.get('cart', []),
  order: store.get('order', null)
};
let deliveryTimer = null;
const saveCart = () => store.set('cart', state.cart);
const saveOrder = () => state.order ? store.set('order', state.order) : store.del('order');

const cartCount = () => state.cart.reduce((a, l) => a + l.qty, 0);
const cartSubtotal = () => state.cart.reduce((a, l) => a + byId(l.id).price * l.qty, 0);

/* ---------- Toast ---------- */
function toast(msg, opts = {}) {
  const el = document.createElement('div');
  el.className = 'toast' + (opts.notif ? ' notif' : '');
  el.innerHTML = (opts.notif ? icon('bell', 'width="20" height="20"') : '') +
    `<div>${opts.title ? `<b>${esc(opts.title)}</b>` : ''}${esc(msg)}</div>`;
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), opts.notif ? 7000 : 3200);
}

/* ---------- Katalog ---------- */
function renderProducts() {
  const q = state.q.trim().toLowerCase();
  let list = PRODUCTS.filter(p =>
    (state.cat === 'semua' || p.cat === state.cat) &&
    (!q || (p.name + ' ' + p.brand + ' ' + p.cat).toLowerCase().includes(q)));
  if (state.sort === 'asc') list.sort((a, b) => a.price - b.price);
  if (state.sort === 'desc') list.sort((a, b) => b.price - a.price);

  $('#productGrid').innerHTML = list.map(p => `
    <button class="product" data-id="${p.id}" aria-label="Lihat ${esc(p.brand + ' ' + p.name)}">
      <div class="pic">${art(p)}</div>
      <div class="meta">
        <span class="brand">${esc(p.brand)}</span>
        <span class="name">${esc(p.name)}</span>
        <span class="pill">Kondisi ${esc(p.cond)}</span>
        <span class="price">${rupiah(p.price)}</span>
      </div>
    </button>`).join('');
  $('#shopEmpty').hidden = list.length > 0;
}

/* ---------- Detail produk ---------- */
function openProduct(id) {
  const p = byId(id);
  if (!p) return;
  const needSize = p.cat === 'atasan';
  let size = null, qty = 1;
  const dlg = $('#productDialog');

  dlg.innerHTML = `
    <div class="pd">
      <button class="close" data-close aria-label="Tutup">&times;</button>
      <div class="pic">${art(p)}</div>
      <div class="pd-info">
        <span class="brand muted" style="font-size:.75rem;letter-spacing:.06em;text-transform:uppercase">${esc(p.brand)}</span>
        <h2>${esc(p.name)}</h2>
        <div class="price">${rupiah(p.price)}</div>
        <p>${esc(p.desc)}</p>
        <dl class="specs">
          <dt>Kategori</dt><dd style="text-transform:capitalize">${esc(p.cat)}</dd>
          <dt>Kondisi</dt><dd>${esc(p.cond)}</dd>
          <dt>Bahan</dt><dd>${esc(p.material)}</dd>
          <dt>Stok</dt><dd>${p.stock} pcs</dd>
        </dl>
        ${needSize ? `
          <div class="label">Pilih ukuran</div>
          <div class="sizes" id="sizes">${SIZES.map(s => `<button type="button" class="size" data-size="${s}">${s}</button>`).join('')}</div>` : ''}
        <div class="label">Jumlah</div>
        <div class="qty"><button type="button" data-q="-1" aria-label="Kurangi">−</button><span id="pdQty">1</span><button type="button" data-q="1" aria-label="Tambah">+</button></div>
        <div class="err" id="pdErr" role="alert"></div>
        <button class="btn btn-primary" id="pdAdd">Masukkan ke Keranjang</button>
      </div>
    </div>`;

  dlg.onclick = e => {
    if (e.target === dlg || e.target.closest('[data-close]')) return dlg.close();
    const sz = e.target.closest('.size');
    if (sz) {
      size = sz.dataset.size;
      $$('.size', dlg).forEach(b => b.classList.toggle('active', b === sz));
      $('#pdErr', dlg).textContent = '';
    }
    const qb = e.target.closest('[data-q]');
    if (qb) {
      qty = Math.min(p.stock, Math.max(1, qty + Number(qb.dataset.q)));
      $('#pdQty', dlg).textContent = qty;
    }
    if (e.target.id === 'pdAdd') {
      if (needSize && !size) { $('#pdErr', dlg).textContent = 'Pilih ukuran terlebih dahulu.'; return; }
      addToCart(p.id, needSize ? size : null, qty);
      dlg.close();
    }
  };
  dlg.showModal();
}

/* ---------- Keranjang ---------- */
function addToCart(id, size, qty) {
  const p = byId(id);
  const k = id + '|' + (size || '');
  const line = state.cart.find(l => l.key === k);
  const total = (line ? line.qty : 0) + qty;
  const capped = Math.min(p.stock, total);
  if (line) line.qty = capped; else state.cart.push({ key: k, id, size, qty: capped });
  saveCart(); updateBadge();
  toast(total > p.stock
    ? `Stok ${p.name} hanya ${p.stock}. Jumlah di keranjang disesuaikan.`
    : `${p.name}${size ? ' (' + size + ')' : ''} masuk keranjang.`);
}

function updateBadge() {
  const n = cartCount();
  const b = $('#cartCount');
  b.textContent = n; b.hidden = n === 0;
}

function renderCart() {
  const box = $('#cartList'), sum = $('#cartSummary');
  if (!state.cart.length) {
    box.innerHTML = `<div class="empty"><p>Keranjang masih kosong.</p><a class="btn btn-primary" href="#shop">Mulai Belanja</a></div>`;
    sum.hidden = true;
    return;
  }
  sum.hidden = false;
  box.innerHTML = state.cart.map(l => {
    const p = byId(l.id);
    return `<div class="line" data-key="${esc(l.key)}">
      <div class="pic">${art(p)}</div>
      <div class="info">
        <b>${esc(p.brand)} – ${esc(p.name)}</b>
        <span class="muted">${l.size ? 'Ukuran ' + esc(l.size) + ' · ' : ''}${rupiah(p.price)}</span>
        <span>Subtotal: <b>${rupiah(p.price * l.qty)}</b></span>
      </div>
      <div class="side">
        <div class="qty"><button data-act="dec" aria-label="Kurangi">−</button><span>${l.qty}</span><button data-act="inc" aria-label="Tambah" ${l.qty >= p.stock ? 'disabled' : ''}>+</button></div>
        <button class="icon-btn" data-act="del" aria-label="Hapus ${esc(p.name)}">${icon('trash', 'width="16" height="16"')} Hapus</button>
      </div>
    </div>`;
  }).join('');

  sum.innerHTML = `
    <h3>Ringkasan Pesanan</h3>
    <div class="rows">
      <div><span>Jumlah barang</span><span>${cartCount()}</span></div>
      <div><span>Subtotal</span><span>${rupiah(cartSubtotal())}</span></div>
      <div><span>Ongkos kirim</span><span class="muted">dipilih di checkout</span></div>
      <div class="total"><span>Total sementara</span><span>${rupiah(cartSubtotal())}</span></div>
    </div>
    <a class="btn btn-primary block" href="#checkout">Lanjut ke Checkout</a>
    <a class="btn btn-ghost block" href="#shop">Tambah Barang Lain</a>`;
}

function cartAction(e) {
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  const key = btn.closest('.line').dataset.key;
  const idx = state.cart.findIndex(l => l.key === key);
  if (idx < 0) return;
  const line = state.cart[idx], p = byId(line.id);
  if (btn.dataset.act === 'inc') line.qty = Math.min(p.stock, line.qty + 1);
  if (btn.dataset.act === 'dec') line.qty = Math.max(1, line.qty - 1);
  if (btn.dataset.act === 'del') { state.cart.splice(idx, 1); toast(`${p.name} dihapus dari keranjang.`); }
  saveCart(); updateBadge(); renderCart();
}

/* ---------- Checkout ---------- */
function shippingFee() {
  const c = $('input[name="courier"]:checked', $('#checkoutForm'));
  return SHIPPING[c ? c.value : 'reguler'];
}
function renderCheckout() {
  $('#checkoutItems').innerHTML = state.cart.map(l => {
    const p = byId(l.id);
    return `<li><span>${esc(p.name)}<br><small>${l.size ? 'Ukuran ' + esc(l.size) + ' · ' : ''}${l.qty} × ${rupiah(p.price)}</small></span><b>${rupiah(p.price * l.qty)}</b></li>`;
  }).join('');
  renderTotals();
}
function renderTotals() {
  const sub = cartSubtotal(), ship = shippingFee();
  $('#checkoutTotals').innerHTML = `
    <div><span>Subtotal (${cartCount()} barang)</span><span>${rupiah(sub)}</span></div>
    <div><span>Ongkos kirim</span><span>${rupiah(ship)}</span></div>
    <div class="total"><span>Total Bayar</span><span>${rupiah(sub + ship)}</span></div>`;
}

function submitCheckout(e) {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const fd = new FormData(form);
  const btn = $('#payBtn');
  btn.disabled = true; btn.textContent = 'Memproses pembayaran…';

  setTimeout(() => {
    const sub = cartSubtotal(), ship = SHIPPING[fd.get('courier')];
    state.order = {
      id: 'PL-' + Date.now().toString().slice(-6),
      items: state.cart.map(l => ({ ...l, name: byId(l.id).name, price: byId(l.id).price })),
      count: cartCount(), subtotal: sub, shipping: ship, total: sub + ship,
      name: String(fd.get('name')).trim(), phone: String(fd.get('phone')).trim(),
      address: String(fd.get('address')).trim(), payment: fd.get('payment'),
      courier: fd.get('courier'),
      status: 'shipping', deliverAt: Date.now() + DELIVERY_MS
    };
    saveOrder();
        if (window.DB) window.DB.saveOrder(state.order).catch(e => console.warn('Gagal simpan order', e));
    state.cart = []; saveCart(); updateBadge();
    form.reset();
    btn.disabled = false; btn.textContent = 'Bayar Sekarang';
    toast(`Pembayaran via ${state.order.payment} berhasil.`, { title: 'Been Paid!' });
    scheduleDelivery();
    location.hash = '#delivery';
  }, 1400);
}

/* ---------- Delivery ---------- */
function scheduleDelivery() {
  clearTimeout(deliveryTimer);
  const o = state.order;
  if (!o || o.status !== 'shipping') return;
  deliveryTimer = setTimeout(markDelivered, Math.max(0, o.deliverAt - Date.now()));
}
function markDelivered() {
  if (!state.order) return;
  state.order.status = 'delivered';
  saveOrder();
  toast(`Pesanan ${state.order.id} sudah sampai. Silahkan beri ulasan.`, { notif: true, title: 'Pesanan sudah diantarkan' });
  if (currentView() === 'delivery') renderDelivery();
}
function renderDelivery() {
  const o = state.order, box = $('#deliveryBox');
  const items = o.items.map(i => `<li><span>${esc(i.name)}${i.size ? ' (' + esc(i.size) + ')' : ''} × ${i.qty}</span><b>${rupiah(i.price * i.qty)}</b></li>`).join('');
  const detail = `<details class="order-detail"><summary>Detail pesanan ${esc(o.id)}</summary>
      <ul class="mini-list">${items}</ul>
      <div class="rows"><div><span>Ongkos kirim</span><span>${rupiah(o.shipping)}</span></div><div class="total"><span>Total</span><span>${rupiah(o.total)}</span></div></div>
      <p class="hint">Dikirim ke: ${esc(o.name)}, ${esc(o.address)}</p></details>`;

  if (o.status === 'shipping') {
    const remain = Math.max(0.1, (o.deliverAt - Date.now()) / 1000);
    box.innerHTML = `
      <span class="tag">Delivery</span>
      <div class="track moving" style="--dur:${remain}s"><span class="rider">${icon('bike')}</span></div>
      <h3 class="center">Pesanan anda sedang diantarkan, Harap menunggu…</h3>
      <div class="rows">
        <div><span>Subtotal</span><span class="paid">Been Paid!</span></div>
        <div><span>Jumlah Barang</span><b>${o.count}</b></div>
      </div>
      ${detail}`;
  } else {
    box.innerHTML = `
      <span class="tag">Delivery</span>
      <div class="track static"><i>${icon('bike')}</i></div>
      <h3 class="center">Pesanan Anda sudah diantarkan</h3>
      <p class="center muted">Terimakasih sudah berbelanja dikami. Silahkan beri ulasan sepuasnya.</p>
      ${detail}
      <a class="btn btn-primary block" href="#review">Ulasan</a>`;
  }
}

/* ---------- Ulasan ---------- */
let rating = 5;
function renderStars() {
  $('#stars').innerHTML = [1, 2, 3, 4, 5].map(n =>
    `<button type="button" class="star ${n <= rating ? 'on' : ''}" data-n="${n}" role="radio" aria-checked="${n === rating}" aria-label="${n} bintang">${icon('star')}</button>`).join('');
}
function finishReview() {
  const text = $('#reviewText').value.trim();
  const reviews = store.get('reviews', []);
  reviews.push({ order: state.order.id, rating, text, at: new Date().toISOString() });
  store.set('reviews', reviews);
    if (window.DB) window.DB.saveReview({ order: state.order.id, rating, text }).catch(e => console.warn('Gagal simpan ulasan', e));
  toast('Terimakasih atas ulasan Anda!');
  clearTimeout(deliveryTimer);
  state.order = null; saveOrder();
  $('#reviewText').value = ''; rating = 5;
  location.hash = '#shop';
}

/* ---------- Router ---------- */
const VIEWS = ['shop', 'cart', 'checkout', 'delivery', 'review'];
const currentView = () => {
  let v = (location.hash || '#shop').slice(1);
  if (!VIEWS.includes(v)) v = 'shop';
  if (v === 'checkout' && !state.cart.length) v = 'cart';
  if ((v === 'delivery' || v === 'review') && !state.order) v = 'shop';
  if (v === 'review' && state.order && state.order.status !== 'delivered') v = 'delivery';
  return v;
};
function route() {
  if (location.hash === '#categories') return; // anchor di beranda
  const v = currentView();
  VIEWS.forEach(n => { $('#view-' + n).hidden = n !== v; });
  if (v === 'cart') renderCart();
  if (v === 'checkout') renderCheckout();
  if (v === 'delivery') renderDelivery();
  if (v === 'review') renderStars();
  window.scrollTo(0, 0);
}

async function loadRemoteProducts() {
  if (!window.DB) return;
  try {
    const remote = await window.DB.loadProducts();
    if (!remote.length) return;
    PRODUCTS.splice(0, PRODUCTS.length, ...remote);
    state.cart = state.cart.filter(l => byId(l.id));
    saveCart(); updateBadge(); renderProducts();
    if (['cart', 'checkout', 'delivery'].includes(currentView())) route();
  } catch (e) {
    console.warn('Firestore tidak terbaca, memakai data lokal:', e);
  }
}

/* ---------- Init ---------- */
function init() {
  initIcons();
  renderProducts();
  updateBadge();

  $('#productGrid').addEventListener('click', e => {
    const card = e.target.closest('.product');
    if (card) openProduct(card.dataset.id);
  });
  $('#chips').addEventListener('click', e => {
    const c = e.target.closest('.chip');
    if (!c) return;
    state.cat = c.dataset.cat;
    $$('.chip').forEach(x => x.classList.toggle('active', x === c));
    renderProducts();
  });
  $('#searchInput').addEventListener('input', e => {
    state.q = e.target.value;
    if (currentView() !== 'shop') location.hash = '#shop';
    renderProducts();
  });
  $('#searchForm').addEventListener('submit', e => {
    e.preventDefault();
    location.hash = '#shop';
    renderProducts();
    $('#categories').scrollIntoView();
  });
  $('#sortSelect').addEventListener('change', e => { state.sort = e.target.value; renderProducts(); });
  $('#cartList').addEventListener('click', cartAction);
  $('#checkoutForm').addEventListener('submit', submitCheckout);
  $('#courierOptions').addEventListener('change', renderTotals);
  $('#stars').addEventListener('click', e => {
    const s = e.target.closest('.star');
    if (s) { rating = Number(s.dataset.n); renderStars(); }
  });
  $('#finishBtn').addEventListener('click', finishReview);
  window.addEventListener('hashchange', route);

  scheduleDelivery();
  route();
    loadRemoteProducts();
}
document.addEventListener('DOMContentLoaded', init);
