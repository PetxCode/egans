import { Router } from 'express';
import { syncSheet } from '../controllers/sheetsController';

const router = Router();

router.post('/sync', syncSheet);

export default router;
