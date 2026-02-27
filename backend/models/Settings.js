const mongoose = require('mongoose');

const SettingsSchema = new mongoose.Schema({
    title: { type: String, default: 'Koca Hukuk Bürosu' },
    logo: { type: String, default: '' },
    phone1: { type: String, default: '' },
    phone2: { type: String, default: '' },
    email: { type: String, default: '' },
    address: { type: String, default: '' },
    socialFacebook: { type: String, default: '' },
    socialInstagram: { type: String, default: '' },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Settings', SettingsSchema);
