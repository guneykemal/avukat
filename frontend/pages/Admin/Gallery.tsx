import React, { useState, useEffect, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import getCroppedImg from '../../utils/cropImage';

export const AdminGallery: React.FC = () => {
    const [photos, setPhotos] = useState<any[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Genel');

    // Crop state
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
    const [isCropModalOpen, setIsCropModalOpen] = useState(false);
    const [imageFile, setImageFile] = useState<Blob | null>(null);
    const [previewImage, setPreviewImage] = useState<string | null>(null);

    useEffect(() => {
        fetchPhotos();
    }, []);

    const fetchPhotos = () => {
        fetch('http://localhost:5000/api/gallery')
            .then(res => res.json())
            .then(data => setPhotos(data))
            .catch(err => console.error(err));
    };

    const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const imageDataUrl = await readFile(file);
            setImageSrc(imageDataUrl as string);
            setIsCropModalOpen(true);
        }
    };

    const readFile = (file: File) => {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.addEventListener('load', () => resolve(reader.result), false);
            reader.readAsDataURL(file);
        });
    };

    const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);

    const showCroppedImage = useCallback(async () => {
        try {
            const croppedImage = await getCroppedImg(
                imageSrc!,
                croppedAreaPixels!
            );
            setImageFile(croppedImage);
            if (croppedImage) {
                setPreviewImage(URL.createObjectURL(croppedImage));
            }
            setIsCropModalOpen(false);
        } catch (e) {
            console.error(e);
        }
    }, [imageSrc, croppedAreaPixels]);

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!imageFile) return alert('Lütfen bir resim seçin.');

        const formData = new FormData();
        formData.append('image', imageFile, 'gallery-image.jpg');
        formData.append('title', title);
        formData.append('description', description);
        formData.append('category', category);

        const token = localStorage.getItem('token');

        try {
            const res = await fetch('http://localhost:5000/api/gallery', {
                method: 'POST',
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
                fetchPhotos();
                resetForm();
            } else {
                const data = await res.json();
                alert(`Yükleme başarısız: ${data.message || data.error || res.statusText}`);
            }
        } catch (error) {
            console.error(error);
            alert('Hata oluştu. Lütfen konsolu kontrol edin.');
        }
    };

    const resetForm = () => {
        setIsUploading(false);
        setImageFile(null);
        setPreviewImage(null);
        setTitle('');
        setDescription('');
        setCategory('Genel');
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Bu resmi silmek istediğinize emin misiniz?')) return;

        const token = localStorage.getItem('token');
        try {
            const res = await fetch(`http://localhost:5000/api/gallery/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (res.ok) {
                setPhotos(photos.filter(p => p._id !== id));
            } else {
                alert('Silme başarısız.');
            }
        } catch (error) {
            console.error(error);
            alert('Hata oluştu.');
        }
    };

    const getImageUrl = (url: string) => {
        if (!url) return '';
        return url.startsWith('http') ? url : `http://localhost:5000${url}`;
    };

    return (
        <div className="p-8 relative">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white">Galeri Yönetimi</h1>
                    <p className="text-slate-500">Fotoğraflarınızı yönetin.</p>
                </div>
                <button
                    onClick={() => { setIsUploading(true); resetForm(); }}
                    className="bg-primary hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg transition-all flex items-center gap-2"
                >
                    <i className="material-icons">add_photo_alternate</i> Yeni Fotoğraf
                </button>
            </div>

            {isUploading && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-xl shadow-2xl overflow-hidden p-6 animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="font-bold text-xl">Fotoğraf Yükle</h2>
                            <button onClick={resetForm} className="text-slate-400 hover:text-red-500">
                                <i className="material-icons">close</i>
                            </button>
                        </div>
                        <form onSubmit={handleUpload} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold mb-2">Başlık</label>
                                <input
                                    type="text" required
                                    value={title}
                                    onChange={e => setTitle(e.target.value)}
                                    className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Açıklama (İsteğe Bağlı)</label>
                                <textarea
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                    className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 h-24 resize-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Kategori</label>
                                <select
                                    value={category}
                                    onChange={e => setCategory(e.target.value)}
                                    className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3"
                                >
                                    <option value="Genel">Genel</option>
                                    <option value="Ofis">Ofis</option>
                                    <option value="Etkinlikler">Etkinlikler</option>
                                    <option value="Basın">Basın</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Görsel Seç</label>
                                {previewImage && (
                                    <div className="mb-4 relative w-full h-48 bg-slate-100 dark:bg-slate-900 rounded-lg overflow-hidden">
                                        <img src={previewImage} alt="Preview" className="w-full h-full object-contain" />
                                    </div>
                                )}
                                <input
                                    type="file" accept="image/*"
                                    onChange={onFileChange}
                                    className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                                />
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={resetForm} className="px-4 py-2 text-slate-500 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">İptal</button>
                                <button type="submit" className="px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-amber-600 transition-colors shadow-lg shadow-primary/20">Yükle</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Crop Modal */}
            {isCropModalOpen && (
                <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
                        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                            <h3 className="font-bold text-lg">Resmi Kırp</h3>
                            <button onClick={() => setIsCropModalOpen(false)} className="text-slate-400 hover:text-red-500">
                                <i className="material-icons">close</i>
                            </button>
                        </div>
                        <div className="relative h-[400px] w-full bg-slate-900">
                            <Cropper
                                image={imageSrc!}
                                crop={crop}
                                zoom={zoom}
                                aspect={4 / 3} // Aspect ratio for gallery images
                                onCropChange={setCrop}
                                onCropComplete={onCropComplete}
                                onZoomChange={setZoom}
                            />
                        </div>
                        <div className="p-4 flex flex-col gap-4">
                            <div>
                                <label className="text-xs font-bold uppercase text-slate-500 mb-1 block">Yakınlaştır</label>
                                <input
                                    type="range"
                                    value={zoom}
                                    min={1}
                                    max={3}
                                    step={0.1}
                                    aria-labelledby="Zoom"
                                    onChange={(e) => setZoom(Number(e.target.value))}
                                    className="w-full"
                                />
                            </div>
                            <div className="flex justify-end gap-3">
                                <button onClick={() => setIsCropModalOpen(false)} className="px-4 py-2 text-slate-500 font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">İptal</button>
                                <button onClick={showCroppedImage} className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-amber-600">Kırp ve Kullan</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {photos.map(photo => (
                    <div key={photo._id} className="group relative bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-shadow">
                        <div className="aspect-square relative overflow-hidden">
                            <img src={getImageUrl(photo.imageUrl)} alt={photo.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                                <p className="text-white text-xs line-clamp-3">{photo.description}</p>
                            </div>
                        </div>
                        <div className="p-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-sm truncate">{photo.title}</h3>
                                    <span className="text-xs text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full mt-1 inline-block">{photo.category}</span>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={() => handleDelete(photo._id)}
                            className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600 transform translate-y-2 group-hover:translate-y-0"
                            title="Sil"
                        >
                            <i className="material-icons text-sm">delete</i>
                        </button>
                    </div>
                ))}
            </div>

            {photos.length === 0 && (
                <div className="text-center py-20 bg-slate-50 dark:bg-slate-900 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                    <i className="material-icons text-6xl text-slate-300 mb-4">collections</i>
                    <p className="text-xl font-bold text-slate-400">Henüz hiç fotoğraf yüklenmemiş.</p>
                </div>
            )}
        </div>
    );
};
