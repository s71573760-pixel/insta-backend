const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 10000;

// Solid CORS configuration jo sab kuch allow karega
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Test Route dekhne ke liye ki server sahi se chal raha hai ya nahi
app.get('/', (req, res) => {
    res.send('Insta-Downloader Backend is Running Perfectly!');
});

// Main Download API Route
app.post('/api/download', async (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ success: false, message: 'Instagram link is required!' });
    }

    try {
        console.log("Fetching data for URL:", url);
        
        // RapidAPI ya jo bhi Instagram API tum use kar rahe ho, uska setup yahan aayega
        // Abhi ke liye ye dummy response hai test karne ke liye
        res.json({
            success: true,
            video_url: "https://www.w3schools.com/html/mov_bbb.mp4" // Test video link
        });

    } catch (error) {
        console.error("Backend Error:", error.message);
        res.status(500).json({ success: false, message: 'Server busy hai, thodi der baad try karo!' });
    }
});

app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});
