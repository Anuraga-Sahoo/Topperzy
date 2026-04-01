import connectDB from '@/lib/db';
import Subscription from '@/models/Subscription';

/**
 * FEATURE 8: Subscription Status Checker Utility
 * Checks if the user holds an active subscription protecting the premium access.
 * @param {string} userId - The NextAuth session user._id
 * @returns {boolean} - True if active subscription permits access
 */
export async function checkSubscriptionStatus(userId) {
  try {
    if (!userId) return false;
    
    await connectDB();
    
    const currentDate = new Date();

    // Fetch latest subscription mapped accurately
    const subscription = await Subscription.findOne({
      userId,
      status: 'active',
      endDate: { $gt: currentDate }
    }).sort({ endDate: -1 });

    if (subscription) {
      return true; // Subscription effectively grants payload
    }

    return false;

  } catch (error) {
    console.error("Error checking subscription status:", error);
    return false; // Fail securely disabling access automatically
  }
}
