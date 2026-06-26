const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/download', async (req, res) => {
    const videoUrl = req.query.url;
    if (!videoUrl) return res.status(400).json({ error: "Url missing" });

    try {
        const response = await axios.get(`https://api.scraptik.com/v1/instagram/download?url=${encodeURIComponent(videoUrl)}`);
        if(response.data) {
            res.json({ success: true, video_url: response.data.video_url || response.data.url });
        } else {
            res.status(404).json({ error: "Video not found" });
        }
    } catch (err) {
        res.status(500).json({ error: "Server busy, try again" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
