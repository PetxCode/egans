import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Member from './models/Member';
import Campaign from './models/Campaign';
import CallLog from './models/CallLog';
import { connectDB } from './config/db';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await Member.deleteMany();
    await Campaign.deleteMany();
    await CallLog.deleteMany();

    console.log('Seeding Members...');
    const members = [
      {
        memberId: 'AGC-10001',
        fullName: 'Chinedu Okeke',
        phone: ['+2348012345678'],
        email: 'chinedu.o@example.com',
        gender: 'Male',
        memberStatus: 'Active',
        unit: 'Choir',
        cell: 'Grace Cell',
        zone: 'Mainland',
        address: '12 Yaba Road, Lagos',
        tags: ['Praise Team'],
        notes: 'Very active in rehearsals.',
        lastContactDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
      },
      {
        memberId: 'AGC-10002',
        fullName: 'Amaka Chukwu',
        phone: ['+2348087654321'],
        email: 'amaka.c@example.com',
        gender: 'Female',
        memberStatus: 'Inactive',
        unit: 'Ushering',
        cell: 'Peace Cell',
        zone: 'Island',
        address: '45 Lekki Phase 1, Lagos',
        tags: ['Needs Follow-up'],
        notes: 'Has not attended in 3 months due to work travel.',
        lastContactDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // 90 days ago
      },
      {
        memberId: 'AGC-10003',
        fullName: 'Tunde Bakare',
        phone: ['+2348123456789'],
        email: 'tunde.b@example.com',
        gender: 'Male',
        memberStatus: 'Visitor',
        unit: '',
        cell: '',
        zone: 'Mainland',
        address: '7 Surulere Ave, Lagos',
        tags: ['First Timer'],
        notes: 'Visited last Sunday. Promised to return.',
        lastContactDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      },
      {
        memberId: 'AGC-10004',
        fullName: 'Ngozi Eze',
        phone: ['+2347011223344'],
        email: 'ngozi.e@example.com',
        gender: 'Female',
        memberStatus: 'Backslider',
        unit: 'Media',
        cell: 'Joy Cell',
        zone: 'Island',
        address: '10 Victoria Island, Lagos',
        tags: ['Past Exco'],
        notes: 'Used to lead the media team. Needs urgent pastoral care.',
        lastContactDate: new Date(Date.now() - 150 * 24 * 60 * 60 * 1000), // 150 days ago
      },
      {
        memberId: 'AGC-10005',
        fullName: 'Oluwaseun Adeyemi',
        phone: ['+2348055555555'],
        email: 'seun.a@example.com',
        gender: 'Male',
        memberStatus: 'New',
        unit: 'Protocol',
        cell: 'Faith Cell',
        zone: 'Mainland',
        address: '22 Ikeja GRA, Lagos',
        tags: ['Foundation Class'],
        notes: 'Currently taking foundation class.',
        lastContactDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 14 days ago
      }
    ];

    const createdMembers = await Member.create(members);
    console.log(`Added ${createdMembers.length} members.`);

    console.log('Seeding Campaigns...');
    const campaigns = [
      {
        name: 'Operation Back to Fold',
        type: 'Backslider Outreach',
        status: 'Active',
        targetAudience: {
          filters: { status: 'Backslider' },
          memberIds: [createdMembers[3]._id],
          count: 1
        },
        script: {
          voiceGender: 'Female',
          accent: 'Nigerian',
          language: 'English-NG'
        },
        schedule: {
          startDate: new Date(),
          timeWindows: [{ from: '16:00', to: '19:00' }],
          daysOfWeek: [1, 2, 3, 4, 5],
          timezone: 'Africa/Lagos'
        },
        stats: {
          totalCalls: 50,
          answered: 20,
          voicemail: 15,
          failed: 5,
          callbacks: 10
        }
      },
      {
        name: 'Sunday Invitation',
        type: 'Invitation',
        status: 'Completed',
        targetAudience: {
          filters: { status: 'Visitor' },
          memberIds: [createdMembers[2]._id],
          count: 1
        },
        script: {
          voiceGender: 'Male',
          accent: 'Nigerian',
          language: 'English-NG'
        },
        schedule: {
          startDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
          timeWindows: [{ from: '10:00', to: '14:00' }],
          daysOfWeek: [5, 6],
          timezone: 'Africa/Lagos'
        },
        stats: {
          totalCalls: 100,
          answered: 60,
          voicemail: 30,
          failed: 5,
          callbacks: 5
        }
      }
    ];

    const createdCampaigns = await Campaign.create(campaigns);
    console.log(`Added ${createdCampaigns.length} campaigns.`);

    console.log('Seeding Call Logs...');
    const callLogs = [
      {
        callId: 'CALL-1A2B3C',
        memberId: createdMembers[3]._id, // Ngozi
        campaignId: createdCampaigns[0]._id, // Operation Back to Fold
        callType: 'Manual',
        status: 'Completed',
        direction: 'Outbound',
        duration: 125, // seconds
        voiceGender: 'Female',
        scriptUsed: 'Hello Sister Ngozi, this is Chiamaka from Antigravity Church...',
        transcript: 'Hello Sister Ngozi... (Audio transcript)... Yes, I will try to come this Sunday.',
        memberResponse: 'Said she will try to attend this Sunday.',
        outcome: 'Positive',
        startedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        endedAt: new Date(Date.now() - 2 * 60 * 60 * 1000 + 125000),
      },
      {
        callId: 'CALL-4D5E6F',
        memberId: createdMembers[1]._id, // Amaka
        callType: 'Follow-up',
        status: 'Voicemail',
        direction: 'Outbound',
        duration: 35,
        voiceGender: 'Male',
        outcome: 'No Response',
        startedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
        endedAt: new Date(Date.now() - 24 * 60 * 60 * 1000 + 35000),
      }
    ];

    const createdCallLogs = await CallLog.create(callLogs);
    console.log(`Added ${createdCallLogs.length} call logs.`);

    // Update Members with CallLog history
    await Member.findByIdAndUpdate(createdMembers[3]._id, { $push: { callHistory: createdCallLogs[0]._id } });
    await Member.findByIdAndUpdate(createdMembers[1]._id, { $push: { callHistory: createdCallLogs[1]._id } });

    console.log('Seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
