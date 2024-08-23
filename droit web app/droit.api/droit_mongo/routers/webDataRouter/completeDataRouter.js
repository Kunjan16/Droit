import { Router } from 'express';
const router = Router();
import { getAllData } from '../../controllers/webDataControllers/combinedDataController.js';

// API to fetch all data from multiple collections
router.get('/fetch-all-data', getAllData);

export default router;
