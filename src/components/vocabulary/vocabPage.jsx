import React from 'react'
import {useContext, useState} from 'react';
import { LevelContext } from '../../LevelContext';
import {useParams} from 'react-router';
import vocabularyData from '../../data/vocab';
import VocabGrid from './vocabGrid';
import grammarData from '../../data/grammarData';
import idiomData from '../../data/idiomData';



function VocabPage() {
  const {selectLevel} = useContext(LevelContext);
  const {category} = useParams();
  const [selectWord,setSelectWord] = useState(null)


  const words =
  category === "grammar"? grammarData[selectLevel]?.patterns || []
  : category ==="idioms"? idiomData[selectLevel]?.idioms || [] 
  :vocabularyData[selectLevel]?.[category] || [];
 
  return (
    <div className="min-h-screen bg-[#FDF6E3] p-6">
      <h1 className="text-5xl text-[#ac4711] uppercase font-extrabold ">{category}</h1>
      <VocabGrid
       items={words}
       onItemClick={setSelectWord}
      />
    </div>
   
  );
}

export default VocabPage;