const router = require('express').Router();

const queryController = require('../controllers/userQueryController');

router.post('/uploadQuery',queryController.addUserQuery);

module.exports = router;