import React from 'react';
import heroData from "../data/heroData";

function HeroContent({currentDay, currentLevel}){
    const totalDays = Object.keys(heroData).length;
    const dayIndex = ((currentDay - 1 ) % totalDays) + 1;
    const content = heroData[dayIndex];

    return (
        <div className="flex w-full min-w-0 flex-col lg:flex-1">
            {/* small label */}
            <p className="mb-2 break-words font-semibold text-[8px] tracking-[1px] text-[#DDA85F] sm:mb-4 sm:text-xs sm:tracking-[2px] lg:mb-5 lg:tracking-[3px] lg:text-sm">TODAY'S STUDY PLAN. {currentLevel.toUpperCase()}</p>


            {/* heading */}
            <h1 className="mb-2 break-words tracking-normal font-serif font-extrabold text-2xl text-[#F7E8CE] sm:text-4xl lg:mb-4 lg:text-6xl lg:tracking-[4px]">{content.title}</h1>


            {/* korean heading */}
            <h2 className="mb-2 break-words tracking-normal font-serif font-extrabold text-xl text-[#DDA85F] sm:text-3xl lg:mb-3 lg:tracking-[3px] lg:text-5xl">{content.koreanTitle}</h2>


            {/* description */}
            <p className="mb-3 break-words italic text-[10px] text-[#E4D2B8] sm:text-sm lg:mb-8 lg:text-xl">{content.description}</p>

            
            {/* button */}
            <button type="button" className="w-fit rounded-lg px-2 py-2 bg-[#fbd8b7] text-xs font-bold text-[#703c16] transition-all shadow-md duration-200 hover:scale-105 active:scale-95 active:shadow-sm hover:bg-[#EBC080] cursor-pointer border-2 border-[#fdfdfc] sm:px-4 sm:py-3 sm:text-base lg:border-[5px] lg:px-8 lg:py-4 lg:text-2xl">{content.buttonText}</button>

            {/* study statistics */}
            <div className= "mt-3 flex flex-wrap text-[9px] gap-2 text-[#F7E8CE] sm:mt-5 sm:gap-4 sm:text-xs lg:mt-8 lg:gap-6 lg:text-base">
                <span>8min</span>
                <span>12 words</span>
                <span>1 pattern</span>
            </div>
            


            

        </div>
    )
    
}
export default HeroContent;