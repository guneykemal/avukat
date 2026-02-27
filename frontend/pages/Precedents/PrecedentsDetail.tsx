
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export const PrecedentsDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [item, setItem] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/precedents')
            .then(res => res.json())
            .then(data => {
                const found = data.find((p: any) => p._id === id);
                setItem(found);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="p-20 text-center">Yükleniyor...</div>;
    if (!item) return <div className="p-20 text-center">Kayıt bulunamadı.</div>;

    return (
        <div className="pt-20 min-h-screen bg-slate-50 dark:bg-[#0c1220]">
            <div className="max-w-4xl mx-auto px-4 py-20">
                <Link to="/precedents" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary mb-8 font-bold text-sm uppercase tracking-wider">
                    <i className="material-icons">arrow_back</i> Listeye Dön
                </Link>

                <article className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700">
                    <header className="mb-10 text-center">
                        <span className="text-xs font-bold text-primary uppercase tracking-widest mb-4 block">
                            {item.category}
                        </span>
                        <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white font-display leading-tight mb-6">
                            {item.title}
                        </h1>
                    </header>

                    <div className="prose prose-lg dark:prose-invert max-w-none prose-slate bg-slate-50 dark:bg-slate-900 p-8 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                        <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                            {item.content}
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-sm text-slate-500 italic">Bu karar bilgilendirme amaçlıdır. Hukuki tavsiye niteliği taşımaz.</p>
                    </div>
                </article>
            </div>
        </div>
    );
};
