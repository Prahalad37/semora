const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.json({ department: 'Academics', status: 'ok' }));

module.exports = router;
