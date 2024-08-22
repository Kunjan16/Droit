import { Router } from 'express';
const router = Router();
import { createHomePageData, getAllHomePageData, getHomePageDataById, updateHomePageDataById, deleteHomePageDataById } from '../../controllers/webDataControllers/homePageDataController.js';

router.post('/homepagedata', createHomePageData);
router.get('/homepagedata', getAllHomePageData);
router.get('/homepagedata/:id', getHomePageDataById);
router.put('/homepagedata/:id', updateHomePageDataById);
router.delete('/homepagedata/:id', deleteHomePageDataById);

export default router;
