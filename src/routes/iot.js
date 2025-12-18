const express = require('express');
const router = express.Router();
const iotService = require('../services/iotService');

// GET /api/iot/sensors/:id
// Get real-time sensor data
router.get('/sensors/:id', async (req, res) => {
    try {
        const sensorId = req.params.id;
        const data = await iotService.getSensorData(sensorId);

        res.json({ success: true, data });
    } catch (error) {
        console.error('IoT Service Error:', error);
        res.status(500).json({ success: false, message: 'Sensor Data Unavailable' });
    }
});

module.exports = router;
