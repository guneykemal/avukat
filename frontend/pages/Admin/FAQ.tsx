
import React, { useState, useEffect } from 'react';

export const AdminFAQ: React.FC = () => {
    const [faqs, setFaqs] = useState<any[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentFaq, setCurrentFaq] = useState<any>({ question: '', answer: '', order: 0 });

    useEffect(() => {
        fetchFaqs();
    }, []);

    const fetchFaqs = () => {
        fetch('http://localhost:5000/api/faqs')
            .then(res => res.json())
            .then(data => setFaqs(data))
            .catch(err => console.error(err));
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        };
        const method = currentFaq._id ? 'PUT' : 'POST';
        const url = currentFaq._id
            ? `http://localhost:5000/api/faqs/${currentFaq._id}`
            : 'http://localhost:5000/api/faqs';

        try {
            await fetch(url, { method, headers, body: JSON.stringify(currentFaq) });
            setIsEditing(false);
            fetchFaqs();
            setCurrentFaq({ question: '', answer: '', order: 0 });
        } catch (error) {
            console.error(error);
            alert('Kaydedilemedi.');
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Emin misiniz?')) {
            const token = localStorage.getItem('token');
            await fetch(`http://localhost:5000/api/faqs/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            fetchFaqs();
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-black text-slate-900 dark:text-white">Sıkça Sorulan Sorular</h1>
                <button
                    onClick={() => { setIsEditing(true); setCurrentFaq({ question: '', answer: '', order: 0 }); }}
                    className="bg-primary hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg transition-all"
                >
                    Yeni Soru Ekle
                </button>
            </div>

            {isEditing && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-xl shadow-2xl overflow-hidden p-6">
                        <h2 className="font-bold text-xl mb-4">{currentFaq._id ? 'Soruyu Düzenle' : 'Yeni Soru'}</h2>
                        <form onSubmit={handleSave} className="space-y-4">
                            <input
                                type="text" placeholder="Soru" required
                                value={currentFaq.question}
                                onChange={e => setCurrentFaq({ ...currentFaq, question: e.target.value })}
                                className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                            />
                            <textarea
                                rows={4} placeholder="Cevap" required
                                value={currentFaq.answer}
                                onChange={e => setCurrentFaq({ ...currentFaq, answer: e.target.value })}
                                className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                            ></textarea>
                            <input
                                type="number" placeholder="Sıralama"
                                value={currentFaq.order}
                                onChange={e => setCurrentFaq({ ...currentFaq, order: parseInt(e.target.value) })}
                                className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                            />
                            <div className="flex justify-end gap-3">
                                <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 text-slate-500">İptal</button>
                                <button type="submit" className="px-6 py-2 bg-primary text-white rounded-lg">Kaydet</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="space-y-4">
                {faqs.map((faq) => (
                    <div key={faq._id} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-lg">{faq.question}</h3>
                            <p className="text-slate-500 mt-2">{faq.answer}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => { setCurrentFaq(faq); setIsEditing(true); }} className="text-blue-500 hover:text-blue-700"><i className="material-icons">edit</i></button>
                            <button onClick={() => handleDelete(faq._id)} className="text-red-500 hover:text-red-700"><i className="material-icons">delete</i></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
