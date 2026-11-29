import React from "react";

function PhraseCard({ content, isSentence }) {
    const handleListen = () => {
        if(!content?.korean || !("speechSynthesis" in window)) {
            return;

        }

        // stop previous speech
        window.speechSynthesis.cancel();

        // create korean speech
        const speech = new SpeechSynthesisUtterance(content.korean)

        // speech in korean
        speech.lang = "ko-KR";

        window.speechSynthesis.speak(speech);
            
    };

    // Check if content is available
    if (!content) {
        return (
            <div className="rounded-3xl bg-[#F7E8CE] p-8">
                Content not available
            </div>
        );
    }

    return (

        // Main container
        <div className="relative flex min-w-0 flex-[1.1] flex-col justify-between rounded-3xl w-full bg-[#F7EEDF] shadow-xl p-2 overflow-hidden cursor-pointer active:scale-[0.99] transition-transform duration-200 sm:p-4 lg:min-h-[380px] lg:max-w-3xl lg:p-6 lg:flex-1">

            {/* Heading */}
            <div className="mb-2 flex items-center justify-between gap-2 sm:mb-3">

                <h1 className="min-w-0 mb-1 break-words text-[9px] font-serif font-bold uppercase text-[#B96F50] tracking-wide sm:text-xs lg:mb-3 lg:text-sm">
                    {isSentence ? "Sentence of the Day" : "Idiom of the Day"}
                </h1>

                <button
                    onClick={handleListen}
                    type="button"
                    className="flex shrink-0 items-center border border-[#B96F50] rounded-full text-[10px] font-bold px-3 py-2 bg-[#E8EEE5] gap-1 text-[#244C3C] hover:bg-[#DCE7D8] active:scale-85 transition-all duration-200 cursor-pointer sm:text-xs lg:gap-2 lg:border-2 lg:px-4 lg:text-sm"
                >
                    <span>♫</span>
                    Listen
                </button>

            </div>


            {/* Korean Title */}
            <div className="mb-3">

                <h2 className= "text-xl font-serif font-bold text-[#183F32] mb-1 break-words sm:text-3xl lg:mb-3 lg:text-4xl">
                    {content.korean}
                </h2>

                <p className=" break-words text-[10px] mb-1 tracking-wide text-[#768879] sm:text-xs lg:text-sm lg:tracking-[1.5px]">
                    {content.pronunciation}
                </p>

            </div>


            {/* Divider */}
            <div className="mb-1 border-t border-[#DCD9CD] sm:mb-3"></div>


            {/* Sentence and Idiom Content */}
            {isSentence ? (

                // Sentence Content
                <div className="mb-1 sm:mb-4">

                    <p className="mb-2 font-semibold uppercase text-[9px] tracking-wide text-[#89958B] sm:text-xs lg:text-sm lg:tracking-[1.5px]">
                        Meaning
                    </p>

                    <p className="break-words text-[10px] text-[#244C3C] sm:text-xs lg:text-sm">
                        {content.meaning}
                    </p>

                    <p className="mb-2 break-words text-xs font-semibold italic leading-relaxed text-[#89958B] sm:text-sm lg:text-lg">
                        {content.usage}
                    </p>

                </div>

            ) : (

                // Idiom Content
                <>

                    {/* Literal Meaning */}
                    <div className=" mb:1 sm:mb-4">

                        <p className="mb-1 font-semibold uppercase text-[10px] tracking-wide text-[#89958B] sm:text-xs lg:text-sm lg:tracking-[1.5px]">
                            Literal Meaning
                        </p>

                        <p className="break-words mb-1 text-xs text-[#244C3C] sm:text-sm lg:text-base">
                            {content.meaning}
                        </p>

                    </div>


                    {/* Actual Meaning */}
                    {content.actualMeaning && (

                        <div className=" mb:2 sm:mb-3">

                            <p className="tracking-wide mb-1 font-semibold uppercase text-[10px] text-[#89958B] sm:text-xs lg:text-sm lg:tracking-[1.5px]">
                                Actual Meaning
                            </p>

                            <p className="text-[10px] mb-1 text-[#244C3C] sm:text-xs lg:text-sm">
                                {content.actualMeaning}
                            </p>

                        </div>

                    )}

                </>

            )}


            {/* Example Sentence */}
            {!isSentence && content.usage && (

                <>

                    <div className="border-t mb-1 border-[#DCD9CD] sm:mb-3"></div>

                    <div className="mb-4">

                        <p className="mb-1 tracking-wide font-semibold sm:text-xs lg:text-base lg:tracking-[1.5px] text-[10px] text-[#89958B] uppercase">
                            Usage
                        </p>

                        <p className="mb-1 break-words text-xs sm:text-sm lg:text-lg text-[#89958B] font-semibold leading-relaxed">
                            {content.usage}
                        </p>

                    </div>

                </>

            )}

            {/* example sentences for other levels */}
            {!isSentence && content.example && (
                <>
                   <div className="border-t mb-1 sm:mb-3 border-[#DCD9CD]"></div>
                   <div className="mb-4">
                       <p className="mb-1 tracking-wide font-semibold sm:text-xs lg:text-base lg:tracking-[1.5px] text-[10px] text-[#89958B] uppercase">Example Sentence</p>
                       <p className="mb-1 break-words text-xs sm:text-sm lg:text-lg text-[#89958B] font-semibold leading-relaxed">
                            {content.example}
                       </p>
                       <p className="mb-1 text-[10px] sm:text-xs lg:text-lg italic leading-relaxed text-[#89958B]">
                            {content.exampleMeaning}
                        </p>
                   </div>
                </>

            )}
            
            


            {/* Bottom Decorative */}
            <div className="flex flex-wrap justify-end mt-1 mb-2 lg:mb-0 text-[8px] tracking-wide font-medium gap-1 sm:gap-2 sm:text-xs lg:text-sm lg:tracking-widest">

                <span>Learn</span>
                <span>Practice</span>
                <span>Grow</span>

            </div>

        </div>
    );
}

export default PhraseCard;
