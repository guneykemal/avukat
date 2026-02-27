
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export const BlogDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [post, setPost] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:5000/api/posts`)
            .then(res => res.json())
            .then(data => {
                // Since we fetch all posts in this simple app, find the one matching ID
                // ideally backend should have /api/posts/:id
                const found = data.find((p: any) => p._id === id);
                setPost(found);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="p-20 text-center">Yükleniyor...</div>;
    if (!post) return <div className="p-20 text-center">Yazı bulunamadı.</div>;

    return (
        <div className="pt-20 min-h-screen bg-slate-50 dark:bg-[#0c1220]">
            <div className="max-w-4xl mx-auto px-4 py-20">
                <Link to="/blog" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary mb-8 font-bold text-sm uppercase tracking-wider">
                    <i className="material-icons">arrow_back</i> Blog'a Dön
                </Link>

                <article className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700">
                    <header className="mb-10 text-center">
                        <span className="text-xs font-bold text-primary uppercase tracking-widest mb-4 block">
                            {new Date(post.createdAt).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                        <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white font-display leading-tight mb-6">
                            {post.title}
                        </h1>
                        {post.summary && (
                            <p className="text-xl text-slate-500 font-light italic border-l-4 border-primary pl-6 text-left">
                                {post.summary}
                            </p>
                        )}
                    </header>

                    <div className="prose prose-lg dark:prose-invert max-w-none prose-slate">
                        <div className="whitespace-pre-wrap font-serif leading-relaxed text-slate-700 dark:text-slate-300">
                            {post.content}
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
};
