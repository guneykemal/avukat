import React, { useState, useEffect, useCallback } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';


export const AdminPracticeAreas: React.FC = () => {
    const [areas, setAreas] = useState<any[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentArea, setCurrentArea] = useState<any>({ title: '', description: '', content: '', icon: 'gavel', image: '' });
    const [loading, setLoading] = useState(true);

    const fetchAreas = () => {
        fetch('http://localhost:5000/api/practice-areas')
            .then(res => res.json())
            .then(data => {
                setAreas(data);
                setLoading(false);
            })
            .catch(err => console.error(err));
    };

    useEffect(() => {
        fetchAreas();
    }, []);

    const handleDelete = async (id: string) => {
        if (window.confirm('Bu hizmeti silmek istediğinize emin misiniz?')) {
            try {
                const token = localStorage.getItem('token');
                const res = await fetch(`http://localhost:5000/api/practice-areas/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                if (res.ok) {
                    setAreas(areas.filter(a => a._id !== id));
                } else {
                    alert('Silme işlemi başarısız.');
                }
            } catch (error) {
                console.error(error);
                alert('Bir hata oluştu.');
            }
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('token');

        const formData = new FormData();
        formData.append('title', currentArea.title);
        formData.append('description', currentArea.description);
        formData.append('content', currentArea.content || '');
        formData.append('icon', currentArea.icon);
        // Image editing disabled


        try {
            const method = currentArea._id ? 'PUT' : 'POST';
            const url = currentArea._id
                ? `http://localhost:5000/api/practice-areas/${currentArea._id}`
                : 'http://localhost:5000/api/practice-areas';

            const res = await fetch(url, {
                method,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            if (res.status === 401 || res.status === 403) {
                alert('Oturum süreniz dolmuş. Lütfen tekrar giriş yapın.');
                window.location.href = '/login';
                return;
            }

            if (res.ok) {
                fetchAreas();
                resetForm();
            } else {
                const data = await res.json();
                alert(`Kaydetme işlemi başarısız: ${data.error || res.statusText}`);
            }
        } catch (error) {
            console.error(error);
            alert('Bir hata oluştu. Lütfen konsolu kontrol edin.');
        }
    };

    const resetForm = () => {
        setIsEditing(false);
        setCurrentArea({ title: '', description: '', content: '', icon: 'gavel', image: '' });
    };

    const getImageUrl = (url: string) => {
        if (!url) return '';
        return url.startsWith('http') ? url : `http://localhost:5000${url}`;
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white">Hizmet Alanları</h1>
                    <p className="text-slate-500">Faaliyet alanlarınızı ve hizmetlerinizi yönetin.</p>
                </div>
                <button
                    onClick={() => { setIsEditing(true); setCurrentArea({ title: '', description: '', content: '', icon: 'gavel', image: '' }); }}
                    className="bg-primary hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg transition-all flex items-center gap-2"
                >
                    <i className="material-icons">add</i> Yeni Hizmet
                </button>
            </div>

            {isEditing && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white dark:bg-slate-800 w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                            <h2 className="font-bold text-xl">{currentArea._id ? 'Hizmeti Düzenle' : 'Yeni Hizmet Ekle'}</h2>
                            <button onClick={resetForm} className="text-slate-400 hover:text-red-500">
                                <i className="material-icons">close</i>
                            </button>
                        </div>
                        <form onSubmit={handleSave} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
                            <div>
                                <label className="block text-sm font-bold mb-2">Hizmet Adı</label>
                                <input
                                    type="text" required
                                    value={currentArea.title}
                                    onChange={e => setCurrentArea({ ...currentArea, title: e.target.value })}
                                    className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Kısa Açıklama (Listeleme için)</label>
                                <textarea
                                    rows={2} required
                                    value={currentArea.description}
                                    onChange={e => setCurrentArea({ ...currentArea, description: e.target.value })}
                                    className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                                ></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Detaylı İçerik</label>
                                <div className="h-64 mb-12">
                                    <ReactQuill
                                        theme="snow"
                                        value={currentArea.content || ''}
                                        onChange={(value) => setCurrentArea({ ...currentArea, content: value })}
                                        className="h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                        modules={{
                                            toolbar: [
                                                [{ 'header': [1, 2, false] }],
                                                ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                                                [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
                                                ['link', 'image'],
                                                ['clean']
                                            ],
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold mb-2">Material Icon</label>
                                    <input
                                        type="text" required
                                        value={currentArea.icon}
                                        onChange={e => setCurrentArea({ ...currentArea, icon: e.target.value })}
                                        className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Görsel</label>
                                    {currentArea.image ? (
                                        <div className="flex items-center gap-2">
                                            <img src={getImageUrl(currentArea.image)} alt="Current" className="w-24 h-16 object-cover rounded bg-slate-100 dark:bg-slate-900" />
                                            <div>
                                                <p className="text-xs text-slate-500">Görsel düzenleme kapalıdır.</p>
                                                <p className="text-xs font-mono text-slate-400">{currentArea.image}</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <p className="text-sm text-slate-500">Görsel bulunamadı.</p>
                                    )}
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                                <button type="button" onClick={resetForm} className="px-6 py-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 font-bold">İptal</button>
                                <button type="submit" className="px-8 py-2 rounded-lg bg-primary text-white font-bold hover:bg-amber-600 transition-colors">Kaydet</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}



            {loading ? <p>Yükleniyor...</p> : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {areas.map((area: any) => (
                        <div key={area._id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden group">
                            <div className="h-40 overflow-hidden relative">
                                <img src={getImageUrl(area.image)} alt={area.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute top-2 right-2 flex gap-2">
                                    <button onClick={() => { setCurrentArea(area); setIsEditing(true); }} className="p-2 bg-white/90 rounded-full shadow hover:bg-white text-blue-600"><i className="material-icons text-sm">edit</i></button>
                                    <button onClick={() => handleDelete(area._id)} className="p-2 bg-white/90 rounded-full shadow hover:bg-white text-red-600"><i className="material-icons text-sm">delete</i></button>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <i className="material-icons text-primary">{area.icon}</i>
                                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">{area.title}</h3>
                                </div>
                                <p className="text-slate-500 text-sm line-clamp-3">{area.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
