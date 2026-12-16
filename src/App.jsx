import React from "react";
import {useContext} from 'react';
import { LevelContext } from "./LevelContext";
import Navbar from './components/navbar';
import UserBar from "./components/userBar";
import LevelSelector from "./components/LevelSelector";
import Hero from "./components/hero";
import ExploreMore from "./components/exploreMore"; 


function App() {
  const {selectLevel,setSelectLevel} = useContext(LevelContext);
  return <div  className="min-h-screen w-full bg-[#FDF6E3]">
    <Navbar/>
    <UserBar currentLevel={selectLevel}/>
    <LevelSelector
    selectLevel={selectLevel}
    setSelectLevel={setSelectLevel}
    />
    <Hero currentLevel={selectLevel}/>
    <ExploreMore/>
  </div>;
}

export default App;
