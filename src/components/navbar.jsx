import {useState} from "react"
import React from 'react'
import { NavLink } from "react-router";
import logo from '../assets/logo.png'

function navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between text-[#DDD4C8] py-6 px-3 bg-[#23170F] drop-shadow-none">

        <NavLink to="/">
            <img src={logo} alt="Telepathic korean" className="h-20 w-auto object-contain rounded-md hover:scale-105 transition-all"></img>
        </NavLink>

        <ul className="hidden xl:flex items-center gap-12 font-semibold text-base">

            <li>
              <NavLink to="/"
              className={({isActive})=>
                `px-3.5 py-2 rounded-lg text-xl  hover:bg-[#3a271c] hover:text-white transition-all block cursor-pointer active:scale-95
                 ${isActive ? "bg-[#3a271c] text-white"
                 : "text-[#DDD4C8]"}`}
              >HOME</NavLink>
            </li>

            <li>
              <NavLink to="/vocabulary/verbs"
              className={({isActive})=>
                `px-3.5 py-2 rounded-lg text-xl  hover:bg-[#3a271c] hover:text-white transition-all block cursor-pointer active:scale-95
                 ${isActive ? "bg-[#3a271c] text-white"
                 : "text-[#DDD4C8]"}`}
                 >VERBS</NavLink>
            </li>

            <li>
              <NavLink to="/vocabulary/adjectives"
              className={({isActive})=>
                `px-3.5 py-2 rounded-lg text-xl  hover:bg-[#3a271c] hover:text-white transition-all block cursor-pointer active:scale-95
                 ${isActive ? "bg-[#3a271c] text-white"
                 : "text-[#DDD4C8]"}`}
              >ADJECTIVES</NavLink>
            </li>

            <li>
              <NavLink to="/vocabulary/numbers"
              className={({isActive})=>
                `px-3.5 py-2 rounded-lg text-xl  hover:bg-[#3a271c] hover:text-white transition-all block cursor-pointer active:scale-95
                 ${isActive ? "bg-[#3a271c] text-white"
                 : "text-[#DDD4C8]"}`}
              >NUMBERS</NavLink>
            </li>

            <li>
              <NavLink to="/vocabulary/adverbs"
              className={({isActive})=>
                `px-3.5 py-2 rounded-lg text-xl  hover:bg-[#3a271c] hover:text-white transition-all block cursor-pointer active:scale-95
                 ${isActive ? "bg-[#3a271c] text-white"
                 : "text-[#DDD4C8]"}`}
              >ADVERBS</NavLink>
            </li>

            <li>
              <NavLink to="/vocabulary/grammar"
              className={({isActive})=>
                `px-3.5 py-2 rounded-lg text-xl  hover:bg-[#3a271c] hover:text-white transition-all block cursor-pointer active:scale-95
                 ${isActive ? "bg-[#3a271c] text-white"
                 : "text-[#DDD4C8]"}`}
              >GRAMMAR</NavLink>
            </li>

            <li>
              <NavLink to="/vocabulary/idioms"
              className={({isActive})=>
                `px-3.5 py-2 rounded-lg text-xl  hover:bg-[#3a271c] hover:text-white transition-all block cursor-pointer active:scale-95
                 ${isActive ? "bg-[#3a271c] text-white"
                 : "text-[#DDD4C8]"}`}
              >IDIOMS</NavLink>
            </li>

            <li>
              <NavLink to="/"
              className={({isActive})=>
                `px-3.5 py-2 rounded-lg text-xl  hover:bg-[#3a271c] hover:text-white transition-all block cursor-pointer active:scale-95
                 ${isActive ? "bg-[#3a271c] text-white"
                 : "text-[#DDD4C8]"}`}
              >MOCK TEST</NavLink>
            </li>

            <li>
              <NavLink to="/"
              className={({isActive})=>
                `px-3.5 py-2 rounded-lg text-xl  hover:bg-[#3a271c] hover:text-white transition-all block cursor-pointer active:scale-95
                 ${isActive ? "bg-[#3a271c] text-white"
                 : "text-[#DDD4C8]"}`}
              >QUIZES</NavLink>
            </li>
        </ul>




      {/* Mobile Hamburger Toggle Icon */}
      <i className="bx bx-menu block xl:!hidden text-5xl cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}></i>

    
      {/* Mobile Dropdown Menu */}

            {isMenuOpen && (
        <div className="absolute xl:hidden top-full right-0 w-64 bg-[#23170F] text-[#DDD4C8] flex flex-col items-start p-4 shadow-xl z-50">

          <ul className="w-full flex flex-col gap-1">

            <li>
              <NavLink to="/" onClick={()=>setIsMenuOpen(false)}
              className={({ isActive }) =>
                `w-full text-left px-6 py-3 rounded-md transition-all cursor-pointer font-medium block ${
                  isActive
                  ? "bg-[#3a271c] text-white"
                  : "text-[#DDD4C8] hover:bg-[#3a271c] hover:text-white"
                }`
              }
              >HOME</NavLink>
            </li>

            <li>
              <NavLink to="/vocabulary/verbs" onClick={()=>setIsMenuOpen(false)}
              className={({ isActive }) =>
                `w-full text-left px-6 py-3 rounded-md transition-all cursor-pointer font-medium block ${
                  isActive
                  ? "bg-[#3a271c] text-white"
                  : "text-[#DDD4C8] hover:bg-[#3a271c] hover:text-white"
                }`
              }
              >VERBS</NavLink>
            </li>

            <li>
              <NavLink to="/vocabulary/adjectives" onClick={()=>setIsMenuOpen(false)}
              className={({ isActive }) =>
                `w-full text-left px-6 py-3 rounded-md transition-all cursor-pointer font-medium block ${
                  isActive
                  ? "bg-[#3a271c] text-white"
                  : "text-[#DDD4C8] hover:bg-[#3a271c] hover:text-white"
                }`
              }
              >ADJECTIVES</NavLink>
            </li>

            <li>
              <NavLink to="/vocabulary/numbers" onClick={()=>setIsMenuOpen(false)}
              className={({ isActive }) =>
                `w-full text-left px-6 py-3 rounded-md transition-all cursor-pointer font-medium block ${
                  isActive
                  ? "bg-[#3a271c] text-white"
                  : "text-[#DDD4C8] hover:bg-[#3a271c] hover:text-white"
                }`
              }
              >NUMBERS</NavLink>
            </li>

            <li>
              <NavLink to="/vocabulary/adverbs" onClick={()=>setIsMenuOpen(false)}
              className={({ isActive }) =>
                `w-full text-left px-6 py-3 rounded-md transition-all cursor-pointer font-medium block ${
                  isActive
                  ? "bg-[#3a271c] text-white"
                  : "text-[#DDD4C8] hover:bg-[#3a271c] hover:text-white"
                }`
              }
              >ADVERBS</NavLink>
            </li>

            <li>
              <NavLink to="/vocabulary/grammar" onClick={()=>setIsMenuOpen(false)}
              className={({ isActive }) =>
                `w-full text-left px-6 py-3 rounded-md transition-all cursor-pointer font-medium block ${
                  isActive
                  ? "bg-[#3a271c] text-white"
                  : "text-[#DDD4C8] hover:bg-[#3a271c] hover:text-white"
                }`
              }
              >GRAMMAR</NavLink>
            </li>

            <li>
              <NavLink to="/vocabulary/idioms" onClick={()=>setIsMenuOpen(false)}
              className={({ isActive }) =>
                `w-full text-left px-6 py-3 rounded-md transition-all cursor-pointer font-medium block ${
                  isActive
                  ? "bg-[#3a271c] text-white"
                  : "text-[#DDD4C8] hover:bg-[#3a271c] hover:text-white"
                }`
              }
              >IDIOMS</NavLink>
            </li>

            <li>
              <NavLink to="/" onClick={()=>setIsMenuOpen(false)}
              className={({ isActive }) =>
                `w-full text-left px-6 py-3 rounded-md transition-all cursor-pointer font-medium block ${
                  isActive
                  ? "bg-[#3a271c] text-white"
                  : "text-[#DDD4C8] hover:bg-[#3a271c] hover:text-white"
                }`
              }
              >MOCK TEST</NavLink>
            </li>

            <li>
              <NavLink to="/" onClick={()=>setIsMenuOpen(false)}
              className={({ isActive }) =>
                `w-full text-left px-6 py-3 rounded-md transition-all cursor-pointer font-medium block ${
                  isActive
                  ? "bg-[#3a271c] text-white"
                  : "text-[#DDD4C8] hover:bg-[#3a271c] hover:text-white"
                }`
              }
              >QUIZZES</NavLink>
            </li>

          </ul>
        </div>
      )}
    </header>
  );
};

export default navbar;

      
         

   