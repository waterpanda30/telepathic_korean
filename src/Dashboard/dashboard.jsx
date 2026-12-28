import React from 'react'
import WeeklyGoal from "./WeeklyGoal";
import DailyReview from './DailyReview';

function dashboard() {
  return (
    <section className="px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <WeeklyGoal/>
            <DailyReview/>
        </div>
        
       
    </section>
  );
}

export default dashboard;