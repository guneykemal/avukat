
try {
    require('express');
    console.log('express ok');
    require('mongoose');
    console.log('mongoose ok');
    require('cors');
    console.log('cors ok');
    require('jsonwebtoken');
    console.log('jwt ok');
    require('bcryptjs');
    console.log('bcryptjs ok');
    require('@google/genai');
    console.log('genai ok');
} catch (e) {
    console.error('Error loading module:', e.message);
}
