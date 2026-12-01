import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getFirestore, collection, getDocs, doc, setDoc, addDoc, serverTimestamp }
  from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyD0cZ8lON4lRWh2wweBkL48PpjkOnC15Gs',
  authDomain: 'preloved-lux-store.firebaseapp.com',
  projectId: 'preloved-lux-store',
  storageBucket: 'preloved-lux-store.firebasestorage.app',
  messagingSenderId: '735241497225',
  appId: '1:735241497225:web:70d39c1fe273c692317458'
};

if (firebaseConfig.apiKey.startsWith('ISI_')) {
  console.info('Firebase belum diisi, memakai data lokal.');
} else {
  const db = getFirestore(initializeApp(firebaseConfig));
  window.DB = {
    async loadProducts() {
      const snap = await getDocs(collection(db, 'products'));
      return snap.docs
        .map(d => ({ ...d.data(), id: Number(d.data().id ?? d.id) }))
        .sort((a, b) => a.id - b.id);
    },
    saveOrder(order) {
      return addDoc(collection(db, 'orders'), { ...order, createdAt: serverTimestamp() });
    },
    saveReview(review) {
      return addDoc(collection(db, 'reviews'), { ...review, createdAt: serverTimestamp() });
    },
    async seed(list) {
      for (const p of list) await setDoc(doc(db, 'products', String(p.id)), p);
      console.log(list.length + ' produk dikirim ke Firestore.');
    }
  };
}