
import React, { useState, useEffect } from 'react';

export const AdminBlog: React.FC = () => {
    const [posts, setPosts] = useState<any[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentPost, setCurrentPost] = useState<any>({ title: '', content: '', summary: '' });

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/posts');
            const data = await res.json();
            setPosts(data);
        } catch (err) {
            console.error('Error fetching posts:', err);
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Bu yazıyı silmek istediğinize emin misiniz?')) return;
        try {
            const token = localStorage.getItem('token');
            await fetch(`http://localhost:5000/api/posts/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            fetchPosts();
        } catch (err) {
            console.error('Error deleting post:', err);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const url = currentPost._id
                ? `http://localhost:5000/api/posts/${currentPost._id}`
                : 'http://localhost:5000/api/posts';

            const method = currentPost._id ? 'PUT' : 'POST';
            const token = localStorage.getItem('token');

            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(currentPost)
            });

            if (res.ok) {
                setIsEditing(false);
                setCurrentPost({ title: '', content: '', summary: '' });
                fetchPosts();
            }
        } catch (err) {
            console.error('Error saving post:', err);
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white">Blog Yazıları</h1>
                    <p className="text-slate-500">Hukuki makalelerinizi yönetin.</p>
                </div>
                <button
                    onClick={() => { setIsEditing(true); setCurrentPost({ title: '', content: '', summary: '' }); }}
                    className="bg-primary hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg transition-all flex items-center gap-2"
                >
                    <i className="material-icons">add</i> Yeni Yazı
                </button>
            </div>

            {isEditing && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-800 w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                            <h2 className="font-bold text-xl">{currentPost._id ? 'Yazıyı Düzenle' : 'Yeni Yazı Oluştur'}</h2>
                            <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-red-500">
                                <i className="material-icons">close</i>
                            </button>
                        </div>
                        <form onSubmit={handleSave} className="p-6 space-y-6">
                            <div>
                                <label className="block text-sm font-bold mb-2">Başlık</label>
                                <input
                                    type="text" required
                                    value={currentPost.title}
                                    onChange={e => setCurrentPost({ ...currentPost, title: e.target.value })}
                                    className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Özet</label>
                                <textarea
                                    rows={3}
                                    value={currentPost.summary}
                                    onChange={e => setCurrentPost({ ...currentPost, summary: e.target.value })}
                                    className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                                ></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">İçerik</label>
                                <textarea
                                    rows={10} required
                                    value={currentPost.content}
                                    onChange={e => setCurrentPost({ ...currentPost, content: e.target.value })}
                                    className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 font-mono text-sm"
                                ></textarea>
                            </div>
                            <div className="flex justify-end gap-3">
                                <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 font-bold">İptal</button>
                                <button type="submit" className="px-8 py-2 rounded-lg bg-primary text-white font-bold hover:bg-amber-600 transition-colors">Kaydet</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="grid gap-6">
                {posts.map(post => (
                    <div key={post._id} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex justify-between items-center group hover:border-primary/50 transition-colors">
                        <div>
                            <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{post.title}</h3>
                            <p className="text-slate-500 text-sm line-clamp-2 max-w-2xl">{post.summary || post.content.substring(0, 150)}...</p>
                            <span className="text-xs font-bold text-slate-400 mt-2 block uppercase tracking-wider">
                                {new Date(post.createdAt).toLocaleDateString('tr-TR')}
                            </span>
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => { setCurrentPost(post); setIsEditing(true); }}
                                className="p-3 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                                title="Düzenle"
                            >
                                <i className="material-icons">edit</i>
                            </button>
                            <button
                                onClick={() => handleDelete(post._id)}
                                className="p-3 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                                title="Sil"
                            >
                                <i className="material-icons">delete</i>
                            </button>
                        </div>
                    </div>
                ))}

                {posts.length === 0 && (
                    <div className="text-center py-20 bg-slate-50 dark:bg-slate-900 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                        <i className="material-icons text-6xl text-slate-300 mb-4">article</i>
                        <p className="text-xl font-bold text-slate-400">Henüz hiç yazı eklenmemiş.</p>
                        <button onClick={() => { setIsEditing(true); setCurrentPost({ title: '', content: '', summary: '' }); }} className="mt-6 text-primary font-bold hover:underline">İlk yazıyı oluştur</button>
                    </div>
                )}
            </div>
        </div>
    );
};
