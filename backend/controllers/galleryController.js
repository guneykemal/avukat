const Gallery = require('../models/Gallery');
const fs = require('fs');
const path = require('path');

exports.getAllPhotos = async (req, res) => {
    try {
        const photos = await Gallery.find().sort({ createdAt: -1 });
        res.json(photos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addPhoto = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Lütfen bir resim yükleyin.' });
        }

        const { title, category, description, tags } = req.body;
        const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;

        const newPhoto = new Gallery({
            title,
            imageUrl,
            category,
            description,
            tags: tags ? tags.split(',') : []
        });

        await newPhoto.save();
        res.status(201).json(newPhoto);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deletePhoto = async (req, res) => {
    try {
        const photo = await Gallery.findById(req.params.id);
        if (!photo) return res.status(404).json({ message: 'Resim bulunamadı.' });

        // Try to delete file from uploads folder
        const filename = photo.imageUrl.split('/uploads/')[1];
        if (filename) {
            const filePath = path.join(__dirname, '../uploads', filename);
            fs.unlink(filePath, (err) => {
                if (err) console.error('Dosya silinirken hata:', err);
            });
        }

        await Gallery.findByIdAndDelete(req.params.id);
        res.json({ message: 'Resim başarıyla silindi.' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
