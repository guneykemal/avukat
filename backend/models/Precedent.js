const mongoose = require('mongoose');

const PrecedentSchema = new mongoose.Schema({
    title: { type: String, required: true },
    summary: { type: String },
    content: { type: String, required: true },
    category: { type: String, default: 'Genel' },
    date: { type: Date, default: Date.now },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Precedent', PrecedentSchema);
