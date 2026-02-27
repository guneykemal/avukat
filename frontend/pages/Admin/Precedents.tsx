
import React, { useState, useEffect } from 'react';

export const AdminPrecedents: React.FC = () => {
    const [precedents, setPrecedents] = useState<any[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentPrecedent, setCurrentPrecedent] = useState<any>({ title: '', summary: '', content: '', category: 'Genel' });

    useEffect(() => {
        fetchPrecedents();
    }, []);

    const fetchPrecedents = () => {
        fetch('http://localhost:5000/api/precedents')
            .then(res => res.json())
            .then(data => setPrecedents(data))
            .catch(err => console.error(err));
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        };
        const method = currentPrecedent._id ? 'PUT' : 'POST';
        const url = currentPrecedent._id
            ? `http://localhost:5000/api/precedents/${currentPrecedent._id}`
            : 'http://localhost:5000/api/precedents';

        try {
            await fetch(url, { method, headers, body: JSON.stringify(currentPrecedent) });
            setIsEditing(false);
            fetchPrecedents();
            setCurrentPrecedent({ title: '', summary: '', content: '', category: 'Genel' });
        } catch (error) {
            console.error(error);
            alert('Kaydedilemedi.');
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Emin misiniz?')) {
            const token = localStorage.getItem('token');
            await fetch(`http://localhost:5000/api/precedents/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            fetchPrecedents();
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-black text-slate-900 dark:text-white">Emsal Kararlar</h1>
                <button
                    onClick={() => { setIsEditing(true); setCurrentPrecedent({ title: '', summary: '', content: '', category: 'Genel' }); }}
                    className="bg-primary hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg transition-all"
                >
                    Yeni Karar Ekle
                </button>
            </div>

            {isEditing && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-800 w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden p-6 max-h-[90vh] overflow-y-auto">
                        <h2 className="font-bold text-xl mb-4">{currentPrecedent._id ? 'Kararı Düzenle' : 'Yeni Karar'}</h2>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="text" placeholder="Başlık" required
                                    value={currentPrecedent.title}
                                    onChange={e => setCurrentPrecedent({ ...currentPrecedent, title: e.target.value })}
                                    className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                                />
                                <input
                                    type="text" placeholder="Kategori (örn: Ceza, Aile)"
                                    value={currentPrecedent.category}
                                    onChange={e => setCurrentPrecedent({ ...currentPrecedent, category: e.target.value })}
                                    className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                                />
                            </div>
                            <textarea
                                rows={2} placeholder="Kısa Özet"
                                value={currentPrecedent.summary}
                                onChange={e => setCurrentPrecedent({ ...currentPrecedent, summary: e.target.value })}
                                className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                            ></textarea>
                            <textarea
                                rows={10} placeholder="Karar İçeriği (Tam Metin)" required
                                value={currentPrecedent.content}
                                onChange={e => setCurrentPrecedent({ ...currentPrecedent, content: e.target.value })}
                                className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 font-mono text-sm"
                            ></textarea>
                            <div className="flex justify-end gap-3">
                                <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 text-slate-500">İptal</button>
                                <button type="submit" className="px-6 py-2 bg-primary text-white rounded-lg">Kaydet</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="space-y-4">
                {precedents.map((item) => (
                    <div key={item._id} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                        <div className="flex justify-between items-start">
                            <div>
                                <span className="text-xs font-bold text-primary uppercase tracking-widest">{item.category}</span>
                                <h3 className="font-bold text-lg mt-1">{item.title}</h3>
                                <p className="text-slate-500 mt-2 text-sm">{item.summary}</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => { setCurrentPrecedent(item); setIsEditing(true); }} className="text-blue-500 hover:text-blue-700"><i className="material-icons">edit</i></button>
                                <button onClick={() => handleDelete(item._id)} className="text-red-500 hover:text-red-700"><i className="material-icons">delete</i></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
