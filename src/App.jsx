import React from "react";
import {useState} from "react";
import Navbar from './components/navbar';
import UserBar from "./components/userBar";
import LevelSelector from "./components/LevelSelector";
import Hero from "./components/hero";


function App() {
  const [selectLevel,setSelectLevel] = useState("Lower-Beginner")
  return <div  className="min-h-screen w-full bg-[#FDF6E3]">
    <Navbar/>
    <UserBar currentLevel={selectLevel}/>
    <LevelSelector
    selectLevel={selectLevel}
    setSelectLevel={setSelectLevel}
    />
    <Hero currentLevel={selectLevel}/>
  </div>;
}

export default App;
