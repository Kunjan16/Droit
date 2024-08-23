import { Router } from 'express';

const router = Router();


import queryController from '../controllers/userQueryController.js';

router.post('/uploadQuery',queryController.addUserQuery);

export default router;