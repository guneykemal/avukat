
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [logo, setLogo] = useState<string | null>(null);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  useEffect(() => {
    fetch('http://localhost:5000/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data && data.logo) {
          setLogo(data.logo.startsWith('http') ? data.logo : `http://localhost:5000${data.logo}`);
        }
      })
      .catch(err => console.error('Error fetching settings:', err));
  }, []);

  if (isAdmin) return null; // Admin has its own sidebar

  return (
    <>
      <div className="bg-secondary text-white py-2 px-4 md:px-12 border-b border-white/10 text-xs hidden md:flex justify-between items-center transition-colors">
        <div className="flex gap-4">
          <a href="#" className="hover:text-primary transition-colors flex items-center gap-1"><i className="material-icons text-base align-middle">facebook</i></a>
          <a href="#" className="hover:text-primary transition-colors flex items-center gap-1"><i className="material-icons text-base align-middle">camera_alt</i></a>
          <a href="#" className="hover:text-primary transition-colors flex items-center gap-1"><i className="material-icons text-base align-middle">alternate_email</i></a>
        </div>
        <div className="flex items-center gap-6">
          <a className="hover:text-primary flex items-center gap-1" href="mailto:info@karamankocahukuk.com">
            <i className="material-icons text-xs">email</i> info@karamankocahukuk.com
          </a>
          <div className="flex items-center gap-1 cursor-pointer hover:text-primary border-l border-white/10 pl-6">
            <span className="font-bold">TR</span>
            <span className="text-white/40">|</span>
            <span className="text-white/60 hover:text-white transition-colors">EN</span>
          </div>
          <ThemeToggle />
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md shadow-sm border-b border-slate-100 dark:border-slate-800 transition-colors">
        <nav className="max-w-7xl mx-auto px-4 md:px-12 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            {logo ? (
              <img src={logo} alt="Koca Hukuk Logo" className="h-12 w-auto object-contain" />
            ) : (
              <div className="flex flex-col">
                <span className="text-2xl font-display font-bold tracking-tighter text-secondary dark:text-white transition-colors">
                  KOCA <span className="text-primary">HUKUK</span>
                </span>
                <span className="text-[10px] tracking-[0.2em] font-medium uppercase text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors">
                  Bürosu & Danışmanlık
                </span>
              </div>
            )}
          </Link>

          <ul className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
            <li><Link to="/" className="text-primary hover:text-amber-600 transition-colors">Ana Sayfa</Link></li>
            <li className="relative group/menu">
              <span className="cursor-pointer hover:text-primary dark:text-slate-200 transition-colors flex items-center gap-1">
                Hizmetlerimiz <i className="material-icons text-[10px]">expand_more</i>
              </span>
              <div className="absolute top-full left-0 w-64 bg-white dark:bg-slate-900 shadow-xl rounded-lg py-2 opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all duration-300 transform translate-y-2 group-hover/menu:translate-y-0 border border-slate-100 dark:border-slate-800">
                <Link to="/hizmetlerimiz/sirketler-ve-ticaret-hukuku" className="block px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary transition-colors text-[11px]">Şirketler ve Ticaret Hukuku</Link>
                <Link to="/hizmetlerimiz/icra-ve-iflas-hukuku-alacak-tahsili" className="block px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary transition-colors text-[11px]">İcra ve İflas Hukuku</Link>
                <Link to="/hizmetlerimiz/bilisim-ve-teknoloji-hukuku" className="block px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary transition-colors text-[11px]">Bilişim ve Teknoloji Hukuku</Link>
                <Link to="/hizmetlerimiz/tuketici-hukuku" className="block px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary transition-colors text-[11px]">Tüketici Hukuku</Link>
                <Link to="/hizmetlerimiz/idare-ve-vergi-hukuku" className="block px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary transition-colors text-[11px]">İdare ve Vergi Hukuku</Link>
                <Link to="/hizmetlerimiz/saglik-malpraktis-hukuku" className="block px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary transition-colors text-[11px]">Sağlık (Malpraktis) Hukuku</Link>
                <Link to="/hizmetlerimiz/sigorta-hukuku" className="block px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary transition-colors text-[11px]">Sigorta Hukuku</Link>
              </div>
            </li>
            <li><Link to="/faq" className="hover:text-primary dark:text-slate-200 transition-colors">SSS</Link></li>
            <li><Link to="/blog" className="hover:text-primary dark:text-slate-200 transition-colors">Blog</Link></li>
            <li><Link to="/gallery" className="hover:text-primary dark:text-slate-200 transition-colors">Galeri</Link></li>
          </ul>

          <div className="hidden xl:flex items-center gap-4">
            <a href="tel:05324659630" className="flex items-center gap-3 bg-primary hover:bg-amber-600 text-white px-5 py-2 rounded-full transition-all shadow-lg hover:shadow-primary/30 group">
              <i className="material-icons bg-white/20 rounded-full p-1 text-sm group-hover:rotate-12 transition-transform">phone_in_talk</i>
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-bold uppercase opacity-90 leading-none">Hızlı İletişim</span>
                <span className="text-sm font-black leading-none mt-0.5">0 532 465 96 30</span>
              </div>
            </a>
          </div>

          <button className="lg:hidden text-slate-800 dark:text-white" onClick={() => setIsOpen(!isOpen)}>
            <i className="material-icons">{isOpen ? 'close' : 'menu'}</i>
          </button>
        </nav>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-background-light dark:bg-background-dark border-t border-slate-100 dark:border-slate-800 px-4 py-6 shadow-xl transition-colors">
            <ul className="flex flex-col gap-4 text-sm font-bold uppercase tracking-widest">
              <li><Link to="/" className="text-primary" onClick={() => setIsOpen(false)}>Ana Sayfa</Link></li>
              <li><Link to="/hizmetlerimiz/genel" onClick={() => setIsOpen(false)}>Hizmetlerimiz</Link></li>
              <li><Link to="/faq" onClick={() => setIsOpen(false)}>SSS</Link></li>
              <li><Link to="/blog" onClick={() => setIsOpen(false)}>Blog</Link></li>
              <li><Link to="/gallery" onClick={() => setIsOpen(false)}>Galeri</Link></li>
              <li><a href="#contact" onClick={() => setIsOpen(false)}>İletişim</a></li>
            </ul>
          </div>
        )}
      </header>
    </>
  );
};

