
const FAQ = require('../models/FAQ');

exports.getAllFAQs = async (req, res) => {
    try {
        const faqs = await FAQ.find().sort({ order: 1 });
        res.json(faqs);
    } catch (error) {
        res.status(500).json({ error: 'FAQ error' });
    }
};

exports.createFAQ = async (req, res) => {
    try {
        const newFAQ = new FAQ(req.body);
        await newFAQ.save();
        res.json(newFAQ);
    } catch (error) {
        res.status(500).json({ error: 'Create FAQ error' });
    }
};

exports.updateFAQ = async (req, res) => {
    try {
        const updatedFAQ = await FAQ.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedFAQ);
    } catch (error) {
        res.status(500).json({ error: 'Update FAQ error' });
    }
};

exports.deleteFAQ = async (req, res) => {
    try {
        await FAQ.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Delete FAQ error' });
    }
};
