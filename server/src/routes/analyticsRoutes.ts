import { Router } from 'express';
import { getSummary, getCallActivity, getRecentCalls } from '../controllers/analyticsController';

const router = Router();

router.get('/summary', getSummary);
router.get('/call-activity', getCallActivity);
router.get('/recent-calls', getRecentCalls);

export default router;
