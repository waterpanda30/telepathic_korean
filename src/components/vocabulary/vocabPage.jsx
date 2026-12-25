import React from 'react'

import NavBar from '../navbar';
import UserBar from '../userBar';
import LevelSelector from '../LevelSelector';

import {useContext, useState} from 'react';
import { LevelContext } from '../../LevelContext';
import {useParams} from 'react-router';

import vocabularyData from '../../data/vocab';
import VocabGrid from './vocabGrid';
import grammarData from '../../data/grammarData';
import idiomData from '../../data/idiomData';
import VocabDrawer from './vocabDrawer';


function VocabPage() {
  const {selectLevel,setSelectLevel} = useContext(LevelContext);
  const {category} = useParams();
  const [selectWord,setSelectWord] = useState(null)


  const words =
  category === "grammar"? grammarData[selectLevel]?.patterns || []
  : category ==="idioms"? idiomData[selectLevel]?.idioms || [] 
  :vocabularyData[selectLevel]?.[category] || [];
 
  return (
    <div className="min-h-screen bg-[#FDF6E3]">
      
      <NavBar/>

      <UserBar 
      currentLevel={selectLevel}/>

      <LevelSelector 
      selectLevel={selectLevel}
      setSelectLevel={setSelectLevel}/>

      <div className= "p-6">
        <h1 className="text-5xl text-[#4b352a] uppercase font-extrabold ">{category}</h1>
      </div>

      <div className="border border-[#0f0d0c] rounded-2xl p-4 mx-6">
        <VocabGrid
       items={words}
       onItemClick={setSelectWord}
       />

       <VocabDrawer
       word = {selectWord}
       onClose ={() => setSelectWord(null)}
       />
      </div>
      


    </div>
   
  );
}

export default VocabPage;