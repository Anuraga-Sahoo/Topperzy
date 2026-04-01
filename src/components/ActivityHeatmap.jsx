"use client";
import React, { useEffect, useState } from 'react';
import CalendarHeatmap from 'react-calendar-heatmap';
import { Tooltip } from 'react-tooltip';
import { fetchCachedActivity } from '@/utils/activityCache';
import { subDays, format } from 'date-fns';
import 'react-calendar-heatmap/dist/styles.css';
import 'react-tooltip/dist/react-tooltip.css';

// Extra custom styles to define Github-like color scale
const customStyles = `
  .react-calendar-heatmap .color-empty { fill: #ebedf0; }
  .react-calendar-heatmap .color-scale-1 { fill: #c6e48b; }
  .react-calendar-heatmap .color-scale-2 { fill: #7bc96f; }
  .react-calendar-heatmap .color-scale-3 { fill: #239a3b; }
  .react-calendar-heatmap .color-scale-4 { fill: #196127; }
  
  .react-calendar-heatmap rect {
      rx: 2;
      ry: 2;
  }
`;

export default function ActivityHeatmap({ userId }) {
  const [data, setData] = useState([]);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getActivities() {
      if (!userId) return;
      setLoading(true);
      const result = await fetchCachedActivity(userId);
      setData(result.data || []);
      setCurrentStreak(result.currentStreak || 0);
      setLongestStreak(result.longestStreak || 0);
      setLoading(false);
    }
    
    getActivities();
  }, [userId]);

  const today = new Date();
  const startDate = subDays(today, 365);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
      <style>{customStyles}</style>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Learning Activity</h2>
          <p className="text-sm text-gray-500">Your practice history over the last 365 days</p>
        </div>
        <div className="flex flex-row gap-4">
          <div className="bg-orange-50 px-4 py-2 rounded-xl flex items-center gap-2 border border-orange-100">
            <span className="text-xl">🔥</span>
            <div>
              <p className="text-xs text-orange-600 font-bold uppercase tracking-wider">Current Streak</p>
              <p className="text-lg font-black text-orange-700">{currentStreak} days</p>
            </div>
          </div>
          <div className="bg-amber-50 px-4 py-2 rounded-xl flex items-center gap-2 border border-amber-100">
            <span className="text-xl">🏆</span>
            <div>
              <p className="text-xs text-amber-600 font-bold uppercase tracking-wider">Longest Streak</p>
              <p className="text-lg font-black text-amber-700">{longestStreak} days</p>
            </div>
          </div>
        </div>
      </div>
      
      {loading ? (
        <div className="h-[150px] flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          <div className="w-full overflow-x-auto pb-4 scrollbar-hide">
            <div className="min-w-[750px]">
                <CalendarHeatmap
                    startDate={startDate}
                    endDate={today}
                    values={data}
                    classForValue={(value) => {
                        if (!value || value.count === 0) {
                            return 'color-empty';
                        }
                        if (value.count === 1) return `color-scale-1`;
                        if (value.count === 2) return `color-scale-2`;
                        if (value.count === 3) return `color-scale-3`;
                        return `color-scale-4`;
                    }}
                    titleForValue={(value) => {
                        if (!value || !value.date) return 'No activity';
                        const formattedDate = format(new Date(value.date), 'MMM do, yyyy');
                        return value.count && value.count > 0 
                            ? `${value.count} activities on ${formattedDate}`
                            : `No activity on ${formattedDate}`;
                    }}
                    tooltipDataAttrs={(value) => {
                        if (!value || !value.date) {
                            return {
                                'data-tooltip-id': 'activity-tooltip',
                                'data-tooltip-content': 'No activity'
                            };
                        }
                        const formattedDate = format(new Date(value.date), 'MMM do, yyyy');
                        const content = value.count && value.count > 0 
                            ? `${value.count} activities on ${formattedDate}`
                            : `No activity on ${formattedDate}`;
                        
                        return {
                            'data-tooltip-id': 'activity-tooltip',
                            'data-tooltip-content': content,
                        };
                    }}
                    showWeekdayLabels={true}
                />
                <Tooltip id="activity-tooltip" />
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 text-xs text-gray-500 mt-2">
            <span>Less</span>
            <div className="flex gap-1">
                <div className="w-3 h-3 rounded-sm bg-[#ebedf0]"></div>
                <div className="w-3 h-3 rounded-sm bg-[#c6e48b]"></div>
                <div className="w-3 h-3 rounded-sm bg-[#7bc96f]"></div>
                <div className="w-3 h-3 rounded-sm bg-[#239a3b]"></div>
                <div className="w-3 h-3 rounded-sm bg-[#196127]"></div>
            </div>
            <span>More</span>
          </div>
        </>
      )}
    </div>
  );
}
