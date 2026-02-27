const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.json({ department: 'Admin', status: 'ok' }));

module.exports = router;
