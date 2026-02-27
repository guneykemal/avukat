
import { PracticeArea, BlogPost, SiteSettings } from './types';

export const INITIAL_SETTINGS: SiteSettings = {
  title: "Koca Hukuk Bürosu",
  logo: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=100",
  phone1: "0 532 465 96 30",
  phone2: "0 338 213 03 00",
  email: "info@karamankocahukuk.com",
  address: "Tahsin Ünal, Atatürk Blv. No:53/1, 70100 Karaman Merkez/Karaman",
  hours: "Pazartesi - Cuma: 09:00 - 18:00",
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: '1',
    title: 'Aile Hukuku',
    icon: 'people',
    slug: 'aile-hukuku',
    image: 'https://images.unsplash.com/photo-1591109039284-95962017376a?auto=format&fit=crop&q=80&w=800',
    description: 'Aile kurumunun toplumdaki kutsallığını ve hassasiyetini göz önünde bulundurarak, müvekkillerimize boşanma, nafaka ve velayet konularında hukuki destek sağlıyoruz.'
  },
  {
    id: '2',
    title: 'Ceza Hukuku',
    icon: 'gavel',
    slug: 'ceza-hukuku',
    image: 'https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?auto=format&fit=crop&q=80&w=800',
    description: 'Şüpheli, sanık veya mağdur sıfatıyla dahil olduğunuz tüm ceza soruşturma ve kovuşturma evrelerinde profesyonel savunma hizmeti sunmaktayız.'
  },
  {
    id: '3',
    title: 'Miras Hukuku',
    icon: 'history_edu',
    slug: 'miras-hukuku',
    image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=800',
    description: 'Veraset ilamı, vasiyetname düzenlenmesi ve miras paylaşımı ihtilaflarında hak kayıplarının önlenmesi adına yanınızdayız.'
  },
  {
    id: '4',
    title: 'Tazminat Hukuku',
    icon: 'account_balance_wallet',
    slug: 'tazminat-hukuku',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
    description: 'Trafik kazaları, iş kazaları ve malpraktis vakalarından kaynaklanan maddi ve manevi tazminat taleplerinizi yönetiyoruz.'
  },
  {
    id: '5',
    title: 'Gayrimenkul Hukuku',
    icon: 'apartment',
    slug: 'gayrimenkul-hukuku',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
    description: 'Tapu iptal tescil, ortaklığın giderilmesi ve kira hukuku alanlarında çözüm odaklı danışmanlık sağlıyoruz.'
  },
  {
    id: '6',
    title: 'Sigorta Hukuku',
    icon: 'verified_user',
    slug: 'sigorta-hukuku',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
    description: 'Sigorta poliçelerinden kaynaklanan rücu ve tazminat davalarında şirketlere ve şahıslara destek vermekteyiz.'
  }
];

export const MOCK_BLOGS: BlogPost[] = [
  {
    id: '1',
    title: '2024 Yılı Vergi Güncellemeleri',
    author: 'Murat Koca',
    category: 'Ticaret Hukuku',
    date: 'Ekim 24, 2023',
    status: 'Published',
    image: 'https://picsum.photos/id/101/400/250'
  },
  {
    id: '2',
    title: 'Aile Mahkemeleri Prosedür Rehberi',
    author: 'Murat Koca',
    category: 'Aile Hukuku',
    date: 'Ekim 20, 2023',
    status: 'Draft',
    image: 'https://picsum.photos/id/102/400/250'
  }
];
