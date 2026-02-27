
import React from 'react';
import { Link } from 'react-router-dom';
import { PRACTICE_AREAS } from '../constants.tsx';
import { LegalAssistant } from '../components/LegalAssistant';

export const Home: React.FC = () => {
  const [practiceAreas, setPracticeAreas] = React.useState<any[]>([]);

  React.useEffect(() => {
    fetch('http://localhost:5000/api/practice-areas')
      .then(res => res.json())
      .then(data => setPracticeAreas(data))
      .catch(err => console.error(err));
  }, []);

  const getImageUrl = (url: string) => {
    if (!url) return '';
    return url.startsWith('http') ? url : `http://localhost:5000${url}`;
  };

  return (

    <main className="transition-colors">
      {/* Hero Section */}
      <section className="hero-gradient h-[600px] flex items-center relative">
        <div className="max-w-7xl mx-auto px-4 md:px-12 w-full">
          <div className="max-w-2xl text-white">
            <span className="inline-block bg-primary text-white px-4 py-1 mb-6 text-xs font-black uppercase tracking-[0.3em]">Profesyonel Hukuki Hizmet</span>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">Adaletin Güçlü Sesi, Sizin Yanınızda.</h1>
            <p className="text-xl text-slate-200 mb-10 leading-relaxed font-light">
              Karaman merkezli büromuzda, her türlü hukuki sorununuzda yanınızdayız. Uzman kadromuzla yanınızda güvenle duruyoruz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-primary hover:bg-amber-600 text-white px-8 py-4 rounded font-bold uppercase tracking-wider transition-all text-center">
                Randevu Alın
              </a>
              <a href="#about" className="bg-transparent border-2 border-white hover:bg-white hover:text-secondary text-white px-8 py-4 rounded font-bold uppercase tracking-wider transition-all text-center">
                Hakkımızda Daha Fazlası
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <div className="bg-primary py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white text-center md:text-left">Randevu Almak İçin İletişime Geçebilirsiniz</h2>
          <a href="tel:05324659630" className="bg-black/80 hover:bg-black text-white px-10 py-3 rounded text-xs font-bold uppercase tracking-widest transition-all">
            İletişim Bilgileri
          </a>
        </div>
      </div>

      {/* About Section */}
      <section className="py-24 bg-background-light dark:bg-background-dark" id="about">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800"
                alt="Attorney"
                className="rounded shadow-2xl z-10 relative group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-primary/20 -z-0 rounded-full blur-3xl opacity-50"></div>
            </div>
            <div className="space-y-6">
              <div className="inline-block border-l-4 border-primary pl-4 mb-2">
                <span className="text-primary font-bold tracking-widest text-sm uppercase">Hakkımızda</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white leading-tight">Koca Hukuk Bürosu</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed italic border-l-2 border-slate-200 dark:border-slate-800 pl-6">
                "Hukukun üstünlüğünü temel alarak, müvekkillerimize en şeffaf ve etkili çözüm yollarını sunuyoruz."
              </p>
              <div className="text-slate-600 dark:text-slate-400 space-y-4 text-base leading-relaxed">
                <p>Avukat arabulucu Murat Koca Karaman'da doğmuş olup 2016 yılında Eskişehir Anadolu hukuk fakültesinden mezun olmuştur. 2019 yılında kurulan KOCA HUKUK BÜROSU, Karaman'ın önde gelen butik hukuk ofislerinden biridir.</p>
                <p>Yüksek lisans derecesi ve uzman arabulucu unvanı ile müvekkillerine hem dava takibi hem de alternatif uyuşmazlık çözümleri konularında profesyonel hizmet sunmaktadır.</p>
              </div>
              <div className="flex flex-wrap gap-3 pt-6">
                <button className="bg-[#3b5998] hover:opacity-90 text-white px-4 py-2 rounded text-xs flex items-center gap-2"><i className="material-icons text-sm">facebook</i> Facebook</button>
                <button className="bg-[#e4405f] hover:opacity-90 text-white px-4 py-2 rounded text-xs flex items-center gap-2"><i className="material-icons text-sm">camera_alt</i> Instagram</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / Trust Section */}
      <section className="py-20 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <i className="material-icons text-3xl">verified_user</i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Güven ve Gizlilik</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Müvekkil gizliliği bizim için en önemli önceliktir. Tüm süreçler KVKK ve avukatlık etiği çerçevesinde yürütülür.
              </p>
            </div>
            <div className="p-6 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <i className="material-icons text-3xl">balance</i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Şeffaf Süreç</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Davanızın her aşamasında sizi bilgilendiriyor, olası riskleri ve kazanımları en başından açıkça paylaşıyoruz.
              </p>
            </div>
            <div className="p-6 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <i className="material-icons text-3xl">timer</i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Hızlı Çözüm</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Hukuki sorunlarınızı en kısa sürede ve en etkili yöntemlerle çözüme kavuşturmak için çalışıyoruz.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}

      <section className="py-24 bg-slate-50 dark:bg-slate-900/50" id="services">
        <div className="max-w-7xl mx-auto px-4 md:px-12 text-center mb-16">
          <span className="text-primary font-bold tracking-widest text-sm uppercase">Hizmetlerimiz</span>
          <h2 className="text-4xl font-display font-bold mt-2 dark:text-white">Hukuki Çözüm Alanlarımız</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-6"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practiceAreas.length === 0 ? (
            <p className="text-center w-full col-span-3">Yükleniyor...</p>
          ) : (
            practiceAreas.map((area: any) => (
              <Link to={`/hizmetlerimiz/${area.slug}`} key={area._id || area.id} className="group relative overflow-hidden bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-2xl transition-all h-[350px] block">
                <img src={getImageUrl(area.image)} alt={area.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col items-center text-center">
                  <div className="bg-primary p-3 rounded-full mb-4 text-white shadow-lg transform group-hover:scale-110 transition-transform">
                    <i className="material-icons">{area.icon}</i>
                  </div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-2">{area.title}</h3>
                  <p className="text-xs text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                    {area.description}
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>



      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center mb-16">
            <span className="text-primary font-bold tracking-widest text-sm uppercase">İletişim</span>
            <h2 className="text-4xl font-display font-bold mt-2 dark:text-white">Bize Ulaşın</h2>
            <div className="w-20 h-1 bg-primary mx-auto mt-6"></div>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-medium">
              <i className="material-icons align-middle mr-2 text-primary">location_on</i>
              Kayabaşı, Ayhan Taner Ekici Blv. :27/1, 46600 Göksun/Kahramanmaraş
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <form onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const data = Object.fromEntries(formData);

              try {
                const response = await fetch('http://localhost:5000/api/contact', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(data),
                });
                const result = await response.json();
                alert(result.message);
                e.currentTarget.reset();
              } catch (err) {
                alert('Bir hata oluştu.');
              }
            }} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input type="text" name="name" placeholder="Adınız Soyadınız" required className="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all" />
                <input type="email" name="email" placeholder="E-posta Adresiniz" required className="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all" />
              </div>
              <input type="tel" name="phone" placeholder="Telefon Numaranız" className="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all" />
              <textarea name="message" rows={5} placeholder="Mesajınız" required className="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all"></textarea>

              <button type="submit" className="w-full bg-primary hover:bg-amber-600 text-white py-4 rounded-lg font-bold uppercase tracking-widest transition-all">
                Gönder
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}

      <section className="h-[400px] w-full grayscale contrast-125 dark:invert dark:grayscale opacity-80 hover:opacity-100 transition-opacity">
        <iframe
          src="https://maps.google.com/maps?q=Kayaba%C5%9F%C4%B1%2C%20Ayhan%20Taner%20Ekici%20Blv.%20%3A27%2F1%2C%2046600%20G%C3%B6ksun%2FKahramanmara%C5%9F&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

      <LegalAssistant />

      {/* Floating Whatsapp Button */}
      <a href="https://wa.me/905324659630" target="_blank" className="fixed bottom-6 right-6 bg-[#25D366] text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl hover:scale-105 transition-transform z-40">
        <svg fill="currentColor" width="24" height="24" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.06 3.973L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93a7.898 7.898 0 0 0-2.327-5.607zM7.994 14.52a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"></path></svg>
        <span class="font-bold tracking-wide">Whatsapp Destek</span>
      </a>
    </main>
  );
};
