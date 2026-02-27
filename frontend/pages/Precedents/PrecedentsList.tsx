
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const PrecedentsList: React.FC = () => {
    const [precedents, setPrecedents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/precedents')
            .then(res => res.json())
            .then(data => {
                setPrecedents(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="pt-20 min-h-screen bg-slate-50 dark:bg-[#0c1220]">
            <div className="bg-white dark:bg-slate-900 py-20 border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white font-display">Emsal Kararlar</h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto">Yargıtay kararları ve hukuki incelemelerimiz.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-20">
                {loading ? (
                    <p className="text-center">Yükleniyor...</p>
                ) : (
                    <div className="grid md:grid-cols-2 gap-8">
                        {precedents.map(item => (
                            <div key={item._id} className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm hover:shadow-xl transition-all border border-slate-200 dark:border-slate-700">
                                <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-widest mb-4">
                                    {item.category}
                                </span>
                                <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white leading-tight">
                                    <Link to={`/precedents/${item._id}`} className="hover:text-primary transition-colors">
                                        {item.title}
                                    </Link>
                                </h2>
                                <p className="text-slate-500 mb-6 line-clamp-3">
                                    {item.summary || item.content.substring(0, 200)}...
                                </p>
                                <Link to={`/precedents/${item._id}`} className="text-primary font-bold hover:underline flex items-center gap-2">
                                    Kararı İncele <i className="material-icons text-sm">gavel</i>
                                </Link>
                            </div>
                        ))}
                        {precedents.length === 0 && <p className="text-center col-span-2 text-slate-500">Henüz karar eklenmemiş.</p>}
                    </div>
                )}
            </div>
        </div>
    );
};
