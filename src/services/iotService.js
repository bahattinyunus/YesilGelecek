/**
 * IoT Sensor Service
 * Simulates real-time data ingestion from field sensors.
 */

exports.getSensorData = async (sensorId) => {
    // Simulate sensor reading delay
    await new Promise(resolve => setTimeout(resolve, 200));

    // Generate realistic sensor data
    return {
        sensorId: sensorId || 'SENS-001',
        timestamp: new Date(),
        readings: {
            soilMoisture: (Math.random() * (40 - 20) + 20).toFixed(1) + '%', // 20-40%
            temperature: (Math.random() * (30 - 18) + 18).toFixed(1) + '°C', // 18-30°C
            humidity: (Math.random() * (80 - 45) + 45).toFixed(1) + '%', // 45-80%
            phLevel: (Math.random() * (7.5 - 6.0) + 6.0).toFixed(1), // 6.0-7.5
            batteryLevel: '87%'
        },
        status: 'online'
    };
};
