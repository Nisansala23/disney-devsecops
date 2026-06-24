const express = require('express');
const router = express.Router();

// Health check endpoint — used by Kubernetes liveness/readiness probes
router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'api-service',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Prometheus metrics endpoint (basic)
router.get('/metrics', (req, res) => {
  res.set('Content-Type', 'text/plain');
  res.send(`
# HELP api_service_up API service availability
# TYPE api_service_up gauge
api_service_up 1

# HELP api_service_uptime_seconds Total uptime in seconds
# TYPE api_service_uptime_seconds counter
api_service_uptime_seconds ${process.uptime()}
  `);
});

module.exports = router;
