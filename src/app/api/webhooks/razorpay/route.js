import { NextResponse } from 'next/server';
import crypto from 'crypto';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import Payment from '@/models/Payment';
import Subscription from '@/models/Subscription';
import Plan from '@/models/Plan';

export async function POST(req) {
  try {
    await connectDB();
    
    const rawBody = await req.text(); // Required for reliable webhook hashing
    const signature = req.headers.get('x-razorpay-signature');
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!signature || !secret) {
      return NextResponse.json({ error: 'Missing signature or secret' }, { status: 400 });
    }

    // Step 1: Verify webhook signature
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(rawBody)
      .digest('hex');

    if (expectedSignature !== signature) {
      return NextResponse.json({ error: 'Invalid Webhook Signature' }, { status: 400 });
    }

    const event = JSON.parse(rawBody);

    // Feature 5: Idempotent Webhook Integration
    if (event.event === 'payment.captured') {
      const paymentEntity = event.payload.payment.entity;
      const razorpayOrderId = paymentEntity.order_id;
      const transactionId = paymentEntity.id;

      // 1. Prevent duplicate processing
      const existingPayment = await Payment.findOne({ transactionId });
      if (existingPayment) {
        return NextResponse.json({ success: true, message: 'Already processed' }, { status: 200 });
      }

      // 2. Resolve missing contexts
      const order = await Order.findOne({ razorpayOrderId });
      if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
      
      const plan = await Plan.findById(order.planId);
      if (!plan) return NextResponse.json({ error: 'Plan not found' }, { status: 404 });

      // 3. Store Payment Record logically
      const newPayment = await Payment.create({
        userId: order.userId,
        planId: plan._id,
        amount: plan.price,
        paymentGateway: 'Razorpay',
        transactionId: transactionId,
        status: 'completed'
      });

      await Order.findByIdAndUpdate(order._id, { status: 'paid' });

      // 4. Create or Extend Subscription safely
      const existingSubscription = await Subscription.findOne({
         userId: order.userId,
         status: 'active',
         endDate: { $gt: new Date() }
      }).sort({ endDate: -1 });

      let finalStartDate = new Date();
      let finalEndDate = new Date();
      let finalDeleteAfter = new Date();

      if (existingSubscription) {
          finalStartDate = existingSubscription.startDate;
          finalEndDate = new Date(existingSubscription.endDate);
          finalEndDate.setDate(finalEndDate.getDate() + plan.durationDays);
          
          finalDeleteAfter = new Date(finalEndDate);
          finalDeleteAfter.setHours(finalDeleteAfter.getHours() + 24);

          existingSubscription.endDate = finalEndDate;
          existingSubscription.deleteAfter = finalDeleteAfter;
          existingSubscription.planId = plan._id; 
          existingSubscription.paymentId = newPayment._id;
          await existingSubscription.save();
      } else {
          finalEndDate.setDate(finalEndDate.getDate() + plan.durationDays);

          finalDeleteAfter = new Date(finalEndDate);
          finalDeleteAfter.setHours(finalDeleteAfter.getHours() + 24);

          await Subscription.create({
             userId: order.userId,
             planId: plan._id,
             status: 'active',
             startDate: finalStartDate,
             endDate: finalEndDate,
             deleteAfter: finalDeleteAfter,
             paymentId: newPayment._id
          });
      }
    } else if (event.event === 'payment.failed') {
      const paymentEntity = event.payload.payment.entity;
      await Order.findOneAndUpdate({ razorpayOrderId: paymentEntity.order_id }, { status: 'attempted' });
      // Can log to a Payment failure pipeline
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}
