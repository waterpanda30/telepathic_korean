import {createContext,useState} from 'react'


export const LevelContext = createContext();
export function LevelProvider({children}){
    const [selectLevel,setSelectLevel] = useState("Lower-Beginner");

    return(
        <LevelContext.Provider value={{selectLevel,setSelectLevel}}>
            {children}
        </LevelContext.Provider>
    );
}