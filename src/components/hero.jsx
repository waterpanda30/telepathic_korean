import React, { useState } from "react";
import HeroContent from "./heroContent";
import PhraseCard from "./phraseCard";
import idiomData from "../data/idiomData";
import sentenceData from "../data/sentenceData";


function Hero({currentLevel}) {

    // calculate current learning day
    const [currentDay] = useState(()=>{
        let startDate = localStorage.getItem("learningStartDate");

    // if this is the first visit save today's date
    if (!startDate) {
        const todayDate = new Date();

        startDate = [
            todayDate.getFullYear(),
            String(todayDate.getMonth() + 1).padStart(2,"0"),
            String(todayDate.getDate()).padStart(2,"0"),
        ].join("-");

        localStorage.setItem("learningStartDate",startDate);

    }

    // convert starting date into a time stamp
    const firstDay = new Date (startDate + "T00:00:00").getTime();

    // get today's date at midnight 
    const today = new Date();
    today.setHours(0,0,0,0);

    // calculate the no of days passed
    const difference = today.getTime() - firstDay;
    return Math.max (
        0,
        Math.floor(difference/(1000*60*60*24))
    );

    });


//    check selected level
    const isLowerBeginner = currentLevel === "Lower-Beginner";
    const dailyContent= isLowerBeginner ? sentenceData.LowerBeginner : idiomData[currentLevel]?.idioms;

// repetition of phrase card content
   const totalPhrases = dailyContent?.length || 0;
   const phraseIndex = totalPhrases > 0 ? currentDay % totalPhrases : 0;
   const phraseContent =  dailyContent?.[phraseIndex]


    return (
        <section className="w-full px-2 py-4 sm:px-4 sm:py-6 lg:px-6 lg:py-8">
            <div className="relative mx-auto w-full max-w-8xl px-3 py-5 shadow-2xl flex-col flex h-auto items-stretch gap-5 justify-between bg-[#302116] rounded-xl sm:gap-6 sm:px-5 sm:py-6 lg:h-[495px] lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-12 lg:py-10">
                <HeroContent
                currentLevel={currentLevel}
                currentDay={currentDay + 1}
                />
                <PhraseCard 
                content={phraseContent}
                isSentence={isLowerBeginner}
                
                />
            </div>
        </section>

        

    )
    

}
export default Hero;
