
import React from 'react';
import { Link } from 'react-router-dom';


export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = React.useState<any>(null);
  const [messages, setMessages] = React.useState<any[]>([]);

  React.useEffect(() => {
    const tempData = {
      totalPhotos: 0,
      totalPracticeAreas: 0,
      unreadMessages: 0,
      totalPosts: 0,
    };

    const token = localStorage.getItem('token');
    const headers = {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    // Fetch stats
    fetch('http://localhost:5000/api/admin/stats', { headers })
      .then(res => {
        if (!res.ok) throw new Error('Unauthorized');
        return res.json();
      })
      .then(data => setStats(data))
      .catch(err => {
        console.error('Stats Fetch Error', err);
        setStats(tempData); // Fallback
      });

    // Fetch messages
    fetch('http://localhost:5000/api/admin/messages', { headers })
      .then(res => {
        if (!res.ok) throw new Error('Unauthorized');
        return res.json();
      })
      .then(data => setMessages(data))
      .catch(err => console.error('Messages Fetch Error', err));
  }, []);

  if (!stats) return <div className="p-8">Yükleniyor...</div>;

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Admin Paneli</h1>
          <p className="text-slate-500">Sitenizi ve müvekkil etkileşimlerini yönetin.</p>
        </div>
        <div className="flex gap-4">
          <Link to="/" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
            <i className="material-icons text-base">visibility</i> Siteyi Görüntüle
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Galeri Görselleri', value: stats.totalPhotos, icon: 'collections', color: 'bg-blue-500' },
          { label: 'Hizmetler', value: stats.totalPracticeAreas, icon: 'gavel', color: 'bg-purple-500' },
          { label: 'Okunmamış Mesaj', value: stats.unreadMessages, icon: 'mail', color: 'bg-amber-500' },
          { label: 'Yazılar', value: stats.totalPosts, icon: 'article', color: 'bg-emerald-500' },
        ].map((stat, i) => (stat &&
          <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-4">
              <div className={`${stat.color} p-3 rounded-lg text-white shadow-lg`}>
                <i className="material-icons">{stat.icon}</i>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-2xl font-black text-slate-900 dark:text-white">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
            <h2 className="font-bold">Son Gelen Mesajlar</h2>
            <Link to="/admin/messages" className="text-xs text-primary font-bold">Tümünü Gör</Link>
          </div>
          <div className="p-6 divide-y divide-slate-100 dark:divide-slate-700">
            {messages.length === 0 ? (
              <p className="text-slate-500 italic">Henüz mesaj yok.</p>
            ) : (
              messages.map((msg, i) => (
                <div key={i} className="py-4 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold uppercase">
                      {msg.name[0]}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{msg.name}</p>
                      <p className="text-xs text-slate-500">{msg.email}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    {new Date(msg.createdAt).toLocaleDateString('tr-TR')}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>


        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
          <h2 className="font-bold mb-6">Hızlı İşlemler</h2>
          <div className="space-y-4">
            <Link to="/admin/settings" className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-primary/10 transition-colors group">
              <i className="material-icons text-slate-400 group-hover:text-primary">settings</i>
              <span className="text-sm font-bold">Site Ayarları</span>
            </Link>
            <Link to="/admin/blog" className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-primary/10 transition-colors group">
              <i className="material-icons text-slate-400 group-hover:text-primary">post_add</i>
              <span className="text-sm font-bold">Yeni Blog Yazısı</span>
            </Link>
            <Link to="/admin/calendar" className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-primary/10 transition-colors group">
              <i className="material-icons text-slate-400 group-hover:text-primary">edit_calendar</i>
              <span className="text-sm font-bold">Randevu Takvimi</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
