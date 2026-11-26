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
        <div className="relative flex shrink-0 min-h-[380px] flex-col rounded-3xl w-full bg-[#F7EEDF] shadow-xl p-6 overflow-hidden max-w-3xl cursor-pointer active:scale-99 transition-transform duration-200">

            {/* Heading */}
            <div className="mb-3 flex items-center justify-between">

                <h1 className="text-sm font-bold uppercase text-[#B96F50] tracking-[2px]">
                    {isSentence ? "Sentence of the Day" : "Idiom of the Day"}
                </h1>

                <button
                    onClick={handleListen}
                    type="button"
                    className="flex items-center border-2 border-[#B96F50] rounded-full text-sm font-bold px-4 py-2 bg-[#E8EEE5] gap-2 text-[#244C3C] hover:bg-[#DCE7D8] active:scale-85 transition-all duration-200 cursor-pointer"
                >
                    <span>♫</span>
                    Listen
                </button>

            </div>


            {/* Korean Title */}
            <div className="mb-3">

                <h2 className="text-4xl font-serif font-bold text-[#183F32] mb-3">
                    {content.korean}
                </h2>

                <p className="text-base tracking-wide text-[#768879]">
                    {content.pronunciation}
                </p>

            </div>


            {/* Divider */}
            <div className="mb-3 border-t border-[#DCD9CD]"></div>


            {/* Sentence and Idiom Content */}
            {isSentence ? (

                // Sentence Content
                <div className="mb-4">

                    <p className="mb-2 font-semibold uppercase text-sm tracking-[1.5px] text-[#89958B]">
                        Meaning
                    </p>

                    <p className="text-sm text-[#244C3C]">
                        {content.meaning}
                    </p>

                    <p className="mt-3 text-sm italic leading-relaxed text-[#89958B]">
                        {content.usage}
                    </p>

                </div>

            ) : (

                // Idiom Content
                <>

                    {/* Literal Meaning */}
                    <div className="mb-4">

                        <p className="mb-2 font-semibold uppercase text-sm tracking-[1.5px] text-[#89958B]">
                            Literal Meaning
                        </p>

                        <p className="text-sm text-[#244C3C]">
                            {content.meaning}
                        </p>

                    </div>


                    {/* Actual Meaning */}
                    {content.actualMeaning && (

                        <div className="mb-3">

                            <p className="tracking-[1.5px] mb-1 font-semibold uppercase text-base text-[#89958B]">
                                Actual Meaning
                            </p>

                            <p className="text-base text-[#244C3C]">
                                {content.actualMeaning}
                            </p>

                        </div>

                    )}

                </>

            )}


            {/* Example Sentence */}
            {!isSentence && content.example && (

                <>

                    <div className="border-t mb-3 border-[#DCD9CD]"></div>

                    <div className="mb-4">

                        <p className="mb-2 tracking-[1.5px] font-semibold text-base text-[#89958B] uppercase">
                            Example Sentence
                        </p>

                        <p className="mb-2 text-lg text-[#89958B] font-semibold leading-relaxed">
                            {content.example}
                        </p>

                        <p className="mb-2 text-sm italic leading-relaxed text-[#89958B]">
                            {content.exampleMeaning}
                        </p>

                    </div>

                </>

            )}


            {/* Bottom Decorative */}
            <div className="flex justify-end mt-1 text-sm tracking-widest font-medium gap-2">

                <span>Learn</span>
                <span>Practice</span>
                <span>Grow</span>

            </div>

        </div>
    );
}

export default PhraseCard;
