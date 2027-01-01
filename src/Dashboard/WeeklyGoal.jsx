import React from 'react';
import {useState,useEffect} from 'react';
import {getLearningProgress} from '../learningProgress';


const getWeekDates = () => {
  const today= new Date();
  const day = today.getDay();
  const monday = new Date(today);
  const difference = day=== 0 ? -6 : 1 - day;
  monday.setDate(today.getDate() + difference);

  const weekDates = [];

  for (let i=0; i<7; i++){
    const date= new Date(monday);
    date.setDate(monday.getDate() + i);

    const year = date.getFullYear();
    const month = String(date.getMonth()+1).padStart(2,"0");
    const day = String(date.getDate()).padStart(2,"0");
    weekDates.push(`${year}-${month}-${day}`);
  }
  return weekDates;
};

function WeeklyGoal() {
  const weekDates = getWeekDates();
  const progress = getLearningProgress();
  console.log("learning Progress:",progress);
   console.log(weekDates);
    const dayNames =["M","T","W","T","F","S","S"];
    const days = weekDates.map((date,index)=>({
      date: date,
      day: dayNames[index],
      completed:progress.activeDates.includes(date)
    }));

    const completedDays = days.filter(item=> item.completed).length;
    console.log("Days",days);
  return (
    <div className="bg-[#F1E8C9] rounded-2xl p-6 shadow-xl cursor-pointer">
        {/* heading and score */}
       <div className="flex justify-between items-center">
        <div>
          <p className="text-base font-semibold tracking-widest text-[#755344]">
            WEEKLY GOAL
          </p>

          <h2 className="text-3xl font-bold text-[#604235] mt-2">
            You're doing great this week
          </h2>
        </div>

        <span className="text-5xl font-bold text-[#B66B4D]">
          {completedDays}/5
        </span>
      </div>

      {/* weekly circles */}
      <div className="flex justify-between mt-12 px-2">
        {days.map((item,index)=>(
            <div
                key= {index}
                className="flex flex-col items-center gap-2">
                    <div className={`w-10 h-10 border border-amber-950 rounded-full flex items-center justify-center font-extrabold ${
                    item.completed ? 'bg-[#755344] text-white'
                    : 'bg-[#F7EAE6] text-[#9B8C83]'
                    }`}>
                        {item.completed ? '✓' : ' '}
                    </div>
                    <span className="text-xl font-bold text-[#806B62]">{item.day}</span>
            </div>

        ))}
      </div>
    </div>
  );
}

export default WeeklyGoal;