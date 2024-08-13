const express = require('express');
const router = express.Router();
const multiFetchController = require('../../controllers/webDataControllers/combinedDataController');

// API to fetch all data from multiple collections
router.get('/fetch-all-data', multiFetchController.getAllData);

module.exports = router;
