import { NextResponse } from 'next/server';
import crypto from 'crypto';
import connectDB from '@/lib/db';
import Plan from '@/models/Plan';
import Order from '@/models/Order';
import Payment from '@/models/Payment';
import Subscription from '@/models/Subscription';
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

    const { razorpay_payment_id, razorpay_order_id, razorpay_signature, planId } = await req.json();

    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature || !planId) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    // Step 1: Verify Razorpay signature securely
    const secret = process.env.RAZORPAY_KEY_SECRET;
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: 'Invalid Payment Signature' }, { status: 400 });
    }

    // Step 2 & Feature 13: Prevent duplicate payment processing (Idempotency)
    const existingPayment = await Payment.findOne({ transactionId: razorpay_payment_id });
    if (existingPayment) {
      return NextResponse.json({ error: 'Payment already processed' }, { status: 400 });
    }

    // Fetch Plan logic
    const plan = await Plan.findById(planId);
    if (!plan) {
      return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
    }

    // Step 3: Store Payment Record
    const newPayment = await Payment.create({
      userId: session.user.id,
      planId: plan._id,
      amount: plan.price,
      paymentGateway: 'Razorpay',
      transactionId: razorpay_payment_id,
      status: 'completed'
    });

    // Mark order as paid
    await Order.findOneAndUpdate(
       { razorpayOrderId: razorpay_order_id },
       { status: 'paid' }
    );

    // Step 4 & Feature 9: Create or Extend Subscription Record
    const existingSubscription = await Subscription.findOne({
       userId: session.user.id,
       status: 'active',
       endDate: { $gt: new Date() }
    }).sort({ endDate: -1 }); // Get latest

    let finalStartDate = new Date();
    let finalEndDate = new Date();
    let finalDeleteAfter = new Date();

    if (existingSubscription) {
        // Extend existing subscription
        finalStartDate = existingSubscription.startDate;
        finalEndDate = new Date(existingSubscription.endDate);
        finalEndDate.setDate(finalEndDate.getDate() + plan.durationDays);
       
        finalDeleteAfter = new Date(finalEndDate);
        finalDeleteAfter.setHours(finalDeleteAfter.getHours() + 24);

        // Update existing record rather than creating a duplicate
        existingSubscription.endDate = finalEndDate;
        existingSubscription.deleteAfter = finalDeleteAfter;
        existingSubscription.planId = plan._id; // Upgrade/Override to matching new plan access
        existingSubscription.paymentId = newPayment._id;
        await existingSubscription.save();
    } else {
        // Create new subscription
        finalEndDate.setDate(finalEndDate.getDate() + plan.durationDays);

        finalDeleteAfter = new Date(finalEndDate);
        finalDeleteAfter.setHours(finalDeleteAfter.getHours() + 24);

        await Subscription.create({
           userId: session.user.id,
           planId: plan._id,
           status: 'active',
           startDate: finalStartDate,
           endDate: finalEndDate,
           deleteAfter: finalDeleteAfter,
           paymentId: newPayment._id
        });
    }

    return NextResponse.json({ success: true, message: 'Subscription successfully activated' }, { status: 200 });

  } catch (error) {
    console.error('Payment verification failed:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
