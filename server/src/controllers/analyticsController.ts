import { Request, Response } from 'express';
import Member from '../models/Member';
import Campaign from '../models/Campaign';
import CallLog from '../models/CallLog';

// GET /api/analytics/summary - dashboard KPI stats
export const getSummary = async (_req: Request, res: Response): Promise<void> => {
  try {
    const [totalMembers, activeCampaigns, callsToday, callLogs] = await Promise.all([
      Member.countDocuments(),
      Campaign.countDocuments({ status: 'Active' }),
      CallLog.countDocuments({
        createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) },
      }),
      CallLog.find({
        createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) },
      }),
    ]);

    const answered = callLogs.filter((c) => c.status === 'Completed').length;
    const responseRate =
      callLogs.length > 0 ? Math.round((answered / callLogs.length) * 100) : 0;

    res.json({
      totalMembers,
      activeCampaigns,
      callsToday,
      responseRate: `${responseRate}%`,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analytics summary' });
  }
};

// GET /api/analytics/call-activity - call volume by hour for today
export const getCallActivity = async (_req: Request, res: Response): Promise<void> => {
  try {
    const startOfDay = new Date(new Date().setHours(0, 0, 0, 0));

    const logs = await CallLog.find({ createdAt: { $gte: startOfDay } });

    // Group into hourly buckets
    const buckets: Record<string, { time: string; answered: number; noAnswer: number; voicemail: number }> = {};

    logs.forEach((log) => {
      const hour = new Date(log.createdAt!).getHours();
      const label = `${String(hour).padStart(2, '0')}:00`;
      if (!buckets[label]) buckets[label] = { time: label, answered: 0, noAnswer: 0, voicemail: 0 };

      if (log.status === 'Completed') buckets[label].answered++;
      else if (log.status === 'No Answer') buckets[label].noAnswer++;
      else if (log.status === 'Voicemail') buckets[label].voicemail++;
    });

    const data = Object.values(buckets).sort((a, b) => a.time.localeCompare(b.time));

    // Return sensible fallback if no logs today
    if (data.length === 0) {
      res.json([
        { time: '09:00', answered: 0, noAnswer: 0, voicemail: 0 },
        { time: '12:00', answered: 0, noAnswer: 0, voicemail: 0 },
      ]);
      return;
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch call activity' });
  }
};

// GET /api/analytics/recent-calls - last 10 calls with member info
export const getRecentCalls = async (_req: Request, res: Response): Promise<void> => {
  try {
    const recentCalls = await CallLog.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('memberId', 'name phone')
      .populate('campaignId', 'name');

    res.json(recentCalls);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch recent calls' });
  }
};
