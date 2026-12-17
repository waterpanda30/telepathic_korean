import React from 'react'

const cardColors = [
   "bg-[#DCEBE1]",
  "bg-[#F3DFD2]",
  "bg-[#E6DFF0]",
  "bg-[#F4EBCB]",
  "bg-[#DCE8F2]",
];

const VocabCard = ({item,onClick,index = 0}) => {
  const cardColor = cardColors[index % cardColors.length];
  return (
    <button type="button" onClick={onClick} className={`flex flex-col relative items-start justify-center text-left gap-5 h-[190px] rounded-2xl p-3 transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer duration-200 full min-h-[120px] ${cardColor} border border-[#B8CFC1]`}>
      <div>
        <span className="absolute top-2 right-3 text-7xl font-bold text-[#173F33]/[0.06]">단어</span>
        <span className="text-xs font-semibold tracking-widest text-[#626B65] uppercase">{item.partOfSpeech || "VOCAB"}</span>
        <span className="absolute top-2 right-4 text-2xl font-medium text-[#24352D] pointer-events-none">{String(index + 1).padStart(2,"0")}</span>


      </div>
      <div className="relative z-10">
        <h2 className="text-3xl text-[#24352D] font-bold">{item.korean || item.pattern}</h2>
        <p className="text-sm text-[#626B65] mt-1">{item.pronunciation}</p>
        
      </div>
        <p className="text-md font-medium border-t border-[#B8CFC1] pt-3 w-full text-[#303A34] text-center">{item.meaning || item.actualMeaning}</p>
    </button>

    
  );
};

export default VocabCard;
