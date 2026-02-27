const mongoose = require('mongoose');

const PracticeAreaSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, unique: true, required: true },
    description: { type: String, required: true },
    content: { type: String, required: false }, // Detailed HTML content
    icon: { type: String, default: 'gavel' },
    image: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('PracticeArea', PracticeAreaSchema);
