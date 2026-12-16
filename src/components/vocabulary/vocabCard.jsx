import React from 'react'

const VocabCard = ({item,onClick}) => {
  return (
    <button type="button" onClick={onClick} className="flex flex-col justify-center items-center gap-3 rounded-xl p-3 transition-all hover:shadow-md hover:-translate-y-1 cursor-pointer duration-200 full min-h-[120px] bg-[#E6F0E8] border border-[#B8CFC1]">
        <h2 className="text-2xl text-[#173F33] font-bold">{item.korean || item.pattern}</h2>
        <p className="text-sm text-[#173F33] text-center">{item.meaning || item.actualMeaning}</p>
    </button>

    
  );
};

export default VocabCard;
