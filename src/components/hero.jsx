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
    const dailyContent= isLowerBeginner ? sentenceData.LowerBeginner[currentDay] : idiomData[currentLevel]?.idioms[currentDay];


    return (
        <section className="w-full px-6 py-8">
            <div className="relative mx-auto w-full max-w-8xl px-12 py-10 shadow-2xl flex h-[495px] items-center justify-between bg-[#302116] rounded-xl">
                <HeroContent
                currentLevel={currentLevel}
                currentDay={currentDay + 1}
                />
                <PhraseCard 
                content={dailyContent}
                isSentence={isLowerBeginner}
                />
            </div>
        </section>

        

    )
    

}
export default Hero;
