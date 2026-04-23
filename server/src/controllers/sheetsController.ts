import { Request, Response } from 'express';
import axios from 'axios';
import { parse } from 'csv-parse/sync';
import Member, { IMember } from '../models/Member';

export const syncSheet = async (req: Request, res: Response): Promise<void> => {
  try {
    const { sheetUrl } = req.body;

    if (!sheetUrl) {
      res.status(400).json({ error: 'Spreadsheet URL is required' });
      return;
    }

    // Extract sheet ID from URL (e.g., https://docs.google.com/spreadsheets/d/1-gvFn8ppTbPnL-zoJTRYSunWPl-eevFx4-2Ym006eDE/edit)
    const match = sheetUrl.match(/\/d\/([a-zA-Z0-9-_]+)/);
    if (!match || !match[1]) {
      res.status(400).json({ error: 'Invalid Google Sheets URL' });
      return;
    }
    const sheetId = match[1];

    // Build the public CSV export URL
    const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=0`;

    // Fetch the CSV
    const response = await axios.get(csvUrl);
    const csvData = response.data;

    // Parse CSV — typed as Record<string, string>[]
    const records = parse(csvData, {
      columns: true,
      skip_empty_lines: true,
      trim: true
    }) as Record<string, string>[];

    let importedCount = 0;

    // Process each record and upsert to MongoDB
    for (const record of records) {
      const fullName = record['Full Name'];
      const phoneRaw = record['Phone Number'];
      const email = record['Email'] || record['Email Address'];
      const memberStatusRaw = record['Member Status'];
      const unit = record['Unit/Department'];

      if (!fullName || !phoneRaw) {
        continue; // Skip invalid rows
      }

      // Normalise phone — store as array
      const phoneArr = [phoneRaw.trim()];

      // Status mapping: TRUE/Active → Active, FALSE → Inactive
      let mappedStatus: IMember['memberStatus'] = 'Active';
      const statusUpper = (memberStatusRaw ?? '').toUpperCase();
      if (statusUpper === 'FALSE' || statusUpper === 'INACTIVE') mappedStatus = 'Inactive';
      else if (statusUpper === 'NEW') mappedStatus = 'New';
      else if (statusUpper === 'VISITOR') mappedStatus = 'Visitor';
      else if (statusUpper === 'BACKSLIDER') mappedStatus = 'Backslider';

      // Upsert into DB based on phone number
      await Member.findOneAndUpdate(
        { phone: phoneRaw.trim() },
        {
          $set: {
            fullName,
            email: email || undefined,
            memberStatus: mappedStatus,
            unit: unit || undefined,
            syncedAt: new Date(),
          },
          $addToSet: { 
            phone: phoneRaw.trim(),
            tags: 'Sheet Sync'
          },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      
      importedCount++;
    }

    res.status(200).json({ 
      success: true, 
      message: `Successfully synced ${importedCount} members.`,
      importedCount 
    });
  } catch (error: any) {
    console.error('Sheets sync error:', error);
    res.status(500).json({ error: 'Failed to sync sheet. Ensure the sheet is published or publicly viewable.' });
  }
};
