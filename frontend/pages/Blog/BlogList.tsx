
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const BlogList: React.FC = () => {
    const [posts, setPosts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/posts')
            .then(res => res.json())
            .then(data => {
                setPosts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="p-20 text-center">Yükleniyor...</div>;

    return (
        <div className="pt-20 min-h-screen bg-slate-50 dark:bg-[#0c1220]">
            <div className="bg-white dark:bg-slate-900 py-20 border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white font-display">Blog & Makaleler</h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto">Hukuki gelişmeler ve uzman görüşlerimiz.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-20">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map(post => (
                        <div key={post._id} className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-200 dark:border-slate-700 flex flex-col">
                            <div className="h-48 bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                                <i className="material-icons text-6xl text-slate-300 dark:text-slate-600">article</i>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <span className="text-xs font-bold text-primary uppercase tracking-widest mb-3 block">
                                    {new Date(post.createdAt).toLocaleDateString('tr-TR')}
                                </span>
                                <h2 className="text-xl font-bold mb-3 text-slate-900 dark:text-white leading-tight">{post.title}</h2>
                                <p className="text-slate-500 mb-6 text-sm line-clamp-3 flex-1">
                                    {post.summary || post.content.substring(0, 150)}...
                                </p>
                                <Link to={`/blog/${post._id}`} className="text-primary font-bold hover:underline flex items-center gap-2">
                                    Devamını Oku <i className="material-icons text-sm">arrow_forward</i>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
