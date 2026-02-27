
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Login: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('token', data.token);
                navigate('/admin');
            } else {
                setError(data.error || 'Giriş başarısız.');
            }
        } catch (err) {
            setError('Bir hata oluştu. Sunucuya erişilemiyor.');
        }
    };

    return (
        <div className="flex h-screen items-center justify-center bg-slate-50 dark:bg-[#0c1220]">
            <div className="w-full max-w-md bg-white dark:bg-slate-800 p-8 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white">Admin Girişi</h1>
                    <p className="text-slate-500 mt-2">Koca Hukuk Bürosu Yönetim Paneli</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm font-bold text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold mb-2">Kullanıcı Adı</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-4 focus:ring-primary focus:border-primary transition-all"
                            placeholder="admin"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold mb-2">Şifre</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-4 focus:ring-primary focus:border-primary transition-all"
                            placeholder="••••••"
                        />
                    </div>
                    <button type="submit" className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-amber-600 transition-colors shadow-lg shadow-primary/20">
                        Giriş Yap
                    </button>
                </form>
            </div>
        </div>
    );
};
