import React from 'react';
import heroData from "../data/heroData";

function HeroContent({currentDay, currentLevel}){
    const content= heroData[currentDay];
    return (
        <div className="flex flex-col">
            {/* small label */}
            <p className="mb-5 font-semibold text-sm tracking-[3px] text-[#DDA85F]">TODAY'S STUDY PLAN. {currentLevel.toUpperCase()}</p>


            {/* heading */}
            <h1 className="mb-4 tracking-[4px] font-serif font-extrabold text-6xl text-[#F7E8CE]">{content.title}</h1>


            {/* korean heading */}
            <h2 className="mb-3 tracking-[3px] font-serif font-extrabold text-5xl text-[#DDA85F]">{content.koreanTitle}</h2>


            {/* description */}
            <p className="mb-8 italic text-xl text-[#E4D2B8]">{content.description}</p>

            
            {/* button */}
            <button type="button" className="w-fit rounded-lg px-8 py-4 bg-[#fbd8b7] text-2xl font-bold text-[#703c16] transition-all shadow-md duration-200 hover:scale-105 active:scale-95 active:shadow-sm hover:bg-[##EBC080] cursor-pointer border-5 border-[#fdfdfc]">{content.buttonText}</button>

            {/* study statistics */}
            <div className= "mt-8 flex text-base gap-6 text-[#F7E8CE]">
                <span>8min</span>
                <span>12 words</span>
                <span>1 pattern</span>
            </div>
            


            

        </div>
    )
    
}
export default HeroContent;