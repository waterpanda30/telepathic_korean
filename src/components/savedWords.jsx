import React from 'react';
import {useState, useEffect, useContext} from 'react';
import NavBar from "./navbar";
import UserBar from './userBar';
import {LevelContext} from "../LevelContext";
import VocabGrid from "./vocabulary/vocabGrid";
import VocabDrawer from "./vocabulary/vocabDrawer";


function SavedWords() {
    const {selectLevel, setSelectLevel} = useContext(LevelContext);
    const [savedWords, setSavedWords] = useState([]);
    const [selectWord, setSelectWord] = useState(null);

    useEffect(()=>{
        const words = JSON.parse(
            localStorage.getItem("telepathic-korean-saved-words") || "[]"
        );
        setSavedWords(words);
    },[]);

    return (
        <div className='min-h-screen bg-[#FDF6E3]'>
            <NavBar/>
            <UserBar currentLevel={selectLevel}/>
            
            <div className="p-6">
                <h1 className="text-4xl font-extrabold text-[#4b352a]">Saved Words</h1>
                <p className='mt-2 text-[#806B50]'>Your Personal Vocabulary Collection</p>
            </div>

            <div className="border border-[#D8C5A5] rounded-2xl p-4 mx-6 mb-6">
                {savedWords.length>0 ?(
                    <VocabGrid
                    items={savedWords}
                    onItemClick={setSelectWord}/>
                ):(
                    <div className="py-16 text-center">
                        <h2 className="text-2xl font-bold text-[#4b352a]">No Saved Words Yet</h2>
                        <p className="mt-3 text-[#806B50]">Words you save will appear here.</p>
                    </div>
                )}
                <VocabDrawer
                word={selectWord}
                onClose={()=> setSelectWord(null)}
                onSavedChange={setSavedWords}
                />
            </div>
        </div>
    );

}
export default SavedWords;