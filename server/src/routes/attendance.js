const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.json({ department: 'Attendance', status: 'ok' }));

module.exports = router;
