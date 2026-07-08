const express = require('express');
const router = express.Router();
const { shortenUrl, getAllUrls, deleteUrl } = require('../controllers/urlController');

// All routes here are mounted under /api in server.js
router.post('/shorten', shortenUrl);
router.get('/urls', getAllUrls);
router.delete('/urls/:id', deleteUrl);

module.exports = router;
