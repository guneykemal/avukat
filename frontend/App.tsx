
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminDashboard } from './pages/Admin/Dashboard';
import { AdminSettings } from './pages/Admin/Settings';
import { AdminBlog } from './pages/Admin/Blog';
import { AdminPracticeAreas } from './pages/Admin/PracticeAreas';

import { BlogList } from './pages/Blog/BlogList';
import { BlogDetail } from './pages/Blog/BlogDetail';

import { AdminFAQ } from './pages/Admin/FAQ';
import { FAQ } from './pages/FAQ';
import { ServiceDetail } from './pages/Services/ServiceDetail';
import { Gallery } from './pages/Gallery';
import { AdminGallery } from './pages/Admin/Gallery';
import { AdminCalendar } from './pages/Admin/Calendar';

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-[#0c1220] transition-colors">
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between p-6">
        <div className="space-y-10">
          <div className="flex items-center gap-3">
            <div className="bg-primary/20 p-2 rounded-lg">
              <i className="material-icons text-primary">gavel</i>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-900 dark:text-white leading-tight">Admin Paneli</span>
              <span className="text-[10px] uppercase font-bold text-primary">Koca Hukuk</span>
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            {[
              { to: '/admin', label: 'Dashboard', icon: 'dashboard' },
              { to: '/admin/settings', label: 'Site Ayarları', icon: 'settings' },
              { to: '/admin/blog', label: 'Yazılar', icon: 'article' },
              { to: '/admin/practice-areas', label: 'Hizmetler', icon: 'gavel' },
              { to: '/admin/faq', label: 'SSS (FAQ)', icon: 'quiz' },
              { to: '/admin/gallery', label: 'Galeri', icon: 'collections' },
            ].map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-bold text-sm ${location.pathname === link.to
                  ? 'bg-primary/10 text-primary'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
              >
                <i className="material-icons text-[20px]">{link.icon}</i>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <Link to="/" className="flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-red-500 font-bold text-sm transition-colors">
            <i className="material-icons text-[20px]">logout</i>
            Güvenli Çıkış
          </Link>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={
          <Layout>
            <Home />
          </Layout>
        } />
        <Route path="/blog" element={
          <Layout>
            <BlogList />
          </Layout>
        } />

        <Route path="/blog/:id" element={
          <Layout>
            <BlogDetail />
          </Layout>
        } />
        <Route path="/faq" element={
          <Layout>
            <FAQ />
          </Layout>
        } />
        <Route path="/hizmetlerimiz/:slug" element={
          <Layout>
            <ServiceDetail />
          </Layout>
        } />
        <Route path="/gallery" element={
          <Layout>
            <Gallery />
          </Layout>
        } />
        <Route path="/login" element={<Login />} />



        {/* Admin Routes */}
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/settings" element={
          <ProtectedRoute>
            <AdminLayout>
              <AdminSettings />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/blog" element={
          <ProtectedRoute>
            <AdminLayout>
              <AdminBlog />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/practice-areas" element={
          <ProtectedRoute>
            <AdminLayout>
              <AdminPracticeAreas />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/faq" element={
          <ProtectedRoute>
            <AdminLayout>
              <AdminFAQ />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/gallery" element={
          <ProtectedRoute>
            <AdminLayout>
              <AdminGallery />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/calendar" element={
          <ProtectedRoute>
            <AdminLayout>
              <AdminCalendar />
            </AdminLayout>
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;

