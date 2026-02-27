
const Contact = require('../models/Contact');

exports.submitContactForm = async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;
        const newContact = new Contact({ name, email, phone, message });
        await newContact.save();
        res.json({ success: true, message: "Mesajınız başarıyla alındı." });
    } catch (error) {
        console.error('Contact Error:', error);
        res.status(500).json({ error: 'Mesaj kaydedilirken bir hata oluştu.' });
    }
};

exports.getMessages = async (req, res) => {
    try {
        const messages = await Contact.find().sort({ createdAt: -1 }).limit(5);
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: 'Messages error' });
    }
};

exports.getStats = async (req, res) => {
    try {
        const Post = require('../models/Post');
        const Gallery = require('../models/Gallery');
        const PracticeArea = require('../models/PracticeArea');

        const totalMessages = await Contact.countDocuments();
        const unreadMessages = await Contact.countDocuments({ isRead: false });
        const totalPosts = await Post.countDocuments();
        const totalPhotos = await Gallery.countDocuments();
        const totalPracticeAreas = await PracticeArea.countDocuments();

        res.json({
            totalPhotos,
            totalPracticeAreas,
            unreadMessages,
            totalPosts
        });
    } catch (error) {
        console.error('Stats error:', error);
        res.status(500).json({ error: 'Stats error' });
    }
};
