import React from 'react'

function WeeklyGoal() {
    const days =[
        {day:"M" , completed:true},
        {day:"T" , completed:true},
        {day: "W", completed:true},
        {day: "T", completed:true},
        {day: "F", completed:true},
        {day: "S", completed:true},
        {day: "S", completed:true},
    ];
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
          4/5
        </span>
      </div>

      {/* weekly circles */}
      <div className="flex justify-between mt-12 px-2">
        {days.map((item,index)=>(
            <div
                key= {index}
                className="flex flex-col items-center gap-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-extrabold ${
                    item.completed ? 'bg-[#755344] text-white'
                    : 'bg-[#F7EAE6] text-[#9B8C83]'
                    }`}>
                        {item.completed ? '✓' : item.day}
                    </div>
                    <span className="text-xl font-bold text-[#806B62]">{item.day}</span>
            </div>

        ))}
      </div>
    </div>
  );
}

export default WeeklyGoal;