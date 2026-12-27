import React from 'react'
import {useState,useEffect} from 'react'
import { getLearningProgress } from '../learningProgress';
import {Bookmark} from 'lucide-react';
import { useNavigate } from 'react-router';

function UserBar({ currentLevel }) {
  const [userName, setUserName] =useState('Seoul Learner');
  const [progress, setProgress] = useState(()=>getLearningProgress());
  const navigate = useNavigate();

  useEffect (()=>{
    const updateProgress = ()=>{
      setProgress(getLearningProgress());
    }
    window.addEventListener(
      "learning-progress-updated",
      updateProgress
    );

    return()=>{
      window.removeEventListener(
        "learning-progress-updated",  
        updateProgress
      );
  };
  },[]);

  const initials = userName
    .split(" ")
    .map((word)=> word[0])
    .join("")
    .toUpperCase();

  return (
    // outer container
    <div className="w-full bg-[#F4EDE2] border-b border-[#D9CBB8] px-2 sm:px-6 py-3 sm:py-5 sm:ml-0 flex items-center justify-between gap-2 sm:gap-5">

     {/* left user identity */}
      <div className="flex items-center gap-2 shrink-0 sm:gap-3">
        <div className="sm:w-11 sm:h-11 w-9 h-9 rounded-xl bg-[#3C2A1E] text-[#F8E9D1] flex items-center justify-center font-bold text-sm hover:scale-106 cursor-pointer">{initials}</div>

        <div className=" hidden cursor-pointer sm:flex sm:flex-col">
          <p className="text-base sm:text-xs lg:text-lg flex items-center text-[#61605d] ">Welcome back,</p>
          <h3 className="text-base sm:text-xs lg:text-lg font-semibold text-[#302319] ">{userName}</h3>
        </div>


      </div>


      {/* right all stats together */}
      <div className="flex min-w-0 flex-1 justify-between items-center gap-2 sm:gap-6 sm:ml-auto sm:flex-none sm:justify-normal sm:gap-6">

        {/* current level */}
        <div className="flex min-w-0 flex-col gap-1">
        <p className="whitespace-nowrap text-[9px] sm:text-sm lg:text-lg text-[#61605d] cursor-pointer">Current Level</p>
        <h3 className="whitespace-nowrap text-[9px] sm:text-sm lg:text-lg text-[#302319] font-semibold cursor-pointer">{currentLevel}</h3>
        </div>

        {/*Day streaks*/}
      <div className="h-9 sm:h-10 lg:h-9 shrink-0 w-px bg-[#D9CBB8]"></div>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="whitespace-nowrap text-[9px] sm:text-sm lg:text-lg text-[#61605d] cursor-pointer">Day Streak</p>
        <h3 className="whitespace-nowrap text-[9px] sm:text-sm lg:text-lg text-[#302319] font-semibold cursor-pointer">{progress.streak} days</h3>
        </div>

        {/* words learned */}
      <div className="h-9 sm:h-10 lg:h-9 shrink-0 w-px bg-[#D9CBB8]"></div>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="whitespace-nowrap text-[9px] sm:text-sm lg:text-lg text-[#61605d] cursor-pointer">Words Learned</p>
        <h3 className="whitespace-nowrap text-[9px] sm:text-sm lg:text-lg text-[#302319] font-semibold cursor-pointer">{progress.wordsLearned.length} words</h3>
        </div>

        {/* saved words */}
      <div className="h-9 sm:h-10 lg:h-9 shrink-0 w-px bg-[#D9CBB8]"></div>
      <div className="flex min-w-0 flex-col items-center gap-1">
        <button
        onClick={()=>navigate("/saved-words")} 
        className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-[#3C2A1E] hover:bg-[#E8DCCB] transition-all cursor-pointer"
        title="Saved Words">
          <Bookmark size={22} className="sm:w-6 sm:h-6 md:w-7 md:h-7" />
       </button>
       <span className="whitespace-nowrap text-[9px] sm:text-sm lg:text-lg text-[#302319] font-semibold cursor-pointer">Saves</span>
       </div>
      
      </div>

      

    </div>
  )
}

export default UserBar;