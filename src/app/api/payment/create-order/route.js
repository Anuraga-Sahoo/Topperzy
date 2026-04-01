import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Plan from '@/models/Plan';
import Order from '@/models/Order';
import Razorpay from 'razorpay';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(req) {
  try {
    await connectDB();
    
    // Feature 11: Secure API Route Protection
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { planId } = body;
    
    if (!planId) {
      return NextResponse.json({ error: 'Plan ID is required' }, { status: 400 });
    }

    // Step 1 & 2 & 3: Fetch and validate active plan
    const plan = await Plan.findById(planId);
    if (!plan || !plan.isActive) {
      return NextResponse.json({ error: 'Selected plan is invalid or inactive' }, { status: 400 });
    }

    // Step 4: Create Razorpay Order
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    // Razorpay expects amount in smallest currency unit (paisa for INR)
    const amountInPaisa = Math.round(plan.price * 100);

    const rzpOrder = await razorpay.orders.create({
      amount: amountInPaisa,
      currency: "INR",
      receipt: `rcpt_${Date.now().toString()}_${session.user.id.substring(0, 5)}`
    });

    // Step 5: Store order in database securely mapping tracking ID
    await Order.create({
      userId: session.user.id,
      planId: plan._id,
      amount: plan.price,
      currency: "INR",
      razorpayOrderId: rzpOrder.id,
      status: 'created'
    });

    return NextResponse.json({
      success: true,
      orderId: rzpOrder.id,
      amount: amountInPaisa,
      currency: "INR",
      razorpayKeyId: process.env.RAZORPAY_KEY_ID
    }, { status: 200 });

  } catch (error) {
    console.error('Error creating razorpay order:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
