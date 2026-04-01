import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Subscription from '@/models/Subscription';
import Plan from '@/models/Plan';

export async function GET(req) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Fetch the latest active subscription for the dashboard panel
    const subscription = await Subscription.findOne({
      userId: session.user.id,
      status: 'active'
    })
    .sort({ endDate: -1 })
    .populate('planId', 'name features price')
    .lean();

    if (!subscription) {
      return NextResponse.json({ 
        hasSubscription: false, 
        message: 'No active subscription found' 
      }, { status: 200 });
    }

    const currentDate = new Date();
    const endDate = new Date(subscription.endDate);
    const isExpired = endDate < currentDate;
    
    // Remaining Days Calculation
    const remainingTime = endDate.getTime() - currentDate.getTime();
    const remainingDays = Math.ceil(remainingTime / (1000 * 3600 * 24));

    return NextResponse.json({
      hasSubscription: true,
      subscription: {
        _id: subscription._id,
        status: isExpired ? 'expired' : 'active',
        startDate: subscription.startDate,
        endDate: subscription.endDate,
        planName: subscription.planId ? subscription.planId.name : 'Unknown Plan',
        remainingDays: isExpired ? 0 : remainingDays
      }
    }, { status: 200 });

  } catch (error) {
    console.error('Error fetching subscription:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
