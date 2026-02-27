
import React from 'react';
import { Navbar } from './Navbar';
import { Link } from 'react-router-dom';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [logo, setLogo] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch('http://localhost:5000/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data && data.logo) {
          setLogo(data.logo.startsWith('http') ? data.logo : `http://localhost:5000${data.logo}`);
        }
      })
      .catch(err => console.error('Error fetching settings:', err));
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        {children}
      </div>
      <footer className="relative bg-[#0f172a] text-slate-300 pt-16 pb-6 overflow-hidden mt-auto">
        {/* Top Border Gradient */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950 -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            {/* Hakkımızda Section */}
            <div>
              <div className="mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-blue-500">
                {logo ? (
                  <img src={logo} alt="Koca Hukuk Logo" className="h-10 w-auto object-contain mb-2" />
                ) : (
                  <>
                    <span className="text-2xl font-display font-bold text-white tracking-tighter">KOCA <span className="text-primary">HUKUK</span></span>
                    <p className="text-[10px] tracking-[0.2em] uppercase mt-1 opacity-50">Bürosu & Danışmanlık</p>
                  </>
                )}
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Karaman'ın önde gelen butik hukuk ofislerinden biri olarak, hukukun üstünlüğünü temel alarak müvekkillerimize şeffaf ve etkili çözüm yollarını sunuyoruz.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 border border-blue-500/20 hover:bg-blue-500 hover:text-white transition-all hover:-translate-y-1 shadow-lg hover:shadow-blue-500/30">
                  <i className="material-icons text-sm">facebook</i>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 border border-blue-500/20 hover:bg-blue-500 hover:text-white transition-all hover:-translate-y-1 shadow-lg hover:shadow-blue-500/30">
                  <i className="material-icons text-sm">camera_alt</i>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 border border-blue-500/20 hover:bg-blue-500 hover:text-white transition-all hover:-translate-y-1 shadow-lg hover:shadow-blue-500/30">
                  <i className="material-icons text-sm">alternate_email</i>
                </a>
              </div>
            </div>

            {/* Hızlı Linkler */}
            <div>
              <h3 className="text-white text-lg font-bold mb-5 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-blue-500">Hızlı Linkler</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/" className="text-slate-400 hover:text-blue-500 transition-all hover:translate-x-1 inline-block flex items-center gap-2">
                    <i className="material-icons text-xs">chevron_right</i> Ana Sayfa
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="text-slate-400 hover:text-blue-500 transition-all hover:translate-x-1 inline-block flex items-center gap-2">
                    <i className="material-icons text-xs">chevron_right</i> Galeri
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="text-slate-400 hover:text-blue-500 transition-all hover:translate-x-1 inline-block flex items-center gap-2">
                    <i className="material-icons text-xs">chevron_right</i> Blog
                  </Link>
                </li>
                <li>
                  <a href="#contact" className="text-slate-400 hover:text-blue-500 transition-all hover:translate-x-1 inline-block flex items-center gap-2">
                    <i className="material-icons text-xs">chevron_right</i> İletişim
                  </a>
                </li>
              </ul>
            </div>

            {/* Hizmetler */}
            <div>
              <h3 className="text-white text-lg font-bold mb-5 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-blue-500">Hizmetlerimiz</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/hizmetlerimiz/sirketler-ve-ticaret-hukuku" className="text-slate-400 hover:text-blue-500 transition-all hover:translate-x-1 inline-block flex items-center gap-2 text-sm">
                    <i className="material-icons text-xs">gavel</i> Şirketler ve Ticaret
                  </Link>
                </li>
                <li>
                  <Link to="/hizmetlerimiz/icra-ve-iflas-hukuku-alacak-tahsili" className="text-slate-400 hover:text-blue-500 transition-all hover:translate-x-1 inline-block flex items-center gap-2 text-sm">
                    <i className="material-icons text-xs">gavel</i> İcra ve İflas
                  </Link>
                </li>
                <li>
                  <Link to="/hizmetlerimiz/bilisim-ve-teknoloji-hukuku" className="text-slate-400 hover:text-blue-500 transition-all hover:translate-x-1 inline-block flex items-center gap-2 text-sm">
                    <i className="material-icons text-xs">gavel</i> Bilişim Hukuku
                  </Link>
                </li>
                <li>
                  <Link to="/hizmetlerimiz/tuketici-hukuku" className="text-slate-400 hover:text-blue-500 transition-all hover:translate-x-1 inline-block flex items-center gap-2 text-sm">
                    <i className="material-icons text-xs">gavel</i> Tüketici Hukuku
                  </Link>
                </li>
              </ul>
            </div>

            {/* İletişim */}
            <div>
              <h3 className="text-white text-lg font-bold mb-5 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-10 after:h-0.5 after:bg-blue-500">İletişim</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                    <i className="material-icons text-sm">location_on</i>
                  </div>
                  <span className="text-sm text-slate-400">Tahsin Ünal, Atatürk Blv. No:53/1, 70100 Karaman Merkez/Karaman</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                    <i className="material-icons text-sm">phone</i>
                  </div>
                  <a href="tel:05324659630" className="text-sm text-slate-400 hover:text-white transition-colors">0 532 465 96 30</a>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                    <i className="material-icons text-sm">email</i>
                  </div>
                  <a href="mailto:info@karamankocahukuk.com" className="text-sm text-slate-400 hover:text-white transition-colors">info@karamankocahukuk.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-500 text-sm">© Copyright 2024 - Tüm Hakları Koca Hukuk Bürosu'na Aittir.</p>
          </div>
        </div>
      </footer>
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 z-50 shadow-[0_-5px_15px_rgba(0,0,0,0.1)]">
        <a href="tel:05324659630" className="flex items-center justify-center gap-2 p-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-white font-bold text-sm uppercase tracking-wider hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
          <i className="material-icons text-primary">phone</i>
          Hemen Ara
        </a>
        <a href="https://wa.me/905324659630" target="_blank" className="flex items-center justify-center gap-2 p-4 bg-[#25D366] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#20bd5a] transition-colors">
          <i className="material-icons">chat</i>
          WhatsApp
        </a>
      </div>
    </div>
  );
};
