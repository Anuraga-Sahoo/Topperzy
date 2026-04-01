import { format, differenceInDays } from 'date-fns';

const CACHE_KEY_PREFIX = 'activity_heatmap_';

// Calculate streaks from activity data
export const calculateStreaks = (activities) => {
  if (!activities || activities.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  // Sort dates descending
  const sortedDates = activities
    .map((a) => new Date(a.date))
    .sort((a, b) => b.getTime() - a.getTime());

  let currentStreak = 0;
  let longestStreak = 0;
  let currentRun = 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  // Check if first date is today or yesterday to continue current streak
  const firstDate = new Date(sortedDates[0]);
  firstDate.setHours(0, 0, 0, 0);

  let isCurrentStreakActive = 
    differenceInDays(today, firstDate) === 0 || differenceInDays(today, firstDate) === 1;

  for (let i = 0; i < sortedDates.length; i++) {
    const d1 = new Date(sortedDates[i]);
    d1.setHours(0, 0, 0, 0);

    // If it's the first element, start the run
    if (i === 0) {
      currentRun = 1;
    } else {
      const d2 = new Date(sortedDates[i - 1]);
      d2.setHours(0, 0, 0, 0);
      const diff = differenceInDays(d2, d1);

      if (diff === 1) {
        currentRun++;
      } else if (diff > 1) {
        // Gap encountered
        if (isCurrentStreakActive && i === currentRun) {
            currentStreak = currentRun;
        }
        longestStreak = Math.max(longestStreak, currentRun);
        currentRun = 1;
      }
    }
  }
  
  // Final checks
  longestStreak = Math.max(longestStreak, currentRun);
  if (isCurrentStreakActive && currentStreak === 0) {
    currentStreak = currentRun;
  }

  return { currentStreak, longestStreak };
};

export const fetchCachedActivity = async (userId) => {
  const cacheKey = `${CACHE_KEY_PREFIX}${userId}`;
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  
  // Layer 2: Check localStorage
  if (typeof window !== 'undefined') {
    const cachedData = localStorage.getItem(cacheKey);
    if (cachedData) {
      const { data, lastFetched, lastActivityDate } = JSON.parse(cachedData);
      
      // If we fetched today and there's no new activity expected to forcefully invalidate,
      // return cached data to avoid API call
      if (lastFetched === todayStr && lastActivityDate === todayStr) {
        return { data, ...calculateStreaks(data), cached: true };
      }
    }
  }

  // Layer 1: Fetch from API (Next.js automatically caches via route configuration)
  try {
    const res = await fetch(`/api/activity/${userId}`);
    if (!res.ok) throw new Error('Failed to fetch activity');
    
    const { data } = await res.json();
    
    // Save to localStorage
    if (typeof window !== 'undefined') {
      const lastActivityDate = data.length > 0 ? data[data.length - 1].date : null;
      localStorage.setItem(cacheKey, JSON.stringify({
        data,
        lastFetched: todayStr,
        lastActivityDate
      }));
    }

    return { data, ...calculateStreaks(data), cached: false };
  } catch (error) {
    console.error('Error in fetchCachedActivity:', error);
    return { data: [], currentStreak: 0, longestStreak: 0, cached: false };
  }
};
