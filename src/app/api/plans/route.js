import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Plan from '@/models/Plan';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();
    
    // Fetch only active plans, sorted by price ascending
    const plans = await Plan.find({ isActive: true }).sort({ price: 1 }).lean();
    
    return NextResponse.json({ success: true, plans }, { status: 200 });
  } catch (error) {
    console.error('Error fetching plans:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch subscription plans' }, { status: 500 });
  }
}
