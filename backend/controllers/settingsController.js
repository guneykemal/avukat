
const Settings = require('../models/Settings');

exports.getSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = await Settings.create({});
        }
        res.json(settings);
    } catch (error) {
        res.status(500).json({ error: 'Settings error' });
    }
};

exports.updateSettings = async (req, res) => {
    try {
        const updateData = { ...req.body };

        if (req.file) {
            // If a file was uploaded, set the logo path
            // Assuming static files are served from /uploads
            // You might need to adjust the path based on your static file serving setup
            updateData.logo = `/uploads/${req.file.filename}`;
        }

        const settings = await Settings.findOneAndUpdate({}, updateData, { new: true, upsert: true });
        res.json(settings);
    } catch (error) {
        console.error("Settings update error:", error);
        res.status(500).json({ error: 'Settings update error' });
    }
};
