import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Search, Plus, BookOpen, Settings, Trash2, 
  Menu, X, Bookmark, LayoutGrid, Lock, Unlock, 
  Edit2, Palette, Download, Smartphone, Share,
  Upload, HelpCircle, User, Code, CheckCircle, AlertCircle, Eye, EyeOff
} from 'lucide-react';

import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, onAuthStateChanged } from "firebase/auth";
import { getFirestore, collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAwLp7QVV1Tig8BhYEYekqBZNxAdqLaN0s",
  authDomain: "kamus-99cca.firebaseapp.com",
  projectId: "kamus-99cca",
  storageBucket: "kamus-99cca.firebasestorage.app",
  messagingSenderId: "304932758077",
  appId: "1:304932758077:web:0ae7e2359e2c1f5f6e4054"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const DB_APP_ID = "kamus-99cca"; 
const APP_VERSION = "2.3.0 (Pro Max UI)";

const NeutronBackground = ({ themeId }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    const isDark = themeId === 'dark';

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 1.2;
        this.vy = (Math.random() - 0.5) * 1.2;
        this.radius = Math.random() * 2 + 1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.15)';
        ctx.fill();
      }
    }

    const particleCount = window.innerWidth < 768 ? 30 : 70;
    for (let i = 0; i < particleCount; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            const opacity = 1 - dist / 120;
            ctx.strokeStyle = isDark ? `rgba(255, 255, 255, ${opacity * 0.2})` : `rgba(0, 0, 0, ${opacity * 0.1})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [themeId]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />;
};

const themeConfig = {
  dark: {
    id: 'dark', name: 'Dark Mode', appBg: 'bg-slate-950', blob1: 'bg-indigo-600/30', blob2: 'bg-purple-600/30', blob3: 'bg-blue-600/30', sidebarBg: 'bg-slate-900/80 backdrop-blur-2xl', cardBg: 'bg-slate-800/60 backdrop-blur-xl', textMain: 'text-slate-200', textBold: 'text-white', textMuted: 'text-slate-400', border: 'border-white/10', primaryBg: 'bg-indigo-500/80 backdrop-blur-md', primaryHover: 'hover:bg-indigo-500', primaryText: 'text-indigo-400', activeMenuBg: 'bg-indigo-500/20', activeMenuText: 'text-indigo-300', hoverMenuBg: 'hover:bg-white/5', inputBg: 'bg-slate-950/50', inputBorder: 'border-white/10 focus:border-indigo-500/50', inputRing: 'focus:ring-indigo-500/30', tableHeadBg: 'bg-slate-900/60', rowHover: 'hover:bg-white/5', modalOverlay: 'bg-slate-950/80 backdrop-blur-sm', pillBg: 'bg-indigo-500/20 border border-indigo-500/30', pillText: 'text-indigo-300', dangerText: 'text-rose-400', dangerHover: 'hover:text-rose-300'
  },
  light: {
    id: 'light', name: 'YMC Light', appBg: 'bg-slate-50', blob1: 'bg-red-400/30', blob2: 'bg-orange-300/30', blob3: 'bg-rose-400/30', sidebarBg: 'bg-white/80 backdrop-blur-2xl', cardBg: 'bg-white/70 backdrop-blur-xl', textMain: 'text-slate-700', textBold: 'text-slate-900', textMuted: 'text-slate-500', border: 'border-slate-200/50', primaryBg: 'bg-red-600/90 backdrop-blur-md', primaryHover: 'hover:bg-red-600', primaryText: 'text-red-600', activeMenuBg: 'bg-red-500/10', activeMenuText: 'text-red-700', hoverMenuBg: 'hover:bg-slate-900/5', inputBg: 'bg-white/50', inputBorder: 'border-slate-200 focus:border-red-400', inputRing: 'focus:ring-red-500/20', tableHeadBg: 'bg-slate-50/60', rowHover: 'hover:bg-white/80', modalOverlay: 'bg-slate-900/50 backdrop-blur-sm', pillBg: 'bg-red-500/10 border border-red-500/20', pillText: 'text-red-700', dangerText: 'text-red-500', dangerHover: 'hover:text-red-600'
  },
  sakura: {
    id: 'sakura', name: 'Sakura (Pink)', appBg: 'bg-rose-50', blob1: 'bg-pink-400/30', blob2: 'bg-rose-300/30', blob3: 'bg-fuchsia-300/30', sidebarBg: 'bg-white/80 backdrop-blur-2xl', cardBg: 'bg-white/70 backdrop-blur-xl', textMain: 'text-rose-900', textBold: 'text-rose-950', textMuted: 'text-rose-600', border: 'border-rose-200/50', primaryBg: 'bg-pink-500/90 backdrop-blur-md', primaryHover: 'hover:bg-pink-500', primaryText: 'text-pink-600', activeMenuBg: 'bg-pink-500/10', activeMenuText: 'text-pink-700', hoverMenuBg: 'hover:bg-rose-900/5', inputBg: 'bg-white/50', inputBorder: 'border-rose-200 focus:border-pink-400', inputRing: 'focus:ring-pink-500/20', tableHeadBg: 'bg-rose-50/60', rowHover: 'hover:bg-white/80', modalOverlay: 'bg-rose-950/50 backdrop-blur-sm', pillBg: 'bg-pink-500/10 border border-pink-500/20', pillText: 'text-pink-700', dangerText: 'text-rose-500', dangerHover: 'hover:text-rose-600'
  },
  ocean: {
    id: 'ocean', name: 'Ocean (Blue)', appBg: 'bg-sky-50', blob1: 'bg-cyan-400/30', blob2: 'bg-sky-300/30', blob3: 'bg-blue-300/30', sidebarBg: 'bg-white/80 backdrop-blur-2xl', cardBg: 'bg-white/70 backdrop-blur-xl', textMain: 'text-sky-900', textBold: 'text-sky-950', textMuted: 'text-sky-600', border: 'border-sky-200/50', primaryBg: 'bg-cyan-600/90 backdrop-blur-md', primaryHover: 'hover:bg-cyan-600', primaryText: 'text-cyan-600', activeMenuBg: 'bg-cyan-500/10', activeMenuText: 'text-cyan-700', hoverMenuBg: 'hover:bg-sky-900/5', inputBg: 'bg-white/50', inputBorder: 'border-sky-200 focus:border-cyan-400', inputRing: 'focus:ring-cyan-500/20', tableHeadBg: 'bg-sky-50/60', rowHover: 'hover:bg-white/80', modalOverlay: 'bg-sky-950/50 backdrop-blur-sm', pillBg: 'bg-cyan-500/10 border border-cyan-500/20', pillText: 'text-cyan-700', dangerText: 'text-rose-500', dangerHover: 'hover:text-rose-600'
  },
  matcha: {
    id: 'matcha', name: 'Matcha (Green)', appBg: 'bg-emerald-50', blob1: 'bg-emerald-400/30', blob2: 'bg-green-300/30', blob3: 'bg-teal-300/30', sidebarBg: 'bg-white/80 backdrop-blur-2xl', cardBg: 'bg-white/70 backdrop-blur-xl', textMain: 'text-emerald-900', textBold: 'text-emerald-950', textMuted: 'text-emerald-600', border: 'border-emerald-200/50', primaryBg: 'bg-emerald-600/90 backdrop-blur-md', primaryHover: 'hover:bg-emerald-600', primaryText: 'text-emerald-600', activeMenuBg: 'bg-emerald-500/10', activeMenuText: 'text-emerald-700', hoverMenuBg: 'hover:bg-emerald-900/5', inputBg: 'bg-white/50', inputBorder: 'border-emerald-200 focus:border-emerald-400', inputRing: 'focus:ring-emerald-500/20', tableHeadBg: 'bg-emerald-50/60', rowHover: 'hover:bg-white/80', modalOverlay: 'bg-emerald-950/50 backdrop-blur-sm', pillBg: 'bg-emerald-500/10 border border-emerald-500/20', pillText: 'text-emerald-700', dangerText: 'text-rose-500', dangerHover: 'hover:text-rose-600'
  }
};

const defaultCategories = [
  { id: 'umum', name: 'Umum (General)' }, { id: 'body_assembly', name: 'Body Assembly' },
  { id: 'engine_assembly', name: 'Engine Assembly' }, { id: 'machining', name: 'Machining' },
  { id: 'die_casting', name: 'Die Casting' }, { id: 'welding', name: 'Welding' },
  { id: 'plastic_painting', name: 'Plastic Painting' }, { id: 'injection', name: 'Injection' }
];

const defaultWords = [
  { id: 'def_u1', categoryId: 'umum', kanji: '安全第一', kana: 'あんぜんだいいち', romaji: 'Anzen daiichi', arti: 'Utamakan Keselamatan', isDefault: true },
  { id: 'def_u2', categoryId: 'umum', kanji: '挨拶', kana: 'あいさつ', romaji: 'Aisatsu', arti: 'Salam / Sapaan', isDefault: true },
  { id: 'def_u3', categoryId: 'umum', kanji: '改善', kana: 'かいぜん', romaji: 'Kaizen', arti: 'Perbaikan berkesinambungan', isDefault: true },
  { id: 'def_b1', categoryId: 'body_assembly', kanji: '車体', kana: 'しゃたい', romaji: 'Shatai', arti: 'Bodi Mobil / Chasis', isDefault: true },
  { id: 'def_e1', categoryId: 'engine_assembly', kanji: 'エンジン', kana: 'えんじん', romaji: 'Enjin', arti: 'Mesin', isDefault: true },
  { id: 'def_m1', categoryId: 'machining', kanji: '旋盤', kana: 'せんばん', romaji: 'Senban', arti: 'Mesin Bubut (Lathe)', isDefault: true },
  { id: 'def_d1', categoryId: 'die_casting', kanji: '金型', kana: 'かながた', romaji: 'Kanagata', arti: 'Cetakan / Die / Mold', isDefault: true },
  { id: 'def_w1', categoryId: 'welding', kanji: '溶接', kana: 'ようせつ', romaji: 'Yousetsu', arti: 'Pengelasan (Welding)', isDefault: true },
  { id: 'def_p1', categoryId: 'plastic_painting', kanji: '塗装', kana: 'とそう', romaji: 'Tosou', arti: 'Pengecatan', isDefault: true },
  { id: 'def_i1', categoryId: 'injection', kanji: '樹脂', kana: 'じゅし', romaji: 'Jushi', arti: 'Resin / Plastik', isDefault: true }
];

export default function App() {
  const [categories, setCategories] = useState(defaultCategories);
  const [words, setWords] = useState([]);
  const [user, setUser] = useState(null);
  
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(() => localStorage.getItem('ymc_theme') || 'dark');
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPasswordDb, setAdminPasswordDb] = useState('9');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [isWordModalOpen, setIsWordModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isEasterEggOpen, setIsEasterEggOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  
  // State Baru untuk Pop-Up Hapus Modern
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, type: '', id: null, name: '', docId: null });
  const [massDeleteModalOpen, setMassDeleteModalOpen] = useState(false);
  const [massDeleteInput, setMassDeleteInput] = useState('');
  
  const [wordForm, setWordForm] = useState({ categoryId: 'umum', kanji: '', kana: '', romaji: '', arti: '' });
  const [editingWordId, setEditingWordId] = useState(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [settingsForm, setSettingsForm] = useState({ oldPwd: '', newPwd: '', confirmPwd: '' });
  const [settingsError, setSettingsError] = useState('');
  const [showOldPwd, setShowOldPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);

  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSPrompt, setShowIOSPrompt] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  const fileInputRef = useRef(null);
  const t = themeConfig[currentTheme];

  useEffect(() => {
    setIsStandalone(window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone);
    setIsIOS(/iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase()));
    
    const manifest = {
      name: "Kamus YMC Japan", short_name: "YMC Kamus", description: "Kamus Teknikal YMC Japan",
      start_url: ".", display: "standalone", background_color: "#0f172a", theme_color: "#e11d48",
      icons: [{ src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiI+PHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIGZpbGw9IiNlMTFkNDgiIHJ4PSIxMDAiIC8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNTAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjZmZmZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkb21pbmFudC1iYXNlbGluZT0iY2VudHJhbCI+TzwvdGV4dD48L3N2Zz4=", sizes: "512x512", type: "image/svg+xml" }]
    };
    let link = document.querySelector('link[rel="manifest"]');
    if(!link) { link = document.createElement('link'); link.rel = 'manifest'; document.head.appendChild(link); }
    link.href = URL.createObjectURL(new Blob([JSON.stringify(manifest)], { type: 'application/json' }));

    if ('serviceWorker' in navigator) {
      const swCode = `self.addEventListener('install', ()=>self.skipWaiting());self.addEventListener('activate', ()=>self.clients.claim());self.addEventListener('fetch', ()=>{});`;
      navigator.serviceWorker.register(URL.createObjectURL(new Blob([swCode], { type: 'application/javascript' }))).catch(()=>{});
    }

    const handleBeforeInstall = (e) => { e.preventDefault(); setDeferredPrompt(e); };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    const initAuth = async () => { try { await signInAnonymously(auth); } catch(e) { console.error(e); } };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, setUser);

    return () => { window.removeEventListener('beforeinstallprompt', handleBeforeInstall); unsubscribe(); };
  }, []);

  useEffect(() => {
    if (!user) return;
    const wordsRef = collection(db, 'artifacts', DB_APP_ID, 'public', 'data', 'words');
    const catsRef = collection(db, 'artifacts', DB_APP_ID, 'public', 'data', 'categories');
    const settingsRef = collection(db, 'artifacts', DB_APP_ID, 'public', 'data', 'settings');

    const unsubSettings = onSnapshot(settingsRef, (snap) => {
      snap.forEach(doc => { if (doc.id === 'adminAuth' && doc.data().password) setAdminPasswordDb(doc.data().password); });
    });

    const unsubWords = onSnapshot(wordsRef, (snap) => {
      const dbWords = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      let mergedWords = JSON.parse(JSON.stringify(defaultWords)); 
      dbWords.forEach(dbW => {
        if (dbW._deleted) { mergedWords = mergedWords.filter(w => w.id !== dbW.id); } 
        else {
          const idx = mergedWords.findIndex(w => w.id === dbW.id);
          if (idx !== -1) mergedWords[idx] = { ...mergedWords[idx], ...dbW };
          else mergedWords.push(dbW);
        }
      });
      setWords(mergedWords.sort((a,b) => (b.createdAt||0) - (a.createdAt||0)));
    });

    const unsubCats = onSnapshot(catsRef, (snap) => {
      const dbCats = snap.docs.map(doc => ({ docId: doc.id, ...doc.data() }));
      let mergedCategories = JSON.parse(JSON.stringify(defaultCategories)); 
      
      dbCats.forEach(c => { 
        if (c._deleted) {
          mergedCategories = mergedCategories.filter(exist => exist.id !== c.id);
        } else {
          const idx = mergedCategories.findIndex(exist => exist.id === c.id);
          if (idx !== -1) { mergedCategories[idx] = { ...mergedCategories[idx], ...c }; } 
          else { mergedCategories.push(c); }
        }
      });
      setCategories(mergedCategories);
    });

    return () => { unsubSettings(); unsubWords(); unsubCats(); };
  }, [user]);

  useEffect(() => { localStorage.setItem('ymc_theme', currentTheme); }, [currentTheme]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 3500);
  }, []);

  const submitLogin = (e) => {
    e.preventDefault();
    if(loginPassword === adminPasswordDb) { 
      setIsAdmin(true); setIsLoginModalOpen(false); setLoginPassword(''); showToast('Login berhasil!');
    } else { setLoginError('Password salah!'); }
  };

  const handleAuthClick = () => {
    if(isAdmin) { 
      setDeleteConfirm({ open: true, type: 'logout', id: null, name: '' });
    } else { 
      setIsLoginModalOpen(true); setLoginError(''); setLoginPassword(''); 
    }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    if (settingsForm.oldPwd !== adminPasswordDb) { setSettingsError('Password saat ini salah!'); return; }
    if (settingsForm.newPwd !== settingsForm.confirmPwd) { setSettingsError('Password baru tidak cocok!'); return; }
    if (settingsForm.newPwd.trim() === '') { setSettingsError('Password tidak boleh kosong!'); return; }
    try {
      await setDoc(doc(db, 'artifacts', DB_APP_ID, 'public', 'data', 'settings', 'adminAuth'), { password: settingsForm.newPwd });
      setIsSettingsModalOpen(false);
      setSettingsForm({ oldPwd: '', newPwd: '', confirmPwd: '' });
      showToast('Sandi berhasil diperbarui!');
    } catch (error) { setSettingsError('Gagal menyimpan sandi!'); }
  };

  const saveWord = async (e) => {
    e.preventDefault();
    if(!user) return;
    try {
      if(editingWordId) { 
        await setDoc(doc(db, 'artifacts', DB_APP_ID, 'public', 'data', 'words', editingWordId), { ...wordForm, updatedAt: Date.now() }, { merge: true }); 
        showToast('Kosakata diperbarui!');
      } else { 
        await addDoc(collection(db, 'artifacts', DB_APP_ID, 'public', 'data', 'words'), { ...wordForm, createdAt: Date.now() }); 
        showToast('Kosakata ditambah!');
      }
      setIsWordModalOpen(false);
    } catch(err) { showToast('Gagal menyimpan', 'error'); }
  };

  // EKSEKUSI HAPUS (KATA ATAU KATEGORI ATAU LOGOUT) VIA CUSTOM MODAL
  const executeDelete = async () => {
    if (deleteConfirm.type === 'word') {
      try { 
        if (String(deleteConfirm.id).startsWith('def_')) await setDoc(doc(db, 'artifacts', DB_APP_ID, 'public', 'data', 'words', deleteConfirm.id), { _deleted: true }, { merge: true });
        else await deleteDoc(doc(db, 'artifacts', DB_APP_ID, 'public', 'data', 'words', deleteConfirm.id)); 
        showToast('Kosakata berhasil dihapus.');
      } catch(err) { showToast('Gagal menghapus data', 'error'); }
    } else if (deleteConfirm.type === 'category') {
      try {
        const isDefault = defaultCategories.some(c => c.id === deleteConfirm.id);
        if (isDefault || !deleteConfirm.docId) {
          await setDoc(doc(db, 'artifacts', DB_APP_ID, 'public', 'data', 'categories', deleteConfirm.id), { id: deleteConfirm.id, _deleted: true }, { merge: true });
        } else {
          await deleteDoc(doc(db, 'artifacts', DB_APP_ID, 'public', 'data', 'categories', deleteConfirm.docId));
        }
        showToast('Kategori/Shop berhasil dihapus!');
        if (activeCategory === deleteConfirm.id) setActiveCategory('all');
      } catch(err) { showToast('Gagal menghapus shop', 'error'); }
    } else if (deleteConfirm.type === 'logout') {
      setIsAdmin(false);
      showToast('Berhasil keluar (Logout)');
    }
    setDeleteConfirm({ open: false, type: '', id: null, name: '', docId: null });
  };

  // EKSEKUSI KOSONGKAN DATA MASSAL VIA CUSTOM MODAL
  const executeMassDelete = async (e) => {
    e.preventDefault();
    if (massDeleteInput !== 'HAPUS') {
      showToast('Kata kunci salah. Batal dihapus.', 'error');
      return;
    }
    try {
      showToast('Memproses penghapusan massal...', 'success');
      const deletePromises = filteredWords.map(w => {
        if (String(w.id).startsWith('def_')) return setDoc(doc(db, 'artifacts', DB_APP_ID, 'public', 'data', 'words', w.id), { _deleted: true }, { merge: true });
        else return deleteDoc(doc(db, 'artifacts', DB_APP_ID, 'public', 'data', 'words', w.id));
      });
      await Promise.all(deletePromises);
      showToast('Seluruh data di layar berhasil dikosongkan!');
      setMassDeleteModalOpen(false);
      setMassDeleteInput('');
    } catch(err) { showToast('Terjadi kesalahan.', 'error'); }
  };

  const saveCategory = async (e) => {
    e.preventDefault();
    if(!user || !newCategoryName) return;
    const catId = newCategoryName.toLowerCase().replace(/\s+/g, '_');
    try {
      await addDoc(collection(db, 'artifacts', DB_APP_ID, 'public', 'data', 'categories'), { id: catId, name: newCategoryName });
      setIsCategoryModalOpen(false); setNewCategoryName(''); showToast('Shop berhasil ditambah!');
    } catch(err) { showToast('Gagal menambah shop', 'error'); }
  };

  const handleImportCSV = (e) => {
    const file = e.target.files[0];
    if (!file || !user) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target.result; const rows = text.split('\n'); let successCount = 0;
      for (let i = 1; i < rows.length; i++) {
        const row = rows[i].trim(); if (!row) continue;
        const cols = row.split(',');
        if (cols.length >= 2) {
          const catRaw = cols[0]?.trim() || 'umum'; const arti = cols[1]?.trim() || '';
          const romaji = cols[2]?.trim() || ''; const kana = cols[3]?.trim() || ''; const kanji = cols[4]?.trim() || '';
          if (arti && romaji) {
            try {
              await addDoc(collection(db, 'artifacts', DB_APP_ID, 'public', 'data', 'words'), {
                categoryId: catRaw.toLowerCase().replace(/\s+/g, '_'), arti, romaji, kana, kanji, createdAt: Date.now() + i
              });
              successCount++;
            } catch(err) { console.error("Gagal impor:", row); }
          }
        }
      }
      showToast(`Berhasil mengimpor ${successCount} kata!`);
      e.target.value = null;
    };
    reader.readAsText(file);
  };

  const exportXLS = () => {
    let htmlStr = `<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"><style>table{border-collapse:collapse;width:100%;font-family:sans-serif;}th{background-color:#e11d48;color:white;padding:10px;text-align:left;border:1px solid #ddd;}td{padding:8px;border:1px solid #ddd;}</style></head><body><h2>Data Kamus Overseas Training</h2><table><tr><th>Kategori / Shop</th><th>Bahasa Indonesia</th><th>Cara Baca (Romaji)</th><th>Hiragana / Katakana</th><th>Kanji</th></tr>`;
    filteredWords.forEach(w => {
      const catName = categories.find(c => c.id === w.categoryId)?.name || 'Unknown';
      htmlStr += `<tr><td>${catName}</td><td>${w.arti}</td><td>${w.romaji}</td><td>${w.kana||'-'}</td><td>${w.kanji||'-'}</td></tr>`;
    });
    htmlStr += `</table></body></html>`;
    const link = document.createElement('a'); 
    link.href = 'data:application/vnd.ms-excel;base64,' + btoa(unescape(encodeURIComponent(htmlStr)));
    link.download = `Kamus_Overseas_Training_${new Date().toISOString().split('T')[0]}.xls`;
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
    showToast('Data berhasil diexport!');
  };

  // FILTER ENGINE
  const filteredWords = words.filter(word => {
    const matchCategory = activeCategory === 'all' || activeCategory === 'panduan' || word.categoryId === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch = (word.arti || '').toLowerCase().includes(q) || (word.romaji || '').toLowerCase().includes(q) || (word.kanji || '').includes(q) || (word.kana || '').includes(q);
    return matchCategory && matchSearch;
  });

  return (
    <>
      <style>{`
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(156, 163, 175, 0.3); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(156, 163, 175, 0.5); }
        .safe-pb { padding-bottom: env(safe-area-inset-bottom, 20px); }
      `}</style>

      {/* TOAST NOTIFICATION */}
      <div className={`fixed bottom-4 right-4 text-white px-6 py-4 rounded-xl shadow-2xl z-[200] flex items-center gap-3 transition-all transform duration-300 ${toast.visible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'} ${toast.type === 'error' ? 'bg-rose-600' : 'bg-emerald-600'}`}>
        {toast.type === 'error' ? <AlertCircle size={20} /> : <CheckCircle size={20} />}
        <span className="font-medium text-sm tracking-wide">{toast.message}</span>
      </div>

      <div className={`flex h-[100dvh] w-full ${t.appBg} font-sans ${t.textMain} transition-colors duration-500 relative overflow-hidden`}>
        
        <NeutronBackground themeId={currentTheme} />

        {/* SIDEBAR OVERLAY */}
        {isSidebarOpen && <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[80] md:hidden" onClick={() => setIsSidebarOpen(false)}></div>}

        {/* SIDEBAR */}
        <aside className={`fixed top-0 left-0 md:relative z-[90] h-[100dvh] flex flex-col ${t.sidebarBg} border-r ${t.border} shadow-2xl md:shadow-none transition-all duration-300 ${isSidebarOpen ? 'w-72 translate-x-0' : 'w-72 -translate-x-full md:w-64 md:translate-x-0'}`}>
          <div className={`p-4 md:p-5 border-b ${t.border} flex items-center justify-between`}>
            <div className="flex items-center gap-3">
              <div onClick={() => setIsEasterEggOpen(true)} className={`w-9 h-9 rounded-xl ${t.primaryBg} flex items-center justify-center text-white font-bold text-lg shadow-lg cursor-pointer hover:opacity-80 transition-opacity`} title="About App">O</div>
              <div>
                <h1 className={`font-bold ${t.textBold} leading-tight tracking-wide text-sm md:text-base`}>Overseas Training</h1>
                <p className={`text-[10px] md:text-xs ${t.textMuted}`}>Kamus Teknikal</p>
              </div>
            </div>
            <button className={`md:hidden ${t.textMuted} hover:${t.textMain} transition-colors p-1`} onClick={() => setIsSidebarOpen(false)}><X size={24} /></button>
          </div>

          <div className="p-3 md:p-4 flex-1 overflow-y-auto relative z-10 safe-pb flex flex-col">
            <h2 className={`text-[10px] font-bold ${t.textMuted} uppercase tracking-widest mb-2 md:mb-3 px-3`}>Menu Utama</h2>
            <nav className="space-y-1 mb-6 md:mb-8">
              <button onClick={() => { setActiveCategory('all'); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-3 py-3 md:py-2.5 rounded-xl text-sm font-medium transition-all active:scale-95 ${activeCategory === 'all' ? `${t.activeMenuBg} ${t.activeMenuText} shadow-sm border border-white/5` : `${t.textMuted} ${t.hoverMenuBg}`}`}>
                <LayoutGrid size={18} /> Semua Kosakata
              </button>
              <button onClick={() => { setActiveCategory('panduan'); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-3 py-3 md:py-2.5 rounded-xl text-sm font-medium transition-all active:scale-95 ${activeCategory === 'panduan' ? `${t.activeMenuBg} ${t.activeMenuText} shadow-sm border border-white/5` : `${t.textMuted} ${t.hoverMenuBg}`}`}>
                <HelpCircle size={18} /> Panduan Pakai
              </button>
            </nav>

            <h2 className={`text-[10px] font-bold ${t.textMuted} uppercase tracking-widest mb-2 md:mb-3 px-3 flex justify-between items-center`}>
              Shop / Kategori
              {isAdmin && (
                <button onClick={() => { setIsCategoryModalOpen(true); setNewCategoryName(''); }} className={`hover:${t.primaryText} ${t.textMuted} transition-all active:scale-90 bg-white/5 p-1.5 rounded-md`} title="Tambah Kategori">
                  <Plus size={14} />
                </button>
              )}
            </h2>
            <nav className="space-y-1 flex-1">
              {categories.map(cat => (
                <div key={cat.id} className={`group flex items-center justify-between rounded-xl transition-all ${activeCategory === cat.id ? `${t.activeMenuBg} shadow-sm border border-white/5` : t.hoverMenuBg}`}>
                  <button onClick={() => { setActiveCategory(cat.id); setIsSidebarOpen(false); }} className={`flex-1 flex items-center gap-3 px-3 py-3 md:py-2.5 text-sm font-medium active:scale-95 transition-all ${activeCategory === cat.id ? t.activeMenuText : t.textMuted}`}>
                    <Bookmark size={16} className={activeCategory === cat.id ? t.primaryText : t.textMuted} />
                    <span className="truncate text-left flex-1">{cat.name}</span>
                  </button>
                  {isAdmin && (
                    <button onClick={(e) => { e.stopPropagation(); setDeleteConfirm({ open: true, type: 'category', id: cat.id, name: cat.name, docId: cat.docId }); }} className={`mr-2 p-1.5 rounded-md ${t.textMuted} ${t.dangerHover} hover:bg-rose-500/10 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all`} title="Hapus Kategori">
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </nav>
            
            {/* PWA Install Button */}
            {!isStandalone && (deferredPrompt || isIOS) && (
              <div className="mt-8 px-2">
                <button onClick={() => deferredPrompt ? deferredPrompt.prompt() : setShowIOSPrompt(true)} className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg active:scale-95 transition-all animate-pulse">
                  <Smartphone size={18} /> Install Aplikasi
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 flex flex-col h-[100dvh] overflow-hidden relative z-10 w-full">
          
          <header className={`h-16 md:h-20 ${t.sidebarBg} border-b ${t.border} flex items-center justify-between px-3 md:px-8 z-[60] relative shrink-0 transition-colors duration-300 w-full`}>
            <div className="flex items-center gap-3 md:gap-4">
              <button onClick={() => setIsSidebarOpen(true)} className={`md:hidden ${t.textMuted} hover:${t.textMain} transition-colors bg-white/5 p-2 rounded-xl`}><Menu size={22} /></button>
              <h2 className={`font-bold text-lg md:text-xl ${t.textBold} tracking-wide truncate max-w-[150px] sm:max-w-xs`}>
                {activeCategory === 'all' ? 'Semua Kata' : activeCategory === 'panduan' ? 'Panduan Penggunaan' : (categories.find(c => c.id === activeCategory)?.name || '')}
              </h2>
            </div>
            
            <div className="flex items-center gap-2 md:gap-4">
              
              {/* Desktop Search */}
              <div className={`relative w-32 sm:w-64 hidden sm:block group ${activeCategory === 'panduan' ? 'invisible' : ''}`}>
                <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${t.textMuted} group-focus-within:${t.primaryText} transition-colors`} size={18} />
                <input type="text" placeholder="Cari..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className={`w-full pl-10 pr-10 py-2.5 ${t.inputBg} border ${t.inputBorder} rounded-xl text-sm ${t.textMain} focus:ring-4 ${t.inputRing} transition-all outline-none shadow-sm backdrop-blur-md`} />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className={`absolute right-3 top-1/2 -translate-y-1/2 ${t.textMuted} hover:${t.textMain} transition-colors p-1`} title="Clear">
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Theme Dropdown */}
              <div className="relative hidden md:block">
                <button onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)} className={`p-2.5 px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium transition-all active:scale-95 border ${t.border} ${t.hoverMenuBg} ${t.textMain} bg-white/5 backdrop-blur-md shadow-sm`}><Palette size={18} /> Tema</button>
                {isThemeMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40 cursor-default" onClick={() => setIsThemeMenuOpen(false)}></div>
                    <div className={`absolute right-0 mt-3 w-48 rounded-2xl shadow-2xl border ${t.border} ${t.cardBg} z-[70] overflow-hidden backdrop-blur-2xl animate-in fade-in slide-in-from-top-2`}>
                      {Object.values(themeConfig).map(th => (
                        <button key={th.id} onClick={() => { setCurrentTheme(th.id); setIsThemeMenuOpen(false); }} className={`w-full text-left px-4 py-3 text-sm flex items-center gap-3 transition-colors ${currentTheme === th.id ? `${t.activeMenuBg} ${t.activeMenuText}` : `${t.textMain} ${t.hoverMenuBg}`}`}>
                          <div className={`w-3.5 h-3.5 rounded-full ${th.id === 'dark' ? 'bg-slate-900 border border-white/20' : th.primaryBg}`}></div> {th.name}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {isAdmin && activeCategory !== 'panduan' && (
                <>
                  <input type="file" accept=".csv" className="hidden" ref={fileInputRef} onChange={handleImportCSV} />
                  <button onClick={() => fileInputRef.current.click()} className="hidden lg:flex bg-blue-600/90 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl items-center gap-2 text-sm font-medium transition-all active:scale-95 shadow-lg border border-white/10" title="Import CSV"><Upload size={18} /> Import</button>
                  <button onClick={exportXLS} className="hidden lg:flex bg-emerald-600/90 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl items-center gap-2 text-sm font-medium transition-all active:scale-95 shadow-lg border border-white/10" title="Export XLS"><Download size={18} /> Export</button>
                  <button onClick={() => setMassDeleteModalOpen(true)} className="hidden lg:flex bg-rose-600/90 hover:bg-rose-500 text-white px-4 py-2.5 rounded-xl items-center gap-2 text-sm font-medium transition-all active:scale-95 shadow-lg border border-white/10" title="Kosongkan Area"><Trash2 size={18} /> Kosongkan</button>
                  <button onClick={() => { setWordForm({categoryId: activeCategory === 'all' ? 'umum' : activeCategory, kanji: '', kana: '', romaji: '', arti: ''}); setEditingWordId(null); setIsWordModalOpen(true); }} className={`${t.primaryBg} ${t.primaryHover} text-white p-2.5 md:px-4 md:py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium transition-all active:scale-95 shadow-lg border border-white/10`}><Plus size={18} /> <span className="hidden md:block">Kata Baru</span></button>
                </>
              )}

              {isAdmin && (
                <button onClick={() => { setIsSettingsModalOpen(true); setSettingsError(''); setSettingsForm({oldPwd:'', newPwd:'', confirmPwd:''}) }} className="hidden lg:flex bg-slate-700/90 hover:bg-slate-600 text-white px-4 py-2.5 rounded-xl items-center gap-2 text-sm font-medium transition-all active:scale-95 shadow-lg border border-white/10" title="Sandi"><Settings size={18} /> Sandi</button>
              )}

              <button onClick={handleAuthClick} className={`p-2.5 md:px-4 md:py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium transition-all active:scale-95 shadow-sm border ${isAdmin ? `bg-slate-800/80 hover:bg-slate-900 text-white border-white/10 backdrop-blur-md` : `bg-white/5 ${t.border} ${t.hoverMenuBg} ${t.textMain} backdrop-blur-md`}`}>
                {isAdmin ? <Unlock size={18} /> : <Lock size={18} />} <span className="hidden md:block">{isAdmin ? 'Admin' : 'Login'}</span>
              </button>
            </div>
          </header>

          <div className={`p-3 md:hidden ${t.sidebarBg} border-b ${t.border} shrink-0 flex gap-2 w-full z-[40] relative ${activeCategory === 'panduan' ? 'hidden' : ''}`}>
             
             {/* Mobile Search */}
             <div className="relative w-full group flex-1">
                <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${t.textMuted} transition-colors`} size={18} />
                <input type="text" placeholder="Cari..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className={`w-full pl-10 pr-10 py-3 ${t.inputBg} border ${t.inputBorder} rounded-xl text-[15px] ${t.textMain} focus:ring-2 ${t.inputRing} outline-none backdrop-blur-md`} />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className={`absolute right-3 top-1/2 -translate-y-1/2 ${t.textMuted} hover:${t.textMain} transition-colors p-1`} title="Clear">
                    <X size={18} />
                  </button>
                )}
             </div>
             
             <button onClick={() => { const keys = Object.keys(themeConfig); setCurrentTheme(keys[(keys.indexOf(currentTheme) + 1) % keys.length]); }} className={`p-3 rounded-xl flex items-center justify-center transition-all active:scale-95 border ${t.border} ${t.hoverMenuBg} ${t.textMain} bg-white/5 backdrop-blur-md shadow-sm w-12`}><Palette size={20} /></button>
          </div>

          {/* Content Body */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 md:p-6 pb-24 md:pb-6 safe-pb w-full">
            {activeCategory === 'panduan' ? (
              <div className="w-full space-y-6 relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
                  
                  {/* Panduan User Card */}
                  <div className={`${t.cardBg} rounded-3xl shadow-xl border ${t.border} p-6 md:p-8 backdrop-blur-xl w-full h-full`}>
                    <div className="flex items-center gap-3 mb-6"><div className={`p-3 rounded-2xl ${t.primaryBg} text-white`}><User size={24} /></div><h3 className={`text-2xl font-bold ${t.textBold}`}>Panduan Peserta (User)</h3></div>
                    <div className="space-y-4">
                      <div className={`p-4 rounded-2xl bg-white/5 border ${t.border}`}><h4 className={`font-bold ${t.textMain} flex items-center gap-2 mb-2`}><Search size={16} className={t.textMuted}/> Cara Pencarian</h4><p className={`text-sm ${t.textMuted} leading-relaxed`}>Gunakan kotak pencarian di bagian atas untuk mencari kosakata berdasarkan Bahasa Indonesia, Romaji, Kana, maupun Kanji.</p></div>
                      <div className={`p-4 rounded-2xl bg-white/5 border ${t.border}`}><h4 className={`font-bold ${t.textMain} flex items-center gap-2 mb-2`}><Bookmark size={16} className={t.textMuted}/> Filter per Kategori / Shop</h4><p className={`text-sm ${t.textMuted} leading-relaxed`}>Gunakan menu sebelah kiri untuk memfilter kata-kata berdasarkan departemen atau shop tertentu.</p></div>
                    </div>
                  </div>

                  {/* Panduan Admin Card */}
                  <div className={`${t.cardBg} rounded-3xl shadow-xl border ${t.border} p-6 md:p-8 backdrop-blur-xl w-full h-full`}>
                    <div className="flex items-center gap-3 mb-6"><div className="p-3 rounded-2xl bg-slate-800 text-white border border-white/10"><Lock size={24} /></div><h3 className={`text-2xl font-bold ${t.textBold}`}>Panduan Instruktur (Admin)</h3></div>
                    <div className="space-y-4">
                      <div className={`p-4 rounded-2xl bg-white/5 border ${t.border}`}><h4 className={`font-bold ${t.textMain} flex items-center gap-2 mb-2`}><Edit2 size={16} className={t.textMuted}/> Kelola Data</h4><p className={`text-sm ${t.textMuted} leading-relaxed`}>Setelah login, akan muncul tombol Edit dan Hapus di tabel. Anda bisa menambah/menghapus Kategori menggunakan menu (+).</p></div>
                      <div className={`p-4 rounded-2xl bg-white/5 border ${t.border}`}><h4 className={`font-bold ${t.textMain} flex items-center gap-2 mb-2`}><Upload size={16} className={t.textMuted}/> Fitur Import CSV (PC)</h4><p className={`text-sm ${t.textMuted} leading-relaxed`}>Format Kolom Excel/CSV (Pisahkan dengan koma):<br/><code className="bg-black/20 p-2 rounded block mt-2 font-mono text-xs text-blue-300">Kategori_Shop, Arti_Indonesia, Romaji, Kana, Kanji</code></p></div>
                    </div>
                  </div>

                </div>
              </div>
            ) : (
              <div className={`${t.cardBg} rounded-2xl md:rounded-3xl shadow-xl border ${t.border} overflow-hidden transition-colors w-full relative z-10`}>
                <div className="overflow-x-auto w-full">
                  <table className="w-full text-left border-collapse md:min-w-[600px]">
                    <thead className="hidden md:table-header-group">
                      <tr className={`${t.tableHeadBg} border-b ${t.border} ${t.textMuted} text-xs uppercase tracking-wider`}>
                        <th className="py-4 md:py-5 px-4 md:px-6 font-semibold whitespace-nowrap">Arti / Indonesia</th>
                        <th className="py-4 md:py-5 px-4 md:px-6 font-semibold whitespace-nowrap">Romaji</th>
                        <th className="py-4 md:py-5 px-4 md:px-6 font-semibold whitespace-nowrap">Kana</th>
                        <th className="py-4 md:py-5 px-4 md:px-6 font-semibold whitespace-nowrap">Kanji</th>
                        <th className="py-4 md:py-5 px-4 md:px-6 font-semibold text-right whitespace-nowrap">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${t.border}`}>
                      {!user ? (
                        <tr><td colSpan="5" className={`py-16 text-center ${t.textMuted}`}><p className="animate-pulse">Menghubungkan Database...</p></td></tr>
                      ) : filteredWords.length === 0 ? (
                        <tr><td colSpan="5" className={`py-16 text-center ${t.textMuted}`}><div className="bg-white/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5"><BookOpen size={28} className="opacity-50" /></div><p className={`text-base md:text-lg font-semibold ${t.textMain}`}>Tidak ada kata ditemukan</p></td></tr>
                      ) : (
                        filteredWords.map((word) => {
                          const catName = categories.find(c => c.id === word.categoryId)?.name || 'Unknown';
                          return (
                            <React.Fragment key={word.id}>
                              {/* Desktop Row */}
                              <tr className={`hidden md:table-row ${t.rowHover} transition-all duration-200 group md:hover:-translate-y-0.5`}>
                                <td className={`py-4 px-4 md:px-6 font-medium ${t.textBold} whitespace-normal min-w-[150px]`}>{word.arti}</td>
                                <td className={`py-4 px-4 md:px-6 ${t.textMain}`}>{word.romaji}</td>
                                <td className={`py-4 px-4 md:px-6 font-japanese text-lg ${t.textMain}`}>{word.kana || '-'}</td>
                                <td className={`py-4 px-4 md:px-6 font-japanese text-xl font-bold ${t.textBold}`}>{word.kanji || '-'}</td>
                                <td className="py-4 px-4 md:px-6 text-right whitespace-nowrap">
                                  {isAdmin ? (
                                    word.isDefault ? (
                                      <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded-md bg-white/5 border ${t.border} ${t.textMuted}`}>Bawaan</span>
                                    ) : (
                                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={(e) => handleEditWordClick(e, word)} className={`relative z-20 cursor-pointer ${t.textMuted} hover:text-blue-400 p-2 md:p-1.5 rounded-lg hover:bg-white/10 active:scale-90 transition-transform`}><Edit2 size={18} /></button>
                                        <button onClick={(e) => { e.stopPropagation(); setDeleteConfirm({ open: true, type: 'word', id: word.id, name: word.kanji || word.romaji || word.arti }); }} className={`relative z-20 cursor-pointer ${t.textMuted} ${t.dangerHover} p-2 md:p-1.5 rounded-lg hover:bg-rose-500/10 active:scale-90 transition-transform`}><Trash2 size={18} /></button>
                                      </div>
                                    )
                                  ) : (<Lock size={14} className={`inline ${t.textMuted} opacity-30`} />)}
                                </td>
                              </tr>
                              {/* Mobile Card */}
                              <tr className={`md:hidden flex flex-col p-4 gap-1 ${t.rowHover} transition-colors`}>
                                <td className="p-0 border-none flex justify-between items-start w-full">
                                  <div className="flex flex-col">
                                    <span className={`font-japanese text-2xl font-bold ${t.textBold}`}>{word.kanji && word.kanji !== '-' ? word.kanji : (word.kana || '-')}</span>
                                    {word.kanji && word.kana && word.kanji !== '-' && <span className={`font-japanese text-sm ${t.textMuted} mt-0.5`}>{word.kana}</span>}
                                  </div>
                                  <div>
                                    {isAdmin ? (
                                      word.isDefault ? (
                                        <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded-md bg-white/5 border ${t.border} ${t.textMuted}`}>Bawaan</span>
                                      ) : (
                                        <div className="flex items-center gap-1">
                                          <button onClick={(e) => handleEditWordClick(e, word)} className={`relative z-20 cursor-pointer ${t.textMuted} hover:text-blue-400 p-2 rounded-lg hover:bg-white/10 active:scale-90`}><Edit2 size={18} /></button>
                                          <button onClick={(e) => { e.stopPropagation(); setDeleteConfirm({ open: true, type: 'word', id: word.id, name: word.kanji || word.romaji || word.arti }); }} className={`relative z-20 cursor-pointer ${t.textMuted} ${t.dangerHover} p-2 rounded-lg hover:bg-rose-500/10 active:scale-90`}><Trash2 size={18} /></button>
                                        </div>
                                      )
                                    ) : (<Lock size={14} className={`inline ${t.textMuted} opacity-30`} />)}
                                  </div>
                                </td>
                                <td className="p-0 border-none w-full flex flex-col mt-2">
                                  <span className={`text-sm ${t.textMain} italic`}>{word.romaji}</span>
                                  <span className={`font-medium text-lg ${t.textBold} mt-0.5`}>{word.arti}</span>
                                </td>
                                <td className="p-0 border-none w-full mt-3">
                                  <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-semibold tracking-wide ${t.pillBg} ${t.pillText}`}>{catName}</span>
                                </td>
                              </tr>
                            </React.Fragment>
                          )
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* MODALS DENGAN Z-INDEX MAKSIMAL (100) */}

        {/* Delete Confirmation Custom Modal */}
        {deleteConfirm.open && (
          <div className={`fixed inset-0 ${t.modalOverlay} z-[100] flex items-center justify-center p-4 transition-opacity`}>
            <div className={`${t.cardBg} rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden border border-rose-500/30 backdrop-blur-2xl`}>
              <div className="p-6 md:p-8 text-center">
                <div className="w-16 h-16 bg-rose-500/20 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trash2 size={32} />
                </div>
                <h3 className={`font-bold text-xl ${t.textBold} mb-2`}>Konfirmasi {deleteConfirm.type === 'logout' ? 'Keluar' : 'Hapus'}</h3>
                <p className={`text-sm ${t.textMuted} mb-6 leading-relaxed`}>
                  {deleteConfirm.type === 'logout' 
                    ? "Apakah Anda yakin ingin keluar dari Mode Admin?" 
                    : <>Apakah Anda yakin ingin menghapus {deleteConfirm.type === 'category' ? 'kategori/shop' : 'kosakata'} <b className={t.textMain}>"{deleteConfirm.name}"</b> secara permanen?</>}
                </p>
                <div className="flex gap-3">
                  <button onClick={() => setDeleteConfirm({ open: false, type: '', id: null, name: '', docId: null })} className={`flex-1 py-3.5 rounded-xl font-medium ${t.textMain} bg-white/5 hover:bg-white/10 transition-colors`}>Batal</button>
                  <button onClick={executeDelete} className={`flex-1 py-3.5 rounded-xl font-bold text-white transition-colors shadow-lg ${deleteConfirm.type === 'logout' ? 'bg-slate-700 hover:bg-slate-600 shadow-slate-700/30' : 'bg-rose-600 hover:bg-rose-500 shadow-rose-600/30'}`}>
                    {deleteConfirm.type === 'logout' ? 'Keluar' : 'Ya, Hapus'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mass Delete / Kosongkan Data Modal */}
        {massDeleteModalOpen && (
          <div className={`fixed inset-0 ${t.modalOverlay} z-[100] flex items-center justify-center p-4 transition-opacity`}>
            <div className={`${t.cardBg} rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-rose-500/30 backdrop-blur-2xl`}>
              <form onSubmit={executeMassDelete} className="p-6 md:p-8 text-center">
                <div className="w-16 h-16 bg-rose-500/20 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <AlertCircle size={32} />
                </div>
                <h3 className={`font-bold text-xl ${t.textBold} mb-2`}>Kosongkan Data</h3>
                <p className={`text-sm ${t.textMuted} mb-6 leading-relaxed`}>
                  PERINGATAN: Menghapus <b className="text-rose-500">{filteredWords.length} kata</b> yang tampil di layar saat ini. Tindakan ini <b>TIDAK BISA</b> dibatalkan!
                </p>
                <div className="mb-6 text-left">
                  <label className={`block text-xs font-bold uppercase tracking-wider ${t.textMuted} mb-2 text-center`}>Ketik "HAPUS" di bawah ini</label>
                  <input 
                    type="text" 
                    placeholder="HAPUS" 
                    value={massDeleteInput} 
                    onChange={(e) => setMassDeleteInput(e.target.value)} 
                    required 
                    className={`w-full text-center tracking-widest px-4 py-3.5 ${t.inputBg} border border-rose-500/50 focus:border-rose-500 rounded-xl ${t.textMain} outline-none text-base transition-colors`} 
                  />
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => { setMassDeleteModalOpen(false); setMassDeleteInput(''); }} className={`flex-1 py-3.5 rounded-xl font-medium ${t.textMain} bg-white/5 hover:bg-white/10 transition-colors`}>Batal</button>
                  <button type="submit" disabled={massDeleteInput !== 'HAPUS'} className={`flex-1 py-3.5 rounded-xl font-bold text-white transition-all shadow-lg ${massDeleteInput === 'HAPUS' ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-600/30' : 'bg-rose-600/30 cursor-not-allowed opacity-50'}`}>Kosongkan Data</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {isWordModalOpen && (
          <div className={`fixed inset-0 ${t.modalOverlay} z-[100] flex items-center justify-center p-3 md:p-4 transition-opacity`}>
            <div className={`${t.cardBg} rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border ${t.border} backdrop-blur-2xl`}>
              <div className={`px-5 md:px-8 py-4 md:py-5 border-b ${t.border} flex justify-between items-center bg-white/5`}>
                <h3 className={`font-bold text-lg ${t.textBold}`}>{editingWordId ? 'Edit Kosakata' : 'Tambah Kata'}</h3>
                <button onClick={() => setIsWordModalOpen(false)} className={`${t.textMuted} bg-white/5 p-2 rounded-full hover:bg-white/10`}><X size={18} /></button>
              </div>
              <form onSubmit={saveWord} className="p-5 md:p-8 space-y-4 md:space-y-5 h-full max-h-[75vh] overflow-y-auto">
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider ${t.textMuted} mb-2`}>Kategori</label>
                  <select value={wordForm.categoryId} onChange={(e) => setWordForm({...wordForm, categoryId: e.target.value})} className={`w-full px-4 py-3.5 ${t.inputBg} border ${t.inputBorder} rounded-xl ${t.textMain} outline-none text-base`}>
                    {categories.map(c => <option key={c.id} value={c.id} className="bg-slate-800 text-white">{c.name}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className={`block text-xs font-bold uppercase tracking-wider ${t.textMuted} mb-2`}>Kanji</label><input type="text" value={wordForm.kanji} onChange={(e) => setWordForm({...wordForm, kanji: e.target.value})} className={`w-full px-4 py-3.5 ${t.inputBg} border ${t.inputBorder} rounded-xl ${t.textMain} outline-none font-japanese text-lg`} /></div>
                  <div><label className={`block text-xs font-bold uppercase tracking-wider ${t.textMuted} mb-2`}>Kana</label><input type="text" value={wordForm.kana} onChange={(e) => setWordForm({...wordForm, kana: e.target.value})} className={`w-full px-4 py-3.5 ${t.inputBg} border ${t.inputBorder} rounded-xl ${t.textMain} outline-none font-japanese text-lg`} /></div>
                </div>
                <div><label className={`block text-xs font-bold uppercase tracking-wider ${t.textMuted} mb-2`}>Romaji *</label><input type="text" value={wordForm.romaji} onChange={(e) => setWordForm({...wordForm, romaji: e.target.value})} required className={`w-full px-4 py-3.5 ${t.inputBg} border ${t.inputBorder} rounded-xl ${t.textMain} outline-none text-base`} /></div>
                <div><label className={`block text-xs font-bold uppercase tracking-wider ${t.textMuted} mb-2`}>B. Indonesia *</label><input type="text" value={wordForm.arti} onChange={(e) => setWordForm({...wordForm, arti: e.target.value})} required className={`w-full px-4 py-3.5 ${t.inputBg} border ${t.inputBorder} rounded-xl ${t.textMain} outline-none text-base`} /></div>
                <div className="pt-4 flex justify-end gap-3"><button type="submit" className={`w-full md:w-auto px-6 py-3.5 text-sm font-bold text-white ${t.primaryBg} rounded-xl hover:opacity-90 active:scale-95 transition-all`}>Simpan</button></div>
              </form>
            </div>
          </div>
        )}

        {isCategoryModalOpen && (
          <div className={`fixed inset-0 ${t.modalOverlay} z-[100] flex items-center justify-center p-4 transition-opacity`}>
            <div className={`${t.cardBg} rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden border ${t.border} backdrop-blur-2xl`}>
              <div className={`px-6 py-5 border-b ${t.border} flex justify-between items-center bg-white/5`}>
                <h3 className={`font-bold text-lg ${t.textBold}`}>Tambah Shop</h3>
                <button onClick={() => setIsCategoryModalOpen(false)} className={`${t.textMuted} bg-white/5 p-2 rounded-full hover:bg-white/10`}><X size={18} /></button>
              </div>
              <form onSubmit={saveCategory} className="p-6 space-y-6">
                <div><label className={`block text-xs font-bold uppercase ${t.textMuted} mb-3`}>Nama Shop Baru *</label><input type="text" value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} required className={`w-full px-4 py-3.5 ${t.inputBg} border ${t.inputBorder} rounded-xl ${t.textMain} outline-none text-base`} /></div>
                <button type="submit" className={`w-full py-3.5 text-sm font-bold text-white ${t.primaryBg} rounded-xl hover:opacity-90 active:scale-95`}>Simpan Shop</button>
              </form>
            </div>
          </div>
        )}

        {isLoginModalOpen && (
          <div className={`fixed inset-0 ${t.modalOverlay} z-[100] flex items-center justify-center p-4 transition-opacity`}>
            <div className={`${t.cardBg} rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden border ${t.border} backdrop-blur-2xl`}>
              <div className={`px-6 py-5 border-b ${t.border} flex justify-between items-center bg-white/5`}>
                <h3 className={`font-bold text-lg ${t.textBold}`}>Login Admin</h3>
                <button onClick={() => setIsLoginModalOpen(false)} className={`${t.textMuted} bg-white/5 p-2 rounded-full hover:bg-white/10`}><X size={18} /></button>
              </div>
              <form onSubmit={submitLogin} className="p-6 space-y-6">
                {loginError && <div className="p-3 bg-rose-500/20 text-rose-300 text-sm text-center rounded-xl">{loginError}</div>}
                <div className="relative">
                  <input type={showPassword ? 'text' : 'password'} placeholder="Sandi..." value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required className={`w-full text-center tracking-[0.5em] text-xl pl-12 pr-12 py-4 ${t.inputBg} border ${t.inputBorder} rounded-xl ${t.textMain} outline-none`} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className={`absolute right-4 top-1/2 -translate-y-1/2 ${t.textMuted} hover:${t.textMain} cursor-pointer`}>{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
                </div>
                <button type="submit" className={`w-full py-3.5 text-sm font-bold text-white ${t.primaryBg} rounded-xl flex justify-center items-center gap-2 hover:opacity-90 active:scale-95`}><Lock size={16} /> Masuk</button>
              </form>
            </div>
          </div>
        )}

        {isSettingsModalOpen && (
          <div className={`fixed inset-0 ${t.modalOverlay} z-[100] flex items-center justify-center p-4 transition-opacity`}>
            <div className={`${t.cardBg} rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden border ${t.border} backdrop-blur-2xl`}>
              <div className={`px-6 py-5 border-b ${t.border} flex justify-between items-center bg-white/5`}><h3 className={`font-bold text-lg ${t.textBold}`}>Ganti Password</h3><button onClick={() => setIsSettingsModalOpen(false)} className={`${t.textMuted} bg-white/5 p-2 rounded-full hover:bg-white/10`}><X size={18} /></button></div>
              <form onSubmit={savePassword} className="p-6 space-y-4">
                {settingsError && <div className="p-3 bg-rose-500/20 text-rose-300 text-sm text-center rounded-xl">{settingsError}</div>}
                <div><label className={`block text-xs font-bold uppercase tracking-wider ${t.textMuted} mb-2`}>Password Saat Ini</label><div className="relative"><input type={showOldPwd ? 'text' : 'password'} value={settingsForm.oldPwd} onChange={(e) => setSettingsForm({...settingsForm, oldPwd: e.target.value})} required className={`w-full tracking-widest px-4 py-3.5 ${t.inputBg} border ${t.inputBorder} rounded-xl ${t.textMain} outline-none text-base pr-12`} /><button type="button" onClick={() => setShowOldPwd(!showOldPwd)} className={`absolute right-4 top-1/2 -translate-y-1/2 ${t.textMuted} hover:${t.textMain}`}>{showOldPwd ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></div>
                <div><label className={`block text-xs font-bold uppercase tracking-wider ${t.textMuted} mb-2`}>Password Baru</label><div className="relative"><input type={showNewPwd ? 'text' : 'password'} value={settingsForm.newPwd} onChange={(e) => setSettingsForm({...settingsForm, newPwd: e.target.value})} required className={`w-full tracking-widest px-4 py-3.5 ${t.inputBg} border ${t.inputBorder} rounded-xl ${t.textMain} outline-none text-base pr-12`} /><button type="button" onClick={() => setShowNewPwd(!showNewPwd)} className={`absolute right-4 top-1/2 -translate-y-1/2 ${t.textMuted} hover:${t.textMain}`}>{showNewPwd ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></div>
                <div><label className={`block text-xs font-bold uppercase tracking-wider ${t.textMuted} mb-2`}>Ulangi Password Baru</label><div className="relative"><input type={showConfirmPwd ? 'text' : 'password'} value={settingsForm.confirmPwd} onChange={(e) => setSettingsForm({...settingsForm, confirmPwd: e.target.value})} required className={`w-full tracking-widest px-4 py-3.5 ${t.inputBg} border ${t.inputBorder} rounded-xl ${t.textMain} outline-none text-base pr-12`} /><button type="button" onClick={() => setShowConfirmPwd(!showConfirmPwd)} className={`absolute right-4 top-1/2 -translate-y-1/2 ${t.textMuted} hover:${t.textMain}`}>{showConfirmPwd ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></div>
                <div className="pt-4"><button type="submit" className={`w-full py-3.5 text-sm font-bold text-white ${t.primaryBg} rounded-xl hover:opacity-90 active:scale-95`}>Simpan Password</button></div>
              </form>
            </div>
          </div>
        )}

        {isEasterEggOpen && (
          <div className={`fixed inset-0 ${t.modalOverlay} z-[100] flex items-center justify-center p-4 transition-colors`}>
            <div className={`${t.cardBg} rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden border ${t.border} backdrop-blur-2xl text-center relative`}>
              <button onClick={() => setIsEasterEggOpen(false)} className={`absolute top-4 right-4 ${t.textMuted} bg-white/5 hover:bg-white/10 p-2 rounded-full`}><X size={16} /></button>
              <div className="p-8 flex flex-col items-center">
                <div className={`w-20 h-20 rounded-full ${t.primaryBg} flex items-center justify-center text-white shadow-xl mb-6 border-4 border-white/10`}><Code size={36} /></div>
                <h3 className={`font-bold text-2xl ${t.textBold} mb-1`}>Author</h3>
                <p className={`text-lg font-medium ${t.primaryText} mb-6`}>Sutoro</p>
                <div className="w-12 h-1 bg-white/10 rounded-full mb-6"></div>
                <p className={`italic text-sm ${t.textMain} leading-relaxed mb-6 font-serif px-2`}>"Ono panjongko kang biso kajongko tanpo jumangkah"</p>
                <div className={`text-xs font-bold tracking-widest uppercase ${t.textMuted} bg-white/5 px-4 py-2 rounded-full border ${t.border}`}>Version {APP_VERSION}</div>
              </div>
            </div>
          </div>
        )}

        {showIOSPrompt && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-4">
            <div className="bg-slate-900 rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden border border-white/10 p-6 text-center">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4"><Share className="text-white" size={24} /></div>
              <h3 className="font-bold text-xl text-white mb-2">Install di iPhone/iPad</h3>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed">Tap ikon <b>Share</b> di Safari Anda, lalu pilih <b>"Add to Home Screen"</b>.</p>
              <button onClick={() => setShowIOSPrompt(false)} className="w-full py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium">Mengerti</button>
            </div>
          </div>
        )}

      </div>
    </>
  );
}