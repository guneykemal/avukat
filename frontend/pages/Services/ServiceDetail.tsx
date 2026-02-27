import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export const ServiceDetail: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const [service, setService] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!slug) return;
        fetch(`http://localhost:5000/api/practice-areas/slug/${slug}`)
            .then(res => res.json())
            .then(data => {
                setService(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [slug]);

    if (loading) return (
        <div className="min-h-screen pt-20 flex items-center justify-center dark:bg-[#0c1220]">
            <p className="text-xl">Yükleniyor...</p>
        </div>
    );

    if (!service) return (
        <div className="min-h-screen pt-20 flex items-center justify-center dark:bg-[#0c1220]">
            <div className="text-center">
                <h1 className="text-2xl font-bold mb-4">Hizmet Bulunamadı</h1>
                <Link to="/" className="text-primary hover:underline">Ana Sayfaya Dön</Link>
            </div>
        </div>
    );

    const getImageUrl = (url: string) => {
        if (!url) return '';
        return url.startsWith('http') ? url : `http://localhost:5000${url}`;
    };

    return (
        <div className="pt-20 min-h-screen bg-slate-50 dark:bg-[#0c1220]">
            {/* Hero Section */}
            <div className="relative h-[400px]">
                <img src={getImageUrl(service.image)} alt={service.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <div className="text-center text-white px-4">
                        <div className="inline-block bg-primary/20 p-4 rounded-full mb-6 backdrop-blur-sm">
                            <i className="material-icons text-4xl">{service.icon}</i>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black font-display tracking-wide">{service.title}</h1>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-4xl mx-auto px-4 py-16">
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 md:p-12 -mt-20 relative z-10 border border-slate-100 dark:border-slate-800">
                    <div className="prose prose-lg dark:prose-invert max-w-none">
                        {/* Render HTML content safely */}
                        <div dangerouslySetInnerHTML={{ __html: service.content || `<p>${service.description}</p>` }} />
                    </div>

                    <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
                        <Link to="/" className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-bold">
                            <i className="material-icons">arrow_back</i> Ana Sayfa
                        </Link>
                        <a href="#contact" className="bg-primary hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg transition-all">
                            Hemen Randevu Al
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
