const vocabularyData = {
    "Lower-Beginner" : {
        verbs : [
            {
                id : 1,
                korean : "먹다",
                pronunciation : "meokda",
                meaning : "To Eat",
                partOfSpeech : "verb",
                example: "저는 밥을 먹어요.",
                translation: "I eat rice.",
                conjugations: [
                    { tense: "Present", korean: "먹어요", pronunciation: "meogeoyo" },
                    { tense: "Past", korean: "먹었어요", pronunciation: "meogeosseoyo" },
                    { tense: "Future", korean: "먹을 거예요", pronunciation: "meogeul geoyeyo" }
                ],

            },

            {
                id : 2,
                korean : "마시다",
                pronunciation : "Mashida",
                meaning : "To Drink",
                partOfSpeech : "verb",
                example: "저는 물을 마셔요.",
                translation: "I drink water.",
                conjugations: [
                    { tense: "Present", korean: "마셔요", pronunciation: "masyeoyo" },
                    { tense: "Past", korean: "마셨어요", pronunciation: "masyeosseoyo" },
                    { tense: "Future", korean: "마실 거예요", pronunciation: "masil geoyeyo" }
                ],
            },
        
        ],
       adjectives : [
        { 
            id: 1, korean: "크다",
            pronunciation: "keuda",
            meaning: "Big",
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "커요" },
                { tense: "Past", korean: "컸어요" },
                { tense: "Future", korean: "클 거예요" }
            ],
        },

        { 
            id: 2,
            korean: "작다",
            pronunciation: "jakda",
            meaning: "Small",
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "작아요" },
                { tense: "Past", korean: "작았어요" },
                { tense: "Future", korean: "작을 거예요" }
            ],
        },

        { 
            id: 3,
             korean: "좋다",
            pronunciation: "jota",
            meaning: "Good",
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "좋아요" },
                { tense: "Past", korean: "좋았어요" },
                { tense: "Future", korean: "좋을 거예요" }
            ],
        },
        { 
            id: 4,
            korean: "나쁘다",
            pronunciation: "nappeuda",
            meaning: "Bad",
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "나빠요" },
                { tense: "Past", korean: "나빴어요" },
                { tense: "Future", korean: "나쁠 거예요" }
            ],
        },

        { 
            id: 5,
            korean: "예쁘다", 
            pronunciation: "yeppeuda", 
            meaning: "Pretty", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "예뻐요" },
                { tense: "Past", korean: "예뻤어요" },
                { tense: "Future", korean: "예쁠 거예요" }
], 
        },

        { 
            id: 6, 
            korean: "길다", 
            pronunciation: "gilda", 
            meaning: "Long", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "길어요" },
                { tense: "Past", korean: "길었어요" },
                { tense: "Future", korean: "길 거예요" }
            ], 
        },
        { 
            id: 7, 
            korean: "빠르다", 
            pronunciation: "ppareuda", 
            meaning: "Fast", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "빨라요" },
                { tense: "Past", korean: "빨랐어요" },
                { tense: "Future", korean: "빠를 거예요" }
            ],
        },
        { 
            id: 8, 
            korean: "느리다", 
            pronunciation: "neurida", 
            meaning: "Slow", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "느려요" },
                { tense: "Past", korean: "느렸어요" },
                { tense: "Future", korean: "느릴 거예요" }
            ],
        },

        { 
            id: 9, 
            korean: "춥다", 
            pronunciation: "chupda", 
            meaning: "Cold", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "추워요" },
                { tense: "Past", korean: "추웠어요" },
                { tense: "Future", korean: "추울 거예요" }
            ],
        },

        { 
            id: 10, 
            korean: "덥다", 
            pronunciation: "deopda", 
            meaning: "Hot", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "더워요" },
                { tense: "Past", korean: "더웠어요" },
                { tense: "Future", korean: "더울 거예요" }
            ],
        },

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
                conjugations: [
                    { tense: "Present", korean: "준비해요", pronunciation: "junbihaeyo" },
                    { tense: "Past", korean: "준비했어요", pronunciation: "junbihaesseoyo" },
                    { tense: "Future", korean: "준비할 거예요", pronunciation: "junbihal geoyeyo" }
                ],

            },

            {
                id : 2,
                korean : "선택하다",
                pronunciation : "seontaekhada",
                meaning : "To Choose",
                partOfSpeech : "verb",
                conjugations: [
                    { tense: "Present", korean: "선택해요", pronunciation: "seontaekhaeyo" },
                    { tense: "Past", korean: "선택했어요", pronunciation: "seontaekhaesseoyo" },
                    { tense: "Future", korean: "선택할 거예요", pronunciation: "seontaekhal geoyeyo" }
                ],
            }

        ],
        adjectives : [
            { 
                id: 1, 
                korean: "친절하다", 
                pronunciation: "chinjeolhada", 
                meaning: "Kind", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "친절해요" },
                    { tense: "Past", korean: "친절했어요" },
                    { tense: "Future", korean: "친절할 거예요" }
                ],
             },
            { 
                id: 2, 
                korean: "똑똑하다", 
                pronunciation: "ttokttokhada", 
                meaning: "Smart", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "똑똑해요" },
                    { tense: "Past", korean: "똑똑했어요" },
                    { tense: "Future", korean: "똑똑할 거예요" }
                ],
            },
            { 
                id: 3, 
                korean: "깨끗하다", 
                pronunciation: "kkaekkeuthada", 
                meaning: "Clean", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "깨끗해요" },
                    { tense: "Past", korean: "깨끗했어요" },
                    { tense: "Future", korean: "깨끗할 거예요" }
                ],
            },
            { 
                id: 4, 
                korean: "조용하다", 
                pronunciation: "joyonghada", 
                meaning: "Quiet", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "조용해요" },
                    { tense: "Past", korean: "조용했어요" },
                    { tense: "Future", korean: "조용할 거예요" }
                ],
            },
            { 
                id: 5, 
                korean: "시끄럽다", 
                pronunciation: "sikkeureopda", 
                meaning: "Noisy", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "시끄러워요" },
                    { tense: "Past", korean: "시끄러웠어요" },
                    { tense: "Future", korean: "시끄러울 거예요" }
                ], 
            },
            { 
                id: 6, 
                korean: "편하다", 
                pronunciation: "pyeonhada", 
                meaning: "Comfortable", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "편해요" },
                    { tense: "Past", korean: "편했어요" },
                    { tense: "Future", korean: "편할 거예요" }
                ], 
            },
            { 
                id: 7, 
                korean: "불편하다", 
                pronunciation: "bulpyeonhada", 
                meaning: "Uncomfortable", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "불편해요" },
                    {tense: "Past", korean: "불편했어요" },
                    { tense: "Future", korean: "불편할 거예요" }
                ], 
            },
            { 
                id: 8, 
                korean: "재미있다", 
                pronunciation: "jaemiitda", 
                meaning: "Interesting", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "재미있어요" },
                    { tense: "Past", korean: "재미있었어요" },
                    { tense: "Future", korean: "재미있을 거예요" }
                ],
            },
            { 
                id: 9, 
                korean: "어렵다", 
                pronunciation: "eoryeopda", 
                meaning: "Difficult", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "어려워요" },
                    { tense: "Past", korean: "어려웠어요" },
                    { tense: "Future", korean: "어려울 거예요" }
                ],

            },
            { 
                id: 10, 
                korean: "쉽다", 
                pronunciation: "swipda", 
                meaning: "Easy", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "쉬워요" },
                    { tense: "Past", korean: "쉬웠어요" },
                    { tense: "Future", korean: "쉬울 거예요" }
                ],

            },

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
                conjugations: [
                    { tense: "Present", korean: "해결해요", pronunciation: "haegyeolhaeyo" },
                    { tense: "Past", korean: "해결했어요", pronunciation: "haegyeolhaesseoyo" },
                    { tense: "Future", korean: "해결할 거예요", pronunciation: "haegyeolhal geoyeyo" }
                ],

            },
            
            {
                id : 2,
                korean : "유지하다",
                pronunciation : "yujihada",
                meaning : "To Maintain",
                partOfSpeech : "verb",
                conjugations: [
                    { tense: "Present", korean: "유지해요", pronunciation: "yujihaeyo" },
                    { tense: "Past", korean: "유지했어요", pronunciation: "yujihaesseoyo" },
                    { tense: "Future", korean: "유지할 거예요", pronunciation: "yujihal geoyeyo" }
                ],
            
            } 

        ],
        adjectives : [
            { 
                id: 1, 
                korean: "복잡하다", 
                pronunciation: "bokjaphada", 
                meaning: "Complicated", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "복잡해요" },
                    { tense: "Past", korean: "복잡했어요" },
                    { tense: "Future", korean: "복잡할 거예요" }
                ], 
            },
            { 
                id: 2, 
                korean: "적절하다", 
                pronunciation: "jeokjeolhada",
                meaning: "Appropriate", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "적절해요" },
                    { tense: "Past", korean: "적절했어요" },
                    { tense: "Future", korean: "적절할 거예요" }
                ], 
            },
            { 
                id: 3, 
                korean: "풍부하다", 
                pronunciation: "pungbuhada", 
                meaning: "Abundant", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "풍부해요" },
                    { tense: "Past", korean: "풍부했어요" },
                    { tense: "Future", korean: "풍부할 거예요" }
                ], 
            },
            { 
                id: 4, 
                korean: "부족하다", 
                pronunciation: "bujokhada", 
                meaning: "Insufficient", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "부족해요" },
                    { tense: "Past", korean: "부족했어요" },
                    { tense: "Future", korean: "부족할 거예요" }
                ], 
            },
            { 
                id: 5, 
                korean: "유익하다", 
                pronunciation: "yuikhada", 
                meaning: "Beneficial", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "유익해요" },
                    { tense: "Past", korean: "유익했어요" },
                    { tense: "Future", korean: "유익할 거예요" }
                ], 
            },
            { 
                id: 6, 
                korean: "심각하다", 
                pronunciation: "simgakhada", 
                meaning: "Serious", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "심각해요" },
                    { tense: "Past", korean: "심각했어요" },
                    { tense: "Future", korean: "심각할 거예요" }
                ], 
            },
            { 
                id: 7, 
                korean: "다양하다", 
                pronunciation: "dayanghada", 
                meaning: "Various", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "다양해요" },
                    { tense: "Past", korean: "다양했어요" },
                    { tense: "Future", korean: "다양할 거예요" }
                ], 
            },
            { 
                id: 8,
                korean: "자연스럽다", 
                pronunciation: "jayeonseureopda", 
                meaning: "Natural", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "자연스러워요" },
                    { tense: "Past", korean: "자연스러웠어요" },
                    { tense: "Future", korean: "자연스러울 거예요" }
                ],
 
            },
            { 
                id: 9, 
                korean: "불확실하다", 
                pronunciation: "bulhwaksilhada", 
                meaning: "Uncertain", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "불확실해요" },
                    { tense: "Past", korean: "불확실했어요" },
                    { tense: "Future", korean: "불확실할 거예요" }
                ],
            },
            { 
                id: 10, 
                korean: "효율적이다", 
                pronunciation: "hyoyuljeogida", 
                meaning: "Efficient", 
                partOfSpeech: "adjective",
                conjugations: [
                    { tense: "Present", korean: "효율적이에요" },
                    { tense: "Past", korean: "효율적이었어요" },
                    { tense: "Future", korean: "효율적일 거예요" }
                ],
            },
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
                conjugations: [
                    { tense: "Present", korean: "촉진해요", pronunciation: "chokjinhaeyo" },
                    { tense: "Past", korean: "촉진했어요", pronunciation: "chokjinhaesseoyo" },
                    { tense: "Future", korean: "촉진할 거예요", pronunciation: "chokjinhal geoyeyo" }
                ],
            },

            {
                id : 2,
                korean : "수립하다",
                pronunciation : "suribhada",
                meaning : "To Establish",
                partOfSpeech : "verb",
                conjugations: [
                    { tense: "Present", korean: "수립해요", pronunciation: "suriphaeyo" },
                    { tense: "Past", korean: "수립했어요", pronunciation: "suriphaesseoyo" },
                    { tense: "Future", korean: "수립할 거예요", pronunciation: "suriphal geoyeyo" }
                ],
            },
            

        ],
    adjectives : [
         { 
            id: 1, 
            korean: "획기적이다", 
            pronunciation: "hoikijeogida", 
            meaning: "Groundbreaking", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "획기적이에요" },
                { tense: "Past", korean: "획기적이었어요" },
                { tense: "Future", korean: "획기적일 거예요" }
            ],
        },
         { 
            id: 2, 
            korean: "탁월하다", 
            pronunciation: "tagwolhada", 
            meaning: "Outstanding", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "탁월해요" },
                { tense: "Past", korean: "탁월했어요" },
                { tense: "Future", korean: "탁월할 거예요" }
            ], 
        },
         { 
            id: 3, 
            korean: "불가피하다", 
            pronunciation: "bulgaphihada", 
            meaning: "Inevitable", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "불가피해요" },
                { tense: "Past", korean: "불가피했어요" },
                { tense: "Future", korean: "불가피할 거예요" }
            ],
 
        },
         { 
            id: 4, 
            korean: "모호하다", 
            pronunciation: "mohohada", 
            meaning: "Ambiguous", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "모호해요" },
                { tense: "Past", korean: "모호했어요" },
                { tense: "Future", korean: "모호할 거예요" }
            ], 
        },
         { 
            id: 5, 
            korean: "정교하다", 
            pronunciation: "jeonggyohada", 
            meaning: "Sophisticated", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "정교해요" },
                { tense: "Past", korean: "정교했어요" },
                { tense: "Future", korean: "정교할 거예요" }
            ],
        },

         { 
            id: 6, 
            korean: "현저하다", 
            pronunciation: "hyeonjeohada", 
            meaning: "Remarkable", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "현저해요" },
                { tense: "Past", korean: "현저했어요" },
                { tense: "Future", korean: "현저할 거예요" }
            ],
            
        },
         { 
            id: 7, 
            korean: "미흡하다", 
            pronunciation: "mihaphada", 
            meaning: "Insufficient", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "미흡해요" },
                { tense: "Past", korean: "미흡했어요" },
                { tense: "Future", korean: "미흡할 거예요" }
            ], 
        },
         { 
            id: 8, 
            korean: "광범위하다", 
            pronunciation: "gwangbeomwihada", 
            meaning: "Extensive", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "광범위해요" },
                { tense: "Past", korean: "광범위했어요" },
                { tense: "Future", korean: "광범위할 거예요" }
            ], 
        },
         { 
            id: 9, 
            korean: "급격하다", 
            pronunciation: "geupgyeokhada", 
            meaning: "Rapid", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "급격해요" },
                { tense: "Past", korean: "급격했어요" },
                { tense: "Future", korean: "급격할 거예요" }
            ], 
        },
         { 
            id: 10, 
            korean: "상당하다", 
            pronunciation: "sangdanghada", 
            meaning: "Considerable", 
            partOfSpeech: "adjective",
            conjugations: [
                { tense: "Present", korean: "상당해요" },
                { tense: "Past", korean: "상당했어요" },
                { tense: "Future", korean: "상당할 거예요" }
            ], 
        },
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
