import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Activity from '@/models/Activity';

export async function GET(req, { params }) {
  try {
    await connectDB();
    const { userId } = await params;

    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 });
    }

    // Determine the date string for 365 days ago
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 365);
    const year = pastDate.getFullYear();
    const month = String(pastDate.getMonth() + 1).padStart(2, '0');
    const day = String(pastDate.getDate()).padStart(2, '0');
    const pastDateStr = `${year}-${month}-${day}`;

    // Fetch activities for the user, only past 365 days, sorted ascending
    const activities = await Activity.find({
      userId,
      date: { $gte: pastDateStr }
    })
    .sort({ date: 1 })
    .lean();

    // Map output to simplify for the frontend
    const heatmapData = activities.map(act => ({
      date: act.date,
      count: act.activityScore,
    }));

    // Cache the response via standard Next.js response headers (revalidate 86400 = 1 day)
    return NextResponse.json({ success: true, data: heatmapData }, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200',
      },
    });

  } catch (error) {
    console.error('Error fetching activities:', error);
    return NextResponse.json({ error: 'Failed to fetch activities' }, { status: 500 });
  }
}
