const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

const connectDB = require('../config/db');

const resetPassword = async () => {
    try {
        console.log('Connecting to database...');
        // Modify connectDB slightly for script usage if needed, or just rely on it connecting
        // db.js exports a function that connects.
        await connectDB();

        const username = 'admin';
        const newPassword = 'admin123';
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        console.log(`Searching for user: ${username}`);
        let user = await User.findOne({ username });

        if (user) {
            console.log('User found. Updating password...');
            user.password = hashedPassword;
            await user.save();
            console.log('Admin password reset successfully to: admin123');
        } else {
            console.log('User not found. Creating new admin user...');
            await User.create({ username, password: hashedPassword });
            console.log('Admin user created with password: admin123');
        }

        console.log('Done.');
        process.exit(0);
    } catch (err) {
        console.error('Error resetting password:', err);
        process.exit(1);
    }
};

resetPassword();
