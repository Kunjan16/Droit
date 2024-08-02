const router = require('express').Router();

const healthFormController = require('../controllers/healthFormController');


router.post('/submitHealthForm', healthFormController.addHealthForm);

module.exports = router;