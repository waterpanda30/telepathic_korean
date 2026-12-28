import React from 'react'

function DailyReview() {
  return (
    <div className='bg-[#DCE5D5] rounded-2xl p-6 shadow-xl cursor-pointer'>
        <div className="flex justify-between items-center">
            <h2 className="text-[#42566A] text-xl font-bold">Daily Review</h2>
            <span className="rounded-full text-sm px-3 py-1 bg-[#E9DDED] text-[#684C42]">2/3</span>
        </div>
        <h3 className="text-2xl font-semibold text-amber-950 mt-3">Build the habit</h3>
        <div className="mt-5 space-y-3">
            <div className="bg-[#E9DDED] border border-amber-950 rounded-xl p-4">
                <p className="text-[#684C42] text-base">✓ Review flashcards</p>
            </div>
            <div className="bg-[#E9DDED] border border-amber-950 rounded-xl p-4">
                <p className="text-[#684C42] text-base">✓ Complete Grammar Drill</p>
            </div>
            <div className="bg-[#E9DDED] border border-amber-950 rounded-xl p-4">
                <p className="text-[#684C42] text-base">○ Listen to a TOPIK dialogue</p>
            </div>
        </div>
    </div>
  );
}

export default DailyReview;