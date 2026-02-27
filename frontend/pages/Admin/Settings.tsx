import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import getCroppedImg from '../../utils/cropImage';
import { INITIAL_SETTINGS } from '../../constants.tsx';

export const AdminSettings: React.FC = () => {
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [loading, setLoading] = useState(true);

  // Crop state
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [logoFile, setLogoFile] = useState<Blob | null>(null);
  const [previewLogo, setPreviewLogo] = useState<string | null>(null);

  React.useEffect(() => {
    fetch('http://localhost:5000/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data) {
          setSettings(prev => ({ ...prev, ...data }));
          if (data.logo) setPreviewLogo(data.logo.startsWith('http') ? data.logo : `http://localhost:5000${data.logo}`);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Settings Fetch Error', err);
        setLoading(false);
      });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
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
      setLogoFile(croppedImage);
      if (croppedImage) {
        setPreviewLogo(URL.createObjectURL(croppedImage));
      }
      setIsCropModalOpen(false);
    } catch (e) {
      console.error(e);
    }
  }, [imageSrc, croppedAreaPixels]);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();

      // Append all text settings
      Object.keys(settings).forEach(key => {
        if (key !== '_id' && key !== '__v' && key !== 'createdAt' && key !== 'updatedAt') {
          formData.append(key, settings[key]);
        }
      });

      // Append logo if it exists
      if (logoFile) {
        formData.append('logo', logoFile, 'logo.jpg');
      }

      const res = await fetch('http://localhost:5000/api/settings', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
          // Content-Type is set automatically with FormData
        },
        body: formData
      });
      if (res.ok) {
        const data = await res.json();
        // Update local state with the returned logo path
        if (data.logo) {
          setPreviewLogo(data.logo.startsWith('http') ? data.logo : `http://localhost:5000${data.logo}`);
        }
        alert('Ayarlar kaydedildi!');
        // Refresh page to update navbar logo immediately or use context
        window.location.reload();
      } else {
        alert('Kaydetme hatası!');
      }
    } catch (err) {
      console.error('Save Error', err);
      alert('Bir hata oluştu.');
    }
  };

  if (loading) return <div className="p-8">Yükleniyor...</div>;

  return (
    <div className="p-8 max-w-4xl relative">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Genel Ayarlar</h1>
        <p className="text-slate-500">Ofis bilgilerini ve marka kimliğini yönetin.</p>
      </div>

      <div className="space-y-8">
        <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700">
            <h2 className="font-bold uppercase tracking-widest text-xs text-primary">Marka Kimliği</h2>
          </div>
          <div className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold mb-2">Site Başlığı</label>
                <input
                  type="text" name="title" value={settings.title} onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-primary focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Logo</label>
                <div className="flex items-center gap-4">
                  {previewLogo && (
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-900 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700 p-1">
                      <img src={previewLogo} alt="Logo Preview" className="max-w-full max-h-full object-contain" />
                    </div>
                  )}
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={onFileChange}
                      className="w-full text-sm text-slate-500
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-full file:border-0
                        file:text-sm file:font-semibold
                        file:bg-primary/10 file:text-primary
                        hover:file:bg-primary/20"
                    />
                    <p className="text-xs text-slate-400 mt-1">PNG, JPG veya SVG. Max 2MB.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700">
            <h2 className="font-bold uppercase tracking-widest text-xs text-primary">İletişim Bilgileri</h2>
          </div>
          <div className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold mb-2">Telefon 1 (Mobil)</label>
                <input
                  type="text" name="phone1" value={settings.phone1} onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-primary focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Telefon 2 (Sabit)</label>
                <input
                  type="text" name="phone2" value={settings.phone2} onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-primary focus:border-primary"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-2">E-Posta Adresi</label>
                <input
                  type="email" name="email" value={settings.email} onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-primary focus:border-primary"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-2">Ofis Adresi</label>
                <textarea
                  name="address" value={settings.address} onChange={handleChange} rows={3}
                  className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-primary focus:border-primary"
                ></textarea>
              </div>
            </div>
          </div>
        </section>

        <div className="flex justify-end gap-4">
          <button className="px-6 py-2 rounded-lg font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Vazgeç</button>
          <button onClick={handleSave} className="px-8 py-2 rounded-lg bg-primary text-white font-bold shadow-lg hover:bg-amber-600 transition-all">Değişiklikleri Kaydet</button>
        </div>
      </div>

      {/* Crop Modal */}
      {isCropModalOpen && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4">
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
                aspect={1} // Square aspect ratio for logo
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
    </div>
  );
};

