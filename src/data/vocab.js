const vocabularyData = {
    "Lower-Beginner" : {
        verbs : [
            {
                id : 1,
                korean : "먹다",
                pronunciation : "meokda",
                meaning : "To Eat",
                partOfSpeech : "verb",

            },

            {
                id : 2,
                korean : "마시다",
                pronunciation : "Mashida",
                meaning : "To Drink",
                partOfSpeech : "verb",
            },
        
        ],
       adjectives : [
        { id: 1, korean: "크다", pronunciation: "keuda", meaning: "Big", partOfSpeech: "adjective" },
        { id: 2, korean: "작다", pronunciation: "jakda", meaning: "Small", partOfSpeech: "adjective" },
        { id: 3, korean: "좋다", pronunciation: "jota", meaning: "Good", partOfSpeech: "adjective" },
        { id: 4, korean: "나쁘다", pronunciation: "nappeuda", meaning: "Bad", partOfSpeech: "adjective" },
        { id: 5, korean: "예쁘다", pronunciation: "yeppeuda", meaning: "Pretty", partOfSpeech: "adjective" },
        { id: 6, korean: "길다", pronunciation: "gilda", meaning: "Long", partOfSpeech: "adjective" },
        { id: 7, korean: "빠르다", pronunciation: "ppareuda", meaning: "Fast", partOfSpeech: "adjective" },
        { id: 8, korean: "느리다", pronunciation: "neurida", meaning: "Slow", partOfSpeech: "adjective" },
        { id: 9, korean: "춥다", pronunciation: "chupda", meaning: "Cold", partOfSpeech: "adjective" },
        { id: 10, korean: "덥다", pronunciation: "deopda", meaning: "Hot", partOfSpeech: "adjective" },

       ],
       adverbs : [
        { id: 1, korean: "빨리", pronunciation: "ppalli", meaning: "Quickly", partOfSpeech: "adverb" },
        { id: 2, korean: "천천히", pronunciation: "cheoncheonhi", meaning: "Slowly", partOfSpeech: "adverb" },
        { id: 3, korean: "잘", pronunciation: "jal", meaning: "Well", partOfSpeech: "adverb" },
        { id: 4, korean: "많이", pronunciation: "mani", meaning: "A Lot", partOfSpeech: "adverb" },
        { id: 5, korean: "조금", pronunciation: "jogeum", meaning: "A Little", partOfSpeech: "adverb" },
        { id: 6, korean: "항상", pronunciation: "hangsang", meaning: "Always", partOfSpeech: "adverb" },
        { id: 7, korean: "자주", pronunciation: "jaju", meaning: "Often", partOfSpeech: "adverb" },
        { id: 8, korean: "가끔", pronunciation: "gakkeum", meaning: "Sometimes", partOfSpeech: "adverb" },
        { id: 9, korean: "아직", pronunciation: "ajik", meaning: "Still / Yet", partOfSpeech: "adverb" },
        { id: 10, korean: "벌써", pronunciation: "beolsseo", meaning: "Already", partOfSpeech: "adverb" },
       ],
    },


    "Beginner" : {
        verbs : [
            {
                id : 1,
                korean : "준비하다",
                pronunciation : "junbihada",
                meaning : "To Prepare",
                partOfSpeech : "verb",

            },

            {
                id : 2,
                korean : "선택하다",
                pronunciation : "seontaekhada",
                meaning : "To Choose",
                partOfSpeech : "verb",
            }

        ],
        adjectives : [
            { id: 1, korean: "친절하다", pronunciation: "chinjeolhada", meaning: "Kind", partOfSpeech: "adjective" },
            { id: 2, korean: "똑똑하다", pronunciation: "ttokttokhada", meaning: "Smart", partOfSpeech: "adjective" },
            { id: 3, korean: "깨끗하다", pronunciation: "kkaekkeuthada", meaning: "Clean", partOfSpeech: "adjective" },
            { id: 4, korean: "조용하다", pronunciation: "joyonghada", meaning: "Quiet", partOfSpeech: "adjective" },
            { id: 5, korean: "시끄럽다", pronunciation: "sikkeureopda", meaning: "Noisy", partOfSpeech: "adjective" },
            { id: 6, korean: "편하다", pronunciation: "pyeonhada", meaning: "Comfortable", partOfSpeech: "adjective" },
            { id: 7, korean: "불편하다", pronunciation: "bulpyeonhada", meaning: "Uncomfortable", partOfSpeech: "adjective" },
            { id: 8, korean: "재미있다", pronunciation: "jaemiitda", meaning: "Interesting", partOfSpeech: "adjective" },
            { id: 9, korean: "어렵다", pronunciation: "eoryeopda", meaning: "Difficult", partOfSpeech: "adjective" },
            { id: 10, korean: "쉽다", pronunciation: "swipda", meaning: "Easy", partOfSpeech: "adjective" },

        ],
        adverbs : [
            { id: 1, korean: "함께", pronunciation: "hamkke", meaning: "Together", partOfSpeech: "adverb" },
            { id: 2, korean: "혼자", pronunciation: "honja", meaning: "Alone", partOfSpeech: "adverb" },
            { id: 3, korean: "매일", pronunciation: "maeil", meaning: "Every Day", partOfSpeech: "adverb" },
            { id: 4, korean: "매주", pronunciation: "maeju", meaning: "Every Week", partOfSpeech: "adverb" },
            { id: 5, korean: "갑자기", pronunciation: "gapjagi", meaning: "Suddenly", partOfSpeech: "adverb" },
            { id: 6, korean: "특히", pronunciation: "teukhi", meaning: "Especially", partOfSpeech: "adverb" },
            { id: 7, korean: "직접", pronunciation: "jikjeop", meaning: "Directly", partOfSpeech: "adverb" },
            { id: 8, korean: "아마", pronunciation: "ama", meaning: "Probably", partOfSpeech: "adverb" },
            { id: 9, korean: "정말", pronunciation: "jeongmal", meaning: "Really", partOfSpeech: "adverb" },
            { id: 10, korean: "거의", pronunciation: "geoui", meaning: "Almost", partOfSpeech: "adverb" },
        ],
    },
    

    "Intermediate" : {
        verbs : [
            {
                id : 1,
                korean : "해결하다",
                pronunciation : "haegyeolhada",
                meaning : "To Solve",
                partOfSpeech : "verb",

            },
            
            {
                id : 2,
                korean : "유지하다",
                pronunciation : "yujihada",
                meaning : "To Maintain",
                partOfSpeech : "verb",
            
            } 

        ],
        adjectives : [
            { id: 1, korean: "복잡하다", pronunciation: "bokjaphada", meaning: "Complicated", partOfSpeech: "adjective" },
            { id: 2, korean: "적절하다", pronunciation: "jeokjeolhada", meaning: "Appropriate", partOfSpeech: "adjective" },
            { id: 3, korean: "풍부하다", pronunciation: "pungbuhada", meaning: "Abundant", partOfSpeech: "adjective" },
            { id: 4, korean: "부족하다", pronunciation: "bujokhada", meaning: "Insufficient", partOfSpeech: "adjective" },
            { id: 5, korean: "유익하다", pronunciation: "yuikhada", meaning: "Beneficial", partOfSpeech: "adjective" },
            { id: 6, korean: "심각하다", pronunciation: "simgakhada", meaning: "Serious", partOfSpeech: "adjective" },
            { id: 7, korean: "다양하다", pronunciation: "dayanghada", meaning: "Various", partOfSpeech: "adjective" },
            { id: 8, korean: "자연스럽다", pronunciation: "jayeonseureopda", meaning: "Natural", partOfSpeech: "adjective" },
            { id: 9, korean: "불확실하다", pronunciation: "bulhwaksilhada", meaning: "Uncertain", partOfSpeech: "adjective" },
            { id: 10, korean: "효율적이다", pronunciation: "hyoyuljeogida", meaning: "Efficient", partOfSpeech: "adjective" },
        ],
        adverbs : [
            { id: 1, korean: "점차", pronunciation: "jeomcha", meaning: "Gradually", partOfSpeech: "adverb" },
            { id: 2, korean: "꾸준히", pronunciation: "kk준hi", meaning: "Consistently", partOfSpeech: "adverb" },
            { id: 3, korean: "상당히", pronunciation: "sangdanghi", meaning: "Considerably", partOfSpeech: "adverb" },
            { id: 4, korean: "대체로", pronunciation: "daeche-ro", meaning: "Generally", partOfSpeech: "adverb" },
            { id: 5, korean: "반드시", pronunciation: "bandeusi", meaning: "Certainly", partOfSpeech: "adverb" },
            { id: 6, korean: "오히려", pronunciation: "ohiryeo", meaning: "Rather", partOfSpeech: "adverb" },
            { id: 7, korean: "실제로", pronunciation: "siljero", meaning: "Actually", partOfSpeech: "adverb" },
            { id: 8, korean: "자연스럽게", pronunciation: "jayeonseureopge", meaning: "Naturally", partOfSpeech: "adverb" },
            { id: 9, korean: "적극적으로", pronunciation: "jeokgeukjeogeuro", meaning: "Actively", partOfSpeech: "adverb" },
            { id: 10, korean: "효과적으로", pronunciation: "hyogwajeogeuro", meaning: "Effectively", partOfSpeech: "adverb" },
        ],
    },

    "Advanced" : {
        verbs : [
            {
                id : 1,
                korean : "촉진하다",
                pronunciation: "chokjinhanda",
                meaning : "To Promote",
                partOfSpeech : "verb",
            },

            {
                id : 2,
                korean : "수립하다",
                pronunciation : "suribhada",
                meaning : "To Establish",
                partOfSpeech : "verb",
            },
            

        ],
    adjectives : [
         { id: 1, korean: "획기적이다", pronunciation: "hoikijeogida", meaning: "Groundbreaking", partOfSpeech: "adjective" },
         { id: 2, korean: "탁월하다", pronunciation: "tagwolhada", meaning: "Outstanding", partOfSpeech: "adjective" },
         { id: 3, korean: "불가피하다", pronunciation: "bulgaphihada", meaning: "Inevitable", partOfSpeech: "adjective" },
         { id: 4, korean: "모호하다", pronunciation: "moh하다", meaning: "Ambiguous", partOfSpeech: "adjective" },
         { id: 5, korean: "정교하다", pronunciation: "jeonggyohada", meaning: "Sophisticated", partOfSpeech: "adjective" },
         { id: 6, korean: "현저하다", pronunciation: "hyeonjeohada", meaning: "Remarkable", partOfSpeech: "adjective" },
         { id: 7, korean: "미흡하다", pronunciation: "mihaphada", meaning: "Insufficient", partOfSpeech: "adjective" },
         { id: 8, korean: "광범위하다", pronunciation: "gwangbeomwihada", meaning: "Extensive", partOfSpeech: "adjective" },
         { id: 9, korean: "급격하다", pronunciation: "geupgyeokhada", meaning: "Rapid", partOfSpeech: "adjective" },
         { id: 10, korean: "상당하다", pronunciation: "sangdanghada", meaning: "Considerable", partOfSpeech: "adjective" },
    ],
    adverbs : [
        { id: 1, korean: "궁극적으로", pronunciation: "gunggeukjeogeuro", meaning: "Ultimately", partOfSpeech: "adverb" },
        { id: 2, korean: "근본적으로", pronunciation: "geunbonjeogeuro", meaning: "Fundamentally", partOfSpeech: "adverb" },
        { id: 3, korean: "획기적으로", pronunciation: "hoikijeogeuro", meaning: "Innovatively", partOfSpeech: "adverb" },
        { id: 4, korean: "현저히", pronunciation: "hyeonjeohi", meaning: "Significantly", partOfSpeech: "adverb" },
        { id: 5, korean: "불가피하게", pronunciation: "bulgaphihage", meaning: "Inevitably", partOfSpeech: "adverb" },
        { id: 6, korean: "체계적으로", pronunciation: "chegyejeogeuro", meaning: "Systematically", partOfSpeech: "adverb" },
        { id: 7, korean: "전반적으로", pronunciation: "jeonbanjeogeuro", meaning: "Overall", partOfSpeech: "adverb" },
        { id: 8, korean: "상대적으로", pronunciation: "sangdaejeogeuro", meaning: "Relatively", partOfSpeech: "adverb" },
        { id: 9, korean: "지속적으로", pronunciation: "jisokjeogeuro", meaning: "Continuously", partOfSpeech: "adverb" },
        { id: 10, korean: "점진적으로", pronunciation: "jeomjinjeogeuro", meaning: "Progressively", partOfSpeech: "adverb" },
    ],
    
    }

   
}
export default vocabularyData;
