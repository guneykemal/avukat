
import React, { useState, useEffect } from 'react';

export const FAQ: React.FC = () => {
    const [faqs, setFaqs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    useEffect(() => {
        fetch('http://localhost:5000/api/faqs')
            .then(res => res.json())
            .then(data => {
                setFaqs(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    }

    return (
        <div className="pt-20 min-h-screen bg-slate-50 dark:bg-[#0c1220]">
            <div className="bg-white dark:bg-slate-900 py-20 border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-black mb-4 text-slate-900 dark:text-white font-display">Sıkça Sorulan Sorular</h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto">Hukuki süreçler hakkında en çok merak edilenler.</p>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-4 py-20">
                {loading ? (
                    <p className="text-center">Yükleniyor...</p>
                ) : (
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={faq._id} className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700">
                                <button
                                    onClick={() => toggleAccordion(index)}
                                    className="w-full text-left p-6 font-bold text-lg flex justify-between items-center text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                    {faq.question}
                                    <i className={`material-icons transition-transform ${openIndex === index ? 'rotate-180' : ''}`}>expand_more</i>
                                </button>
                                {openIndex === index && (
                                    <div className="p-6 pt-0 text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-700 leading-relaxed">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                        {faqs.length === 0 && <p className="text-center text-slate-500">Henüz soru eklenmemiş.</p>}
                    </div>
                )}
            </div>
        </div>
    );
};
