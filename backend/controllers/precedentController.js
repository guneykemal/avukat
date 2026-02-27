
const Precedent = require('../models/Precedent');

exports.getAllPrecedents = async (req, res) => {
    try {
        const precedents = await Precedent.find().sort({ date: -1 });
        res.json(precedents);
    } catch (error) {
        res.status(500).json({ error: 'Precedents error' });
    }
};

exports.createPrecedent = async (req, res) => {
    try {
        const newPrecedent = new Precedent(req.body);
        await newPrecedent.save();
        res.json(newPrecedent);
    } catch (error) {
        res.status(500).json({ error: 'Create Precedent error' });
    }
};

exports.updatePrecedent = async (req, res) => {
    try {
        const updatedPrecedent = await Precedent.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedPrecedent);
    } catch (error) {
        res.status(500).json({ error: 'Update Precedent error' });
    }
};

exports.deletePrecedent = async (req, res) => {
    try {
        await Precedent.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Delete Precedent error' });
    }
};
