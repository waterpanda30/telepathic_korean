const grammarData = {
    "Lower-Beginner" : {
        patterns : [
            {
                id : 1,
                pattern : "-고 싶다",
                meaning : "want to do something",
                example : "한국에 가고 싶어요.",
                exampleMeaning : "I want to go to Korea.",

            },

            {
                id : 2,
                pattern : "-(으)세요",
                meaning : "please do something",
                example : "여기에 앉으세요.",
                exampleMeaning : "Please sit here.",
            }
        ]
    },
    "Beginner" : {
        patterns : [
            {
                id : 1,
                pattern : "-(으)ㄹ 수 있다",
                meaning : "can/ be able to do something",
                example : "한국어를 읽을 수 있어요.",
                exampleMeaning : "I can read Korean."
            },
            {
                id : 2,
                pattern : "-아/어야 하다",
                meaning : "must/ have to do",
                example : "숙제를 해야 해요.",
                exampleMeaning : "I have to do homework."
            }
        ]
    },

    "Intermediate" : {
        patterns : [
            {
                id : 1,
                pattern : "-기 때문에",
                meaning : "Since/ because",
                example : "비가 오기 때문에 집에 있어요.",
                exampleMeaning : "I am at home because it is raining."

            },
            {
                id : 2,
                pattern : "-(으)ㄴ/는 반면에",
                meaning : "whereas / on the other hand",
                example : "형은 조용한 반면에 동생은 활발해요.",
                exampleMeaning : "The elder brother is quiet whereas the younger one is active."
            }
        ]
    },

    "Advanced" : {
        patterns : [
            {
                id : 1,
                pattern : "-(으)ㄹ 뿐만 아니라",
                meaning : "Not only... but also",
                example : "그는 공부를 잘할 뿐만 아니라 운동도 잘해요.",
                exampleMeaning : "He is not only good at studies but also good at sports."
            },
            {
                id : 2,
                pattern : "-는 데 그치지 않고",
                meaning : "not stopping at/ Going beyond",
                example : "이 기술은 시간을 줄이는 데 그치지 않고 비용도 절약해 줘요.",
                exampleMeaning : "This technology does not stop at saving time its cost is cheap as well."
            }
        ]
    }

}

export default grammarData;