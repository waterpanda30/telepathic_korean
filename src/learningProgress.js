const PROGRESS_KEY = "telepathic-korean-learning-progress";

// today date
const getTodayDate = ()=>{
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2,"0");
    const day = String(today.getDate()).padStart(2,"0");

    return `${year}-${month}-${day}`;
};

// yesterday date
const getYesterdayDate = ()=>{
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate()-1);
    const year = yesterday.getFullYear();
    const month = String(yesterday.getMonth()+1).padStart(2,"0");
    const day = String(yesterday.getDate()).padStart(2,"0");

    return `${year}-${month}-${day}`;
};

// storing data in local storage 
export const getLearningProgress = ()=>{
    const savedProgress = localStorage.getItem(PROGRESS_KEY);
    const progress = savedProgress ? JSON.parse(savedProgress) :
    {
        wordsLearned: [],
        streak : 0,
        lastActiveDate : null,
        activeDates : [],
    };

    if (!progress.activeDates) {
        progress.activeDates = [];
    }

    const today = getTodayDate();
    const yesterday = getYesterdayDate();

    if (progress.lastActiveDate !== today &&
        progress.lastActiveDate !== yesterday
    ) {
        progress.streak = 0;
        localStorage.setItem(
            PROGRESS_KEY,
            JSON.stringify(progress)
        );
    }
    return progress;

};

// recording learning activity
export const recordLearningActivity = (wordKey)=>{
    if (!wordKey) return;
    const progress = getLearningProgress();
    const today = getTodayDate();
    const yesterday = getYesterdayDate();

    // add today's date to active dates
    if (!progress.activeDates.includes(today)){
        progress.activeDates.push(today);
    }

    const normalizedWordKey = String(wordKey);

    if (!progress.wordsLearned.includes(normalizedWordKey)) {
        progress.wordsLearned.push(normalizedWordKey);
    }

    if (progress.lastActiveDate !== today){
        if (progress.lastActiveDate === yesterday){
            progress.streak +=1;   
        
    } else {
        progress.streak = 1;
    }
}
    progress.lastActiveDate=today;
    // saving the progress
    localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(progress)
    );
    // updating and notify progress to userbar
    window.dispatchEvent(
        new Event("learning-progress-updated")
    );
    return progress;
};

