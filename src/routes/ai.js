const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

// POST /api/ai/diagnose
// Analyze an uploaded plant image
router.post('/diagnose', async (req, res) => {
    try {
        // In a real app, we would process req.file
        const imageUrl = req.body.imageUrl || 'sample-image.jpg';

        const result = await aiService.analyzeCropImage(imageUrl);

        res.json(result);
    } catch (error) {
        console.error('AI Service Error:', error);
        res.status(500).json({ success: false, message: 'AI Analysis Failed' });
    }
});

module.exports = router;
