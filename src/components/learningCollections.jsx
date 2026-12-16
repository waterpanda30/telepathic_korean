import React from 'react';
import {Link} from 'react-router';

function LearningCollections(){
    const category =[
        {
            id:1,
            korean:"동사",
            title: "Verbs",
            words:"120+ words",
            bg:"bg-[#E6F0E8]",
            path: "/vocabulary/verbs"
        },
        {
            id:2,
            korean:"형용사",
            title: "Adjectives",
            words:"100+ words",
            bg:"bg-[#F5E9DF]",
            path: "/vocabulary/adjectives"
        },
        {
            id:3,
            korean:"문법",
            title: "grammar",
            words:"50+ expressions",
            bg:"bg-[#F0ECD9]",
            path:"/vocabulary/grammar"
            
        },
        {
            id:4,
            korean:"부사",
            title: "Adverbs",
            words:"80+ words",
            bg:"bg-[#E6EDF1]",
            path:"/vocabulary/adverbs"
        },
        {
            id:5,
            korean:"관용어",
            title: "Idioms",
            words:"60+ expressions",
            bg:"bg-[#F0E7ED]",
            path:"/vocabulary/idioms"
        }
    ]
    
    return(
        <div className="grid grid-cols-5 gap-5">
            {category.map((item) => (
                <Link
                    key={item.id}
                    to={item.path}
                    className={`relative overflow-hidden ${item.bg} rounded-2xl p-5 min-h-[220px] cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg `}>
                        {/* watermark */}
                        <span className="absolute top-2 right-3 text-7xl font-bold text-[#173F33]/[0.06]">{item.korean}</span>

                        {/* category number */}
                        <p className="relative z-10 text-sm text-[#75847B]">{String(item.id).padStart(2,"0")}</p>


                        {/* card content */}
                        <div className="relative z-10 mt-8">
                            <h3 className="text-4xl font-extrabold text-[#173F33]">{item.korean}</h3>
                            <div className="border-[#173F33]/20 border-t mt-4 pt-4">
                                <h4 className="font-bold text-[#292D29]">{item.title}</h4>
                                <span className="text-xs text-[#75847B] mt-1">{item.words}</span>
                            </div>

                        </div>
                        {/* arrow */}
                        <span className="absolute bottom-5 right-5 text-2xl text-[#173F33] font-bold inline-flex hover:scale-110 active:scale-50 border-0 bg-transparent p-0 cursor-pointer transition-transform duration-150"> → </span>

                        
                            
                </Link>
              
                
            ))}
        </div>
    )
};

export default LearningCollections;