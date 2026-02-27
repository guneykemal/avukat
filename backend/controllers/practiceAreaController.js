const PracticeArea = require('../models/PracticeArea');
const slugify = require('slugify');

exports.getAllPracticeAreas = async (req, res) => {
    try {
        const areas = await PracticeArea.find().sort({ createdAt: 1 });
        res.json(areas);
    } catch (error) {
        res.status(500).json({ error: 'Practice Areas error' });
    }
};

exports.getPracticeAreaBySlug = async (req, res) => {
    try {
        const area = await PracticeArea.findOne({ slug: req.params.slug });
        if (!area) return res.status(404).json({ error: 'Hizmet bulunamadı' });
        res.json(area);
    } catch (error) {
        res.status(500).json({ error: 'Get detail error' });
    }
};

exports.createPracticeArea = async (req, res) => {
    try {
        const { title, description, content, icon } = req.body;
        let image = req.body.image;

        if (req.file) {
            image = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        const slug = slugify(title, { lower: true, strict: true, locale: 'tr' });

        const newArea = new PracticeArea({
            title,
            slug,
            description,
            content,
            icon,
            image
        });
        await newArea.save();
        res.json(newArea);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Create practice area error' });
    }
};

exports.updatePracticeArea = async (req, res) => {
    try {
        const { title } = req.body;
        if (title) {
            req.body.slug = slugify(title, { lower: true, strict: true, locale: 'tr' });
        }

        if (req.file) {
            req.body.image = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        const updatedArea = await PracticeArea.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedArea);
    } catch (error) {
        res.status(500).json({ error: 'Update practice area error' });
    }
};

exports.deletePracticeArea = async (req, res) => {
    try {
        await PracticeArea.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Delete practice area error' });
    }
};
