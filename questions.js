// 题目数据库 - 10个关卡，50道题
const questionDatabase = {
    levels: [
        {
            id: 1,
            name: "新手入门",
            questions: [
                {
                    question: "中国的首都是哪里？",
                    options: ["上海", "广州", "北京", "深圳"],
                    correct: 2,
                    explanation: "北京是中国的首都，也是政治文化中心。"
                },
                {
                    question: "以下哪个不是水果？",
                    options: ["苹果", "香蕉", "土豆", "橘子"],
                    correct: 2,
                    explanation: "土豆属于蔬菜类，是植物的块茎。"
                },
                {
                    question: "一年有多少个月？",
                    options: ["10", "11", "12", "13"],
                    correct: 2,
                    explanation: "一年有12个月，这是国际通用的历法标准。"
                },
                {
                    question: "太阳从哪个方向升起？",
                    options: ["东方", "西方", "南方", "北方"],
                    correct: 0,
                    explanation: "由于地球自转方向是自西向东，所以太阳从东方升起。"
                },
                {
                    question: "水的化学式是什么？",
                    options: ["H2O", "CO2", "O2", "NaCl"],
                    correct: 0,
                    explanation: "水是由两个氢原子和一个氧原子组成的，化学式为H2O。"
                }
            ]
        },
        {
            id: 2,
            name: "科学常识",
            questions: [
                {
                    question: "人体最大的器官是什么？",
                    options: ["心脏", "肝脏", "皮肤", "肺"],
                    correct: 2,
                    explanation: "皮肤是人体最大的器官，覆盖全身，具有保护作用。"
                },
                {
                    question: "以下哪个是哺乳动物？",
                    options: ["鲸鱼", "企鹅", "鳄鱼", "鸽子"],
                    correct: 0,
                    explanation: "鲸鱼是哺乳动物，虽然生活在水中，但用肺呼吸、胎生哺乳。"
                },
                {
                    question: "光的传播速度是多少？",
                    options: ["30万公里/秒", "30公里/秒", "3万公里/秒", "300公里/秒"],
                    correct: 0,
                    explanation: "光在真空中的传播速度约为30万公里每秒。"
                },
                {
                    question: "植物进行光合作用需要什么？",
                    options: ["阳光", "水", "二氧化碳", "以上都是"],
                    correct: 3,
                    explanation: "光合作用需要阳光、水和二氧化碳，生成氧气和有机物。"
                },
                {
                    question: "地球的卫星是什么？",
                    options: ["太阳", "火星", "月球", "金星"],
                    correct: 2,
                    explanation: "月球是地球唯一的天然卫星，围绕地球公转。"
                }
            ]
        },
        {
            id: 3,
            name: "历史知识",
            questions: [
                {
                    question: "中国第一个皇帝是谁？",
                    options: ["唐太宗", "秦始皇", "汉武帝", "明太祖"],
                    correct: 1,
                    explanation: "秦始皇嬴政统一六国，建立了中国历史上第一个中央集权的封建王朝。"
                },
                {
                    question: "美国独立宣言在哪一年签署？",
                    options: ["1776年", "1789年", "1492年", "1812年"],
                    correct: 0,
                    explanation: "1776年7月4日，美国独立宣言正式签署，标志着美国的诞生。"
                },
                {
                    question: "哪位科学家提出了相对论？",
                    options: ["牛顿", "爱因斯坦", "居里夫人", "达尔文"],
                    correct: 1,
                    explanation: "阿尔伯特·爱因斯坦提出了狭义相对论和广义相对论。"
                },
                {
                    question: "郑和下西洋发生在哪个朝代？",
                    options: ["唐朝", "宋朝", "明朝", "清朝"],
                    correct: 2,
                    explanation: "明朝永乐年间，郑和七次下西洋，促进了中外交流。"
                },
                {
                    question: "第一次世界大战爆发于哪一年？",
                    options: ["1914年", "1939年", "1905年", "1918年"],
                    correct: 0,
                    explanation: "第一次世界大战于1914年7月28日爆发，1918年11月11日结束。"
                }
            ]
        },
        {
            id: 4,
            name: "地理探索",
            questions: [
                {
                    question: "世界上最大的海洋是什么？",
                    options: ["大西洋", "印度洋", "太平洋", "北冰洋"],
                    correct: 2,
                    explanation: "太平洋是世界上最大、最深的海洋，覆盖地球约46%的水面。"
                },
                {
                    question: "世界上最长的河流是哪条？",
                    options: ["亚马逊河", "尼罗河", "长江", "密西西比河"],
                    correct: 1,
                    explanation: "尼罗河全长约6650公里，是世界上最长的河流。"
                },
                {
                    question: "中国的最高峰是哪座？",
                    options: ["泰山", "华山", "珠穆朗玛峰", "黄山"],
                    correct: 2,
                    explanation: "珠穆朗玛峰海拔8848.86米，是世界最高峰，位于中尼边境。"
                },
                {
                    question: "以下哪个国家被称为'枫叶之国'？",
                    options: ["日本", "加拿大", "澳大利亚", "瑞士"],
                    correct: 1,
                    explanation: "加拿大国旗上有枫叶图案，枫树是加拿大的国树，故称'枫叶之国'。"
                },
                {
                    question: "赤道穿过以下哪个大洲？",
                    options: ["欧洲", "北美洲", "非洲", "南极洲"],
                    correct: 2,
                    explanation: "赤道穿过非洲、亚洲、大洋洲和南美洲，其中非洲是主要经过的大陆。"
                }
            ]
        },
        {
            id: 5,
            name: "文学艺术",
            questions: [
                {
                    question: "《红楼梦》的作者是谁？",
                    options: ["曹雪芹", "施耐庵", "罗贯中", "吴承恩"],
                    correct: 0,
                    explanation: "《红楼梦》是清代作家曹雪芹创作的长篇小说，中国古典四大名著之一。"
                },
                {
                    question: "莎士比亚的四大悲剧不包括以下哪部？",
                    options: ["哈姆雷特", "李尔王", "麦克白", "仲夏夜之梦"],
                    correct: 3,
                    explanation: "莎士比亚四大悲剧是《哈姆雷特》、《奥赛罗》、《李尔王》、《麦克白》。《仲夏夜之梦》是喜剧。"
                },
                {
                    question: "名画《蒙娜丽莎》的作者是谁？",
                    options: ["达芬奇", "梵高", "毕加索", "米开朗基罗"],
                    correct: 0,
                    explanation: "《蒙娜丽莎》是意大利文艺复兴时期画家列奥纳多·达·芬奇的油画作品。"
                },
                {
                    question: "中国第一部诗歌总集是什么？",
                    options: ["楚辞", "诗经", "唐诗三百首", "全唐诗"],
                    correct: 1,
                    explanation: "《诗经》是中国第一部诗歌总集，收录了西周初年至春秋中叶的诗歌。"
                },
                {
                    question: "贝多芬的第九交响曲又称为？",
                    options: ["命运交响曲", "英雄交响曲", "田园交响曲", "合唱交响曲"],
                    correct: 3,
                    explanation: "贝多芬的《d小调第九交响曲》因第四乐章加入了合唱，又被称为《合唱交响曲》。"
                }
            ]
        },
        {
            id: 6,
            name: "数学逻辑",
            questions: [
                {
                    question: "一个圆的周长公式是什么？",
                    options: ["πr²", "2πr", "πd", "2πd"],
                    correct: 1,
                    explanation: "圆的周长公式是C=2πr，其中r是半径，π是圆周率。"
                },
                {
                    question: "以下哪个是质数？",
                    options: ["1", "9", "17", "21"],
                    correct: 2,
                    explanation: "质数是大于1的自然数，除了1和它自身外，不能被其他自然数整除。17是质数。"
                },
                {
                    question: "三角形的内角和是多少度？",
                    options: ["90°", "180°", "270°", "360°"],
                    correct: 1,
                    explanation: "三角形的内角和总是180度，这是平面几何的基本定理。"
                },
                {
                    question: "二进制数1010对应的十进制数是多少？",
                    options: ["8", "10", "12", "14"],
                    correct: 1,
                    explanation: "二进制1010 = 1×2³ + 0×2² + 1×2¹ + 0×2⁰ = 8+0+2+0 = 10。"
                },
                {
                    question: "勾股定理适用于什么三角形？",
                    options: ["等边三角形", "等腰三角形", "直角三角形", "钝角三角形"],
                    correct: 2,
                    explanation: "勾股定理只适用于直角三角形，即有一个角为90度的三角形。"
                }
            ]
        },
        {
            id: 7,
            name: "体育竞技",
            questions: [
                {
                    question: "奥运会的格言是什么？",
                    options: ["更快、更高、更强", "和平、友谊、进步", "同一个世界，同一个梦想", "重在参与"],
                    correct: 0,
                    explanation: "奥运会的格言是'更快、更高、更强'（拉丁文：Citius, Altius, Fortius）。"
                },
                {
                    question: "一场篮球比赛每队上场几名球员？",
                    options: ["4", "5", "6", "7"],
                    correct: 1,
                    explanation: "标准的篮球比赛中，每队同时上场5名球员。"
                },
                {
                    question: "以下哪个不是足球比赛的位置？",
                    options: ["前锋", "中锋", "后卫", "投手"],
                    correct: 3,
                    explanation: "投手是棒球比赛中的位置，足球比赛中没有这个位置。"
                },
                {
                    question: "乒乓球比赛每局打多少分？",
                    options: ["11分", "15分", "21分", "25分"],
                    correct: 0,
                    explanation: "自2001年9月1日起，国际乒联将乒乓球比赛每局分数从21分改为11分。"
                },
                {
                    question: "游泳比赛中不包含以下哪种泳姿？",
                    options: ["自由泳", "蛙泳", "蝶泳", "狗刨式"],
                    correct: 3,
                    explanation: "正规游泳比赛包括自由泳、蛙泳、蝶泳和仰泳，狗刨式不是比赛泳姿。"
                }
            ]
        },
        {
            id: 8,
            name: "生活常识",
            questions: [
                {
                    question: "以下哪种食物富含维生素C？",
                    options: ["苹果", "牛奶", "鸡蛋", "橙子"],
                    correct: 3,
                    explanation: "橙子、柠檬、猕猴桃等水果富含维生素C，有助于增强免疫力。"
                },
                {
                    question: "遇到火灾时应该拨打什么电话？",
                    options: ["110", "119", "120", "122"],
                    correct: 1,
                    explanation: "119是中国的火警电话，用于报告火灾和请求消防救助。"
                },
                {
                    question: "人体正常的体温大约是多少摄氏度？",
                    options: ["35℃", "36.5℃", "38℃", "40℃"],
                    correct: 1,
                    explanation: "正常人体温在36-37℃之间，最常用的是36.5℃作为标准参考。"
                },
                {
                    question: "以下哪个不是可回收垃圾？",
                    options: ["废纸", "塑料瓶", "玻璃", "电池"],
                    correct: 3,
                    explanation: "电池属于有害垃圾，需要特殊处理，不能随意丢弃或混入可回收垃圾。"
                },
                {
                    question: "一天应该喝多少水比较合适？",
                    options: ["500毫升", "1升", "1.5-2升", "3升以上"],
                    correct: 2,
                    explanation: "成年人每天需要喝1.5-2升水，具体根据活动量和天气有所变化。"
                }
            ]
        },
        {
            id: 9,
            name: "影视娱乐",
            questions: [
                {
                    question: "电影《泰坦尼克号》的导演是谁？",
                    options: ["史蒂文·斯皮尔伯格", "詹姆斯·卡梅隆", "克里斯托弗·诺兰", "彼得·杰克逊"],
                    correct: 1,
                    explanation: "《泰坦尼克号》是詹姆斯·卡梅隆执导的经典爱情灾难电影。"
                },
                {
                    question: "以下哪个是漫威超级英雄？",
                    options: ["蝙蝠侠", "超人", "蜘蛛侠", "闪电侠"],
                    correct: 2,
                    explanation: "蜘蛛侠是漫威漫画的超级英雄，而蝙蝠侠、超人、闪电侠属于DC漫画。"
                },
                {
                    question: "《哈利·波特》系列小说的作者是谁？",
                    options: ["J.R.R.托尔金", "J.K.罗琳", "乔治·R·R·马丁", "刘易斯"],
                    correct: 1,
                    explanation: "J.K.罗琳是英国作家，《哈利·波特》系列小说的创作者。"
                },
                {
                    question: "中国第一部国产动画长片是什么？",
                    options: ["大闹天宫", "铁扇公主", "哪吒闹海", "小蝌蚪找妈妈"],
                    correct: 1,
                    explanation: "1941年制作的《铁扇公主》是中国第一部动画长片，也是亚洲第一部动画长片。"
                },
                {
                    question: "奥斯卡金像奖是哪个国家的电影奖项？",
                    options: ["英国", "法国", "美国", "国际"],
                    correct: 2,
                    explanation: "奥斯卡金像奖是美国电影艺术与科学学院颁发的年度电影奖项。"
                }
            ]
        },
        {
            id: 10,
            name: "终极挑战",
            questions: [
                {
                    question: "计算机科学中，AI指的是什么？",
                    options: ["自动识别", "人工智能", "算法优化", "信息分析"],
                    correct: 1,
                    explanation: "AI是Artificial Intelligence的缩写，即人工智能。"
                },
                {
                    question: "以下哪个不是编程语言？",
                    options: ["Python", "Java", "Photoshop", "C++"],
                    correct: 2,
                    explanation: "Photoshop是图像处理软件，不是编程语言。"
                },
                {
                    question: "互联网的英文缩写是什么？",
                    options: ["WWW", "HTTP", "Internet", "URL"],
                    correct: 2,
                    explanation: "Internet是互联网的标准英文名称，WWW是万维网。"
                },
                {
                    question: "以下哪个是中国的航天发射基地？",
                    options: ["肯尼迪航天中心", "拜科努尔航天发射场", "酒泉卫星发射中心", "种子岛航天中心"],
                    correct: 2,
                    explanation: "酒泉卫星发射中心是中国创建最早、规模最大的综合型导弹、卫星发射中心。"
                },
                {
                    question: "相对论是谁提出的？",
                    options: ["牛顿", "爱因斯坦", "霍金", "居里夫人"],
                    correct: 1,
                    explanation: "阿尔伯特·爱因斯坦在1905年和1915年分别提出了狭义相对论和广义相对论。"
                }
            ]
        }
    ]
};

// 获取指定关卡的问题
function getQuestionsByLevel(level) {
    const levelData = questionDatabase.levels[level - 1];
    return levelData ? levelData.questions : [];
}

// 获取总关卡数
function getTotalLevels() {
    return questionDatabase.levels.length;
}

// 获取关卡名称
function getLevelName(level) {
    const levelData = questionDatabase.levels[level - 1];
    return levelData ? levelData.name : `关卡${level}`;
}