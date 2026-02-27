const mongoose = require('mongoose');
const dotenv = require('dotenv');
const slugify = require('slugify');
const PracticeArea = require('../models/PracticeArea');
const connectDB = require('../config/db');
const path = require('path');

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

const services = [
    {
        title: "Aile Hukuku",
        description: "Aile kurumunun toplumdaki kutsallığını ve hassasiyetini göz önünde bulundurarak, müvekkillerimize boşanma, nafaka ve velayet konularında hukuki destek sağlıyoruz.",
        icon: "people", // material icon
        image: "/uploads/practices/aile.jpg",
        content: `
            <h3>Hizmet Kapsamı</h3>
            <ul>
                <li>Anlaşmalı ve Çekişmeli Boşanma Davaları</li>
                <li>Velayet ve Nafaka Davaları</li>
                <li>Mal Rejiminin Tasfiyesi</li>
                <li>Aile İçi Şiddet ve Koruma Tedbirleri</li>
                <li>Soybağı Davaları</li>
            </ul>
        `
    },
    {
        title: "Ceza Hukuku",
        description: "Şüpheli, sanık veya mağdur sıfatıyla dahil olduğunuz tüm ceza soruşturma ve kovuşturma evrelerinde profesyonel savunma hizmeti sunmaktayız.",
        icon: "gavel",
        image: "/uploads/practices/ceza.jpg",
        content: `
            <h3>Hizmet Kapsamı</h3>
            <ul>
                <li>Ağır Ceza Davaları</li>
                <li>Asliye Ceza Davaları</li>
                <li>Soruşturma Sürecinde Hukuki Destek</li>
                <li>Tutukluluğa İtiraz</li>
                <li>İnfaz Hukuku</li>
            </ul>
        `
    },
    {
        title: "Miras Hukuku",
        description: "Veraset ilamı, vasiyetname düzenlenmesi ve miras paylaşımı ihtilaflarında hak kayıplarının önlenmesi adına yanınızdayız.",
        icon: "history_edu",
        image: "/uploads/practices/miras.jpg",
        content: `
            <h3>Hizmet Kapsamı</h3>
            <ul>
                <li>Veraset İlamı Alınması</li>
                <li>Miras Taksim Sözleşmeleri</li>
                <li>Muris Muvazaası (Mirasçılardan Mal Kaçırma) Davaları</li>
                <li>Vasiyetname Düzenlenmesi ve İptali</li>
                <li>Tenkis Davaları</li>
            </ul>
        `
    },
    {
        title: "Tazminat Hukuku",
        description: "Trafik kazaları, iş kazaları ve malpraktis vakalarından kaynaklanan maddi ve manevi tazminat taleplerinizi yönetiyoruz.",
        icon: "account_balance_wallet",
        image: "/uploads/practices/tazminat.jpg",
        content: `
            <h3>Hizmet Kapsamı</h3>
            <ul>
                <li>Trafik Kazası Tazminatları</li>
                <li>İş Kazası Tazminatları</li>
                <li>Maddi ve Manevi Tazminat Davaları</li>
                <li>Destekten Yoksun Kalma Tazminatı</li>
                <li>Haksız Fiil Tazminatları</li>
            </ul>
        `
    },
    {
        title: "Gayrimenkul Hukuku",
        description: "Tapu iptal tescil, ortaklığın giderilmesi ve kira hukuku alanlarında çözüm odaklı danışmanlık sağlıyoruz.",
        icon: "apartment",
        image: "/uploads/practices/gayrimenkul.jpg",
        content: `
            <h3>Hizmet Kapsamı</h3>
            <ul>
                <li>Tapu İptal ve Tescil Davaları</li>
                <li>Ortaklığın Giderilmesi (İzale-i Şuyu)</li>
                <li>Kira Tespit ve Tahliye Davaları</li>
                <li>Kat Mülkiyeti Uyuşmazlıkları</li>
                <li>Kamulaştırma Davaları</li>
            </ul>
        `
    },
    {
        title: "Sigorta Hukuku",
        description: "Sigorta poliçelerinden kaynaklanan rücu ve tazminat davalarında şirketlere ve şahıslara destek vermekteyiz.",
        icon: "verified_user",
        image: "/uploads/practices/sigorta.jpg",
        content: `
            <h3>Hizmet Kapsamı</h3>
            <ul>
                <li>Trafik Sigortası Değer Kaybı</li>
                <li>Kasko Sigortası Uyuşmazlıkları</li>
                <li>Hayat ve Sağlık Sigortası Davaları</li>
                <li>Sigorta Tahkim Komisyonu Başvuruları</li>
                <li>Rücu Davaları</li>
            </ul>
        `
    }
];

const seedServices = async () => {
    try {
        await connectDB();
        console.log('MongoDB Connected via Seed Script');

        // Clear existing data
        await PracticeArea.deleteMany({});
        console.log('Old practice areas removed');

        const practiceAreas = services.map(service => {
            return {
                title: service.title,
                slug: slugify(service.title, { lower: true, strict: true }),
                description: service.description,
                content: service.content,
                icon: service.icon,
                image: service.image
            };
        });

        await PracticeArea.insertMany(practiceAreas);
        console.log('New services seeded successfully with images');

        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedServices();
