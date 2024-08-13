const express = require('express');
const router = express.Router();
const homePageController = require('../../controllers/webDataControllers/homePageDataController');

router.post('/homepagedata', homePageController.createHomePageData);
router.get('/homepagedata', homePageController.getAllHomePageData);
router.get('/homepagedata/:id', homePageController.getHomePageDataById);
router.put('/homepagedata/:id', homePageController.updateHomePageDataById);
router.delete('/homepagedata/:id', homePageController.deleteHomePageDataById);

module.exports = router;
