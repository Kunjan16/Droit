import { Router } from 'express';

const router = Router();
import healthFormController from '../controllers/healthFormController.js';

router.post('/submitHealthForm', healthFormController.addHealthForm);

export default router;
