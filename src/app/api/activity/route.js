import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Activity from '@/models/Activity';

export async function POST(req) {
  try {
    await connectDB();
    const { userId, score } = await req.json();

    if (!userId || !score) {
      return NextResponse.json({ error: 'userId and score are required' }, { status: 400 });
    }

    // Format today's date in YYYY-MM-DD based on server time or timezone (using UTC for consistency)
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

    // Upsert the activity record for today
    const updatedActivity = await Activity.findOneAndUpdate(
      { userId, date: dateStr },
      { 
        $inc: { activityScore: score },
        $setOnInsert: { createdAt: new Date() } 
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    return NextResponse.json({ success: true, activity: updatedActivity }, { status: 200 });

  } catch (error) {
    console.error('Error logging activity:', error);
    return NextResponse.json({ error: 'Failed to record activity' }, { status: 500 });
  }
}
