const mongoose = require('mongoose');
const dotenv = require('dotenv');
const PracticeArea = require('../models/PracticeArea');
const connectDB = require('../config/db');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const checkServices = async () => {
    try {
        await connectDB();
        const areas = await PracticeArea.find({});
        console.log('Current Services in DB:');
        areas.forEach(a => console.log(`- ${a.title} (Slug: ${a.slug})`));
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkServices();
