import React from 'react';
import LearningCollections from "./learningCollections";

function ExploreMore(){
    return(
        <section className="w-full px-4 py-10 sm:px-6 lg:px-8 mt-1 pt-3">
            {/* section heading */}
            <div className="mb-7">
                <h2 className="text-3xl font-semibold text-[#cb8841]">Explore</h2>
                <div className="flex justify-between items-center">
                    <p className="text-4xl font-bold tracking-wide text-[#422303] mt-2">Choose what to learn</p>
                    <p className="text-lg text-[#7c7b7a] font-medium tracking-wider">5 Learning Collections</p></div>
                
            </div>
            <LearningCollections/>
        </section>

    );
};
export default ExploreMore;