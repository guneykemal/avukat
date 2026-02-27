import React, { useState, useEffect } from 'react';

export const Gallery: React.FC = () => {
    const [photos, setPhotos] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedPhoto, setSelectedPhoto] = useState<any>(null);

    useEffect(() => {
        fetch('http://localhost:5000/api/gallery')
            .then(res => res.json())
            .then(data => {
                setPhotos(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const getImageUrl = (url: string) => {
        if (!url) return '';
        return url.startsWith('http') ? url : `http://localhost:5000${url}`;
    };

    if (loading) return <div className="p-12 text-center">Yükleniyor...</div>;

    return (
        <div className="bg-slate-50 dark:bg-[#0c1220] min-h-screen py-10 transition-colors">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-display font-bold text-slate-900 dark:text-white mb-4">Galeri</h1>
                    <p className="text-slate-500 max-w-2xl mx-auto">
                        Ofisimizden ve etkinliklerimizden kareler.
                    </p>
                </div>

                {photos.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-slate-500 italic">Henüz fotoğraf eklenmemiş.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {photos.map((photo) => (
                            <div
                                key={photo._id}
                                className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800"
                                onClick={() => setSelectedPhoto(photo)}
                            >
                                <div className="aspect-[4/3] overflow-hidden">
                                    <img
                                        src={getImageUrl(photo.imageUrl)}
                                        alt={photo.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                    <span className="text-primary text-xs font-bold uppercase tracking-widest mb-1">{photo.category}</span>
                                    <h3 className="text-white font-bold text-lg">{photo.title}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Lightbox */}
                {selectedPhoto && (
                    <div
                        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
                        onClick={() => setSelectedPhoto(null)}
                    >
                        <button className="absolute top-6 right-6 text-white hover:text-primary transition-colors">
                            <i className="material-icons text-4xl">close</i>
                        </button>
                        <div className="max-w-5xl w-full max-h-[90vh] relative" onClick={e => e.stopPropagation()}>
                            <img
                                src={getImageUrl(selectedPhoto.imageUrl)}
                                alt={selectedPhoto.title}
                                className="w-full h-full object-contain max-h-[85vh] rounded-lg shadow-2xl"
                            />
                            <div className="mt-4 text-center">
                                <h3 className="text-white font-bold text-xl">{selectedPhoto.title}</h3>
                                <span className="text-slate-400 text-sm">{selectedPhoto.category}</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
