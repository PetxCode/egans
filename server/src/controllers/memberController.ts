import { Request, Response } from 'express';
import Member from '../models/Member';

// GET /api/members - list all members with optional filters
export const getMembers = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, unit, search, page = 1, limit = 50 } = req.query;

    const query: any = {};
    if (status) query.memberStatus = status;
    if (unit) query.unit = unit;
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [members, total] = await Promise.all([
      Member.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Member.countDocuments(query),
    ]);

    res.json({ members, total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch members' });
  }
};

// GET /api/members/:id - get single member
export const getMemberById = async (req: Request, res: Response): Promise<void> => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      res.status(404).json({ error: 'Member not found' });
      return;
    }
    res.json(member);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch member' });
  }
};

// POST /api/members - create a new member
export const createMember = async (req: Request, res: Response): Promise<void> => {
  try {
    const member = await Member.create(req.body);
    res.status(201).json(member);
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Failed to create member' });
  }
};

// PUT /api/members/:id - update a member
export const updateMember = async (req: Request, res: Response): Promise<void> => {
  try {
    const member = await Member.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!member) {
      res.status(404).json({ error: 'Member not found' });
      return;
    }
    res.json(member);
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Failed to update member' });
  }
};

// DELETE /api/members/:id - delete a member
export const deleteMember = async (req: Request, res: Response): Promise<void> => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);
    if (!member) {
      res.status(404).json({ error: 'Member not found' });
      return;
    }
    res.json({ message: 'Member deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete member' });
  }
};
