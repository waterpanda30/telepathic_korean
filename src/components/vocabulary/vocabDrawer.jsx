import React, { useState, useEffect, useRef} from "react";
import { getLearningProgress } from "../../learningProgress";
import { recordLearningActivity } from "../../learningProgress";

const VocabDrawer = ({ word, onClose,onSavedChange }) => {
  const [activeTab, setActiveTab] = useState("details");
  const [audioSpeed , setAudioSpeed] = useState(0.85);
  const [feedback , setFeedback] = useState(null);
  const [isSaved , setIsSaved] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recognizedText , setRecognizedText] = useState("");
  const [speechMessage , setSpeechMessage] = useState("");

  const [analytics, setAnalytics] = useState({
    timesReviewed : 0,
    learningStatus : "",
    reviewHistory :[],
    nextReviewDate : null,
  });

  const recognitionRef = useRef(null);


  // defining wordkey
  const wordKey = word ? (word.id?? word.korean) :null;
  const saveKey = word ? (word.korean || word.pattern || word.id) :null;

  // analytics useEffect
  useEffect(()=>{
    if (!wordKey){
      setAnalytics({
        timesReviewed : 0,
        learningStatus : "",
        reviewHistory :[],
        nextReviewDate : null,
      });
      setFeedback("");
      return;
    }

      // get saved data from local storage

      const savedData = localStorage.getItem(
        `telepathic-korean-analytics-${wordKey}`
      );

      // checks whether saved data exists or not 
      if (savedData){
        try{
          // convert json string into java obj
          const parseData = JSON.parse(savedData);

          // update analytics data
          setAnalytics({
            timesReviewed : parseData.timesReviewed ?? 0,
            learningStatus :parseData.learningStatus ?? "",
            reviewHistory : parseData.reviewHistory ?? [],
            nextReviewDate : parseData.nextReviewDate ?? null,

          });
          // update feedback state
          setFeedback(parseData.learningStatus ?? "");
        }catch{
          // remove invalid data
          localStorage.removeItem(
            `telepathic-korean-analytics-${wordKey}`
          );
          // reset analytics
          setAnalytics({
            timesReviewed: 0,
            learningStatus: "",
            reviewHistory: [],
            nextReviewDate: null,
          });
          setFeedback("");
        }
      }else{
        // set default analytics if no saved data is found
        setAnalytics({
          timesReviewed: 0,
          learningStatus: "",
          reviewHistory: [],
          nextReviewDate: null,
        });
        setFeedback("");

        }

  },[wordKey]);

  //  save status useEffect
  useEffect(()=>{
    if(!saveKey) {
      setIsSaved(false);
      return;
    }
    const savedWords = JSON.parse(
      localStorage.getItem("telepathic-korean-saved-words") || "[]"
    );
    setIsSaved(
      savedWords.some(item=>item._saveKey === saveKey)
    );
  },[saveKey])

  useEffect(()=>{
    return()=>{
      window.speechSynthesis?.cancel();
      recognitionRef.current?.abort();
      recognitionRef.current = null;
    };
  },[word]);


  if (!word) return null;

  const handleFeedback =(status) =>{
    if(!wordKey) return;
    const today = new Date();
    const reviewDate = today.toISOString().split("T")[0];
    const reviewInitials = {
      Easy :7,
      Medium : 3,
      Difficult : 1,
    };
    const nextDate = new Date(today);
    nextDate.setDate(nextDate.getDate() + reviewInitials[status]);

    const nextReviewDate = nextDate.toISOString().split("T")[0];

    const updatedAnalytics = {
      timesReviewed : analytics.timesReviewed + 1,
      learningStatus :status,
      reviewHistory : [
        { date: reviewDate, status},
        ...analytics.reviewHistory,
      ],
      nextReviewDate : nextReviewDate,
    };
    setAnalytics(updatedAnalytics);
    setFeedback(status);
    localStorage.setItem(
      `telepathic-korean-analytics-${wordKey}`,
      JSON.stringify(updatedAnalytics)
    );
    recordLearningActivity(wordKey);
  };

  // saved words
  const handleSavedWords = ()=>{
    if (!word || !saveKey) return;
    const savedWords = JSON.parse(
      localStorage.getItem("telepathic-korean-saved-words") || "[]"
    );
    let updatedWords;
    if(isSaved){
      updatedWords = savedWords.filter(
        item =>item._saveKey !== saveKey
      );
    } else{
      updatedWords =[
        ...savedWords,
        {...word, _saveKey : saveKey}
      ];
    }
    localStorage.setItem(
      "telepathic-korean-saved-words",
      JSON.stringify(updatedWords)
    );
    setIsSaved(!isSaved);
    onSavedChange?.(updatedWords);
  };

  // speech verification
  const handleSpeechVerification =()=> {
    if (recognitionRef.current) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if(!SpeechRecognition) {
      setSpeechMessage(
        "Speech Recognition is not supported in this browser."
      );
      return;
    }
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang ="ko-KR";
    recognition.continuous = false;
    recognition.interimResults = false;

    setRecognizedText("");
    setSpeechMessage("Listening...");

    recognition.onstart = ()=>{
      setIsListening(true);
    };

    recognition.onresult = (event) =>{
      const result = event.results[0][0].transcript;
      setRecognizedText(result);

      const normalize = (text)=>{
        return text.replace(/\s+/g, "").trim();
      };
      const targetWord = word.korean || word.pattern;
      if (targetWord && normalize(result)=== normalize(targetWord)) {
        setSpeechMessage("Your pronunciation was recognized!");
      } else{
        setSpeechMessage("Try again! keep practicing.")
      }
    };
    recognition.onerror =() =>{
      setIsListening(false);
      recognitionRef.current = null;
      setSpeechMessage(
        "Could not recognize speech. Please try again!"
      );
    };
    recognition.onend =()=>{
      setIsListening(false);
      recognitionRef.current = null;
    };
    recognition.start();
  };


  const handleListen = (text) => {
    if (!text || !("speechSynthesis" in window)) {
      return;
    }
    // stop previous speech
    window.speechSynthesis.cancel();
    // create korean speech
    const speech = new SpeechSynthesisUtterance(text);
    // set korean lang
    speech.lang = "ko-KR";
    // set speaking speed
    speech.rate = audioSpeed;
    // play audio
    window.speechSynthesis.speak(speech);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/30" onClick={onClose}>
      <div
        className="absolute top-0 right-0 w-[450px] max-w-[95vw] h-screen bg-[#FDF6E3] shadow-2xl border-l border-[#D8C5A5] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* drawer header */}
        <div className="p-6 border-b border-[#D8C5A5]">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-[#AC4711]">Word Details</h2>

            <button onClick={onClose} className="font-bold hover:bg-[#B0B0B0] rounded-full active:scale-95 cursor-pointer p-2 px-2">✕</button>
          </div>
        </div>

        {/* drawer content */}
        <div className="p-6">
          {/* tabs */}
          <div className="flex gap-2 mb-6 bg-[#E9DFC9] rounded-xl p-1">
            <button
              onClick={() => setActiveTab("details")}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all cursor-pointer ${
                activeTab === "details"
                  ? "bg-[#684306] text-white shadow-md"
                  : "text-[#684306] hover:bg-[#FDF6E3]"
              }`}
            >
              Word Details
            </button>

            <button
              onClick={() => setActiveTab("analytics")}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all cursor-pointer ${
                activeTab === "analytics"
                  ? "bg-[#684306] text-white shadow-md"
                  : "text-[#684306] hover:bg-[#FDF6E3]"
              }`}
            >
              Analytics
            </button>
          </div>
          {/* word info */}
          {activeTab === "details" && (
            <div className="bg-[#FFF9EC] border border-[#684306] rounded-2xl shadow-sm p-4">
              {/* part of speech */}
              <span className="text-sm font-bold tracking-wider uppercase px-3 py-1 rounded-full text-black bg-[#e9c2ac]">
                {word.partOfSpeech || "vocabulary"}
              </span>

              {/* korean word */}
              <h1 className="text-4xl font-extrabold mt-4 mr-3 text-[#7b2d04ce]">
                {word.korean || word.pattern}
              </h1>

              {/* pronunciation */}
              <p className="text-[#7b6852] mt-2">
                {word.pronunciation}
              </p>

              {/* meaning */}
              <div className="mt-5 border-t border-[#E5D5BB] pt-4">
                <p className="text-sm font-semibold text-[#604a32] uppercase">
                  Meaning
                </p>

                <p className="text-lg font-semibold text-[#76502E] mt-1">
                  {word.meaning || word.actualMeaning}
                </p>
              </div>

              {/* audio player */}
              <button
                onClick={() =>
                  handleListen(word.korean || word.pattern)
                }
                className="mt-4 px-4 py-2 bg-[#684306] text-white rounded-xl hover:bg-[#8a5b12] active:scale-85 duration-200 transition-all cursor-pointer"
              >
                🔊 Listen
              </button>

              {/* audio speed control */}
              <div className="mt-4">
                <p className="text-sm font-semibold text-[#604a32] mb-2">
                  Audio Speed

                </p>
                <div className="flex gap-2 flex-wrap justify-between">{[0.75,0.85,1,1.25,1.5].map((speed) => (
                  <button key={speed} 
                  onClick={()=>setAudioSpeed(speed)}
                  className={ `px-3 py-3 rounded-lg border text-sm font-semibold transition-all cursor-pointer ${
                    audioSpeed=== speed
                    ? "bg-[#684306] text-white border-[#684306]"
                    : "bg-white text-[#684306] border-[#D8C5A5] hover:bg-[#E9DFC9]"

                  }`}
                  >{speed} x </button>
                ))}
                  

                </div>

              </div>

              {/* speech verification */}
              <div className="mt-6 rounded-xl bg-[#FFF9EC] border border-[#D8C5A5] p-4">
                <h3 className="text-lg font-semibold text-[#684306]">Speech Practice</h3>
                <p className="text-sm text-[#806B50] mt-1">Speak the korean word shown above.</p>
                <button
                onClick={handleSpeechVerification}
                disabled={isListening}
                className="mt-3 rounded-lg bg-[#684306] text-white px-4 py-2 transition-all duration-200 hover:shadow-sm active:scale-95 disabled:opacity-50"
                >{isListening ? "Listening..." : "🎤 Start Speaking"}</button>

                {recognizedText && (
                  <p className="mt-3 text-sm text-[#684306]">Recognized: {recognizedText}</p>
                )}

                {speechMessage&&(
                  <p className="mt-2 text-sm text-[#AC4711]">{speechMessage}</p>
                )}
              </div>

              {/* conjugation */}
              {word.conjugations?.length > 0 && (
                <div className="mt-6">
                  <h2 className="text-xl font-bold text-[#AC4711] mb-4">
                    Conjugation
                  </h2>

                  <div className="space-y-3">
                    {word.conjugations.map((item, index) => (
                      <div
                        key={index}
                        className= "bg-white border border-[#D8C5A5] rounded-xl p-4 flex items-center justify-between"
                      >
                        <div>
                          <p className="text-sm text-[#92785C]">
                            {item.tense}
                          </p>

                          <p className="text-xl font-bold mt-1 text-[#AC4711]">
                            {item.korean}
                          </p>

                          <p className="text-sm text-[#76502E]">
                            {item.pronunciation}
                          </p>
                        </div>

                        <button
                          onClick={() => handleListen(item.korean)}
                          className="p-3 rounded-full border border-[#a6a606] bg-[#E9DFC9] text-[#684306] hover:bg-[#D8C5A5] transition-transform active:scale-85"
                        >
                          🔊
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* example sentence */}
              {word.example && (
                <div className="mt-6">
                  <h2 className="text-xl font-bold mb-4 text-[#AC4711]">
                    Example Sentence
                  </h2>

                  <div className="bg-white border border-[#E5D5BB] p-5 rounded-xl">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xl font-bold text-[#AC4711]">
                        {word.example}
                      </p>

                      <button
                        onClick={() => handleListen(word.example)}
                        className="shrink-0 p-3 rounded-full border border-[#a6a606] bg-[#E9DFC9] text-[#684306] hover:bg-[#D8C5A5] mt-2 transition-transform duration-200 active:scale-85"
                      >
                        🔊
                      </button>
                    </div>

                    <p className="text-sm  text-[#76502E]">
                      {word.translation}
                    </p>
                  </div>
                </div>
                
                
              )}
              {/* feedback section */}
              <div className="mt-6">
                <h2 className="text-xl font-bold text-[#AC4711] mb-3">
                  How difficult was this word?
                </h2>
                <div className="flex gap-2 flex-wrap">
                  {["Easy", "Medium", "Difficult"].map((option) =>
                  <button key={option}
                  onClick={()=>handleFeedback(option)}
                  className={`px-4 py-2 rounded-xl border font-semibold cursor-pointer transition-all duration-200 hover:shadow-sm active:scale-95 ${
                    feedback===option
                    ? "bg-[#684306] text-white border-[#684306]"
                    : "bg-white text-[#684306] border-[#D8C5A5] hover:bg-[#E9DFC9]"
                  }`}>
                    {option}</button>
                  )}
                </div>
                {feedback && (
                  <p className="mt-3 text-sm font-medium text-[#684306]">Your feedback: {feedback}</p>
                )}

              </div>
              {/* save for later */}
              <button onClick={handleSavedWords}
                className="mt-5 w-full py-3 rounded-xl border border-[#D8C5A5] font-semibold text-[#684306] hover:bg-[#E9DFC9] transition-all duration-200 hover:shadow-sm active:scale-95 cursor-pointer">
                  {isSaved ? "Remove from save" : "Save for Later"}
                </button>
            </div>
          )}

          {/* analytic tab */}
          {activeTab === "analytics" && (
            <div className="mt-5 space-y-5">

              {/* learning overview */}
              <div>
                <h2 className="text-lg font-bold text-[#AC4711] mb-3">Learning Overview</h2>
                <div className="grid grid-cols-2 gap-3">

                  {/* times reviewed */}
                  <div className="bg-[#FFF9EC] border border-[#D8C5A5] rounded-xl p-4">
                    <p className="text-sm text-[#806B50]">
                      Times Reviewed 
                    </p>
                    <p className="text-2xl font-bold text-[#684306] mt-2">{analytics.timesReviewed}</p>
                  </div>

                  {/* learning status */}
                  <div className="bg-[#FFF9EC] border border-[#D8C5A5] rounded-xl p-4">
                    <p className="text-sm text-[#806B50]">Learning Status</p>
                    <p className="text-lg font-bold text-[#684306] mt-2">{analytics.learningStatus || "Not Rated"}</p>
                  </div>
                </div>
              </div>

              {/* review history */}
              <div>
                <h2 className="text-lg font-bold text-[#684306] mb-3">Review History</h2>
                <div className="bg-[#FFF9EC] border border-[#D8C5A5] rounded-xl p-4">
                  {analytics.reviewHistory.length >0 ? (
                    analytics.reviewHistory.map((item, index) =>(
                      <p key={index} className="text-sm text-[#806B50] mb-2">{item.date} - {item.status}</p>
                    ))
                  ) :(
                    <p className="text-sm text-[#806B50]">No review history available yet.</p>
                  ) }
                  
                </div>
              </div>

              {/* Next review */}
              <div>
                <h2 className="text-lg font-bold text-[#AC4711] mb-3">Next Review</h2>
                <div className="bg-[#FFF9EC] border border-[#D8C5A5] rounded-xl p-4">
                  <p className="text-sm text-[#806B50]">{analytics.nextReviewDate ||"Your next revision date will appear here."}</p>
                </div>
              </div>
            </div>

          )}
        </div>
      </div>
    </div>
  );
};

export default VocabDrawer;
