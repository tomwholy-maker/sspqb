// 固体物理题库数据
const questions = [
    // 第一章 晶体结构
    {
        id: 1,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "晶体的基本特征是什么？",
        content: "晶体的基本特征是什么？",
        options: [
            "原子排列无序",
            "原子排列具有周期性",
            "没有固定的熔点",
            "各向同性"
        ],
        answer: 1,
        explanation: "晶体的基本特征是原子排列具有周期性，这是晶体与非晶体的根本区别。晶体具有固定的熔点，而非晶体没有；晶体通常具有各向异性，而非晶体是各向同性的。"
    },
    {
        id: 2,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "金刚石结构的配位数是多少？",
        content: "金刚石结构的配位数是多少？",
        options: [
            "4",
            "6",
            "8",
            "12"
        ],
        answer: 0,
        explanation: "金刚石结构中，每个碳原子与周围4个碳原子形成共价键，因此配位数为4。而面心立方结构的配位数为12，体心立方结构的配位数为8。"
    },
    {
        id: 3,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "晶面指数的定义是什么？",
        content: "晶面指数的定义是什么？",
        options: [
            "晶面与坐标轴截距的倒数",
            "晶面与坐标轴截距的整数比",
            "晶面与坐标轴截距的倒数的最小整数比",
            "晶面与坐标轴截距的最小整数比"
        ],
        answer: 2,
        explanation: "晶面指数是晶面与三个坐标轴截距的倒数的最小整数比，通常用(hkl)表示。例如，与x轴截距为a，y轴截距为b，z轴截距为c的晶面，其晶面指数为(111)。"
    },
    {
        id: 4,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "体心立方结构的致密度是多少？",
        content: "体心立方结构的致密度是多少？",
        options: [
            "0.52",
            "0.68",
            "0.74",
            "0.86"
        ],
        answer: 1,
        explanation: "体心立方结构的致密度为0.68，面心立方结构的致密度为0.74，密排六方结构的致密度也为0.74，简单立方结构的致密度为0.52。"
    },
    
    // 第二章 固体的结合
    {
        id: 5,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "以下哪种结合方式是金属晶体的主要结合方式？",
        content: "以下哪种结合方式是金属晶体的主要结合方式？",
        options: [
            "离子键结合",
            "共价键结合",
            "金属键结合",
            "范德华结合"
        ],
        answer: 2,
        explanation: "金属晶体的主要结合方式是金属键结合，其中自由电子在整个晶体中运动，形成电子气，与正离子实之间产生库仑吸引力。离子键结合主要存在于离子晶体中，共价键结合主要存在于共价晶体中，范德华结合则是分子晶体的主要结合方式。"
    },
    {
        id: 6,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "氢键结合属于以下哪种结合类型？",
        content: "氢键结合属于以下哪种结合类型？",
        options: [
            "离子键结合",
            "共价键结合",
            "金属键结合",
            "范德华结合"
        ],
        answer: 3,
        explanation: "氢键结合是一种特殊的范德华结合，它是由氢原子与电负性很强的原子（如F、O、N等）形成共价键后，氢原子的部分正电荷与另一分子中电负性很强的原子之间产生的吸引力。"
    },
    {
        id: 7,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "离子晶体的结合能主要来自于什么？",
        content: "离子晶体的结合能主要来自于什么？",
        options: [
            "电子与离子之间的库仑吸引力",
            "离子与离子之间的库仑吸引力",
            "电子与电子之间的排斥力",
            "离子与离子之间的排斥力"
        ],
        answer: 1,
        explanation: "离子晶体的结合能主要来自于正离子与负离子之间的库仑吸引力，同时存在离子实之间的排斥力，两者平衡时形成稳定的晶体结构。"
    },
    {
        id: 8,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "共价晶体的结合能主要来自于什么？",
        content: "共价晶体的结合能主要来自于什么？",
        options: [
            "电子与原子核之间的库仑吸引力",
            "电子云的重叠",
            "电子的共有化",
            "离子与离子之间的库仑吸引力"
        ],
        answer: 1,
        explanation: "共价晶体的结合能主要来自于相邻原子的电子云重叠，形成共价键。共价键具有方向性和饱和性，这是共价晶体的重要特征。"
    },
    
    // 第三章 晶格振动与晶体的热学性质
    {
        id: 9,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "晶格振动的量子化单位是什么？",
        content: "晶格振动的量子化单位是什么？",
        options: [
            "光子",
            "声子",
            "电子",
            "原子"
        ],
        answer: 1,
        explanation: "晶格振动的量子化单位是声子，它是一种准粒子，具有能量和动量。声子的概念在固体物理学中非常重要，用于描述晶格振动的能量传递。"
    },
    {
        id: 10,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "一维单原子链的格波频率范围是多少？",
        content: "一维单原子链的格波频率范围是多少？",
        options: [
            "0到ω_max",
            "-ω_max到ω_max",
            "0到2ω_max",
            "-2ω_max到2ω_max"
        ],
        answer: 0,
        explanation: "一维单原子链的格波频率范围是从0到ω_max，其中ω_max是最大频率，由原子质量和原子间相互作用强度决定。对于一维双原子链，格波频率会分为声学支和光学支。"
    },
    {
        id: 11,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "一维双原子链有多少支格波？",
        content: "一维双原子链有多少支格波？",
        options: [
            "1支",
            "2支",
            "3支",
            "4支"
        ],
        answer: 1,
        explanation: "一维双原子链有2支格波：声学支和光学支。声学支对应于相邻原子的同相振动，光学支对应于相邻原子的反相振动。"
    },
    {
        id: 12,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "德拜模型假设晶格振动的频率分布符合什么规律？",
        content: "德拜模型假设晶格振动的频率分布符合什么规律？",
        options: [
            "线性规律",
            "平方规律",
            "立方规律",
            "指数规律"
        ],
        answer: 2,
        explanation: "德拜模型假设晶格振动的频率分布符合立方规律，即单位频率间隔内的模式数与频率的平方成正比。这个模型在低温下与实验结果符合得很好，因为低温下只有长波声子被激发，而长波声子可以看作连续介质中的弹性波。"
    },
    {
        id: 13,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "爱因斯坦模型假设所有原子以什么频率振动？",
        content: "爱因斯坦模型假设所有原子以什么频率振动？",
        options: [
            "相同的频率",
            "不同的频率",
            "与温度相关的频率",
            "与波矢相关的频率"
        ],
        answer: 0,
        explanation: "爱因斯坦模型假设所有原子以相同的频率振动，这个模型在高温下与实验结果符合得很好，但在低温下与实验结果存在偏差，因为它没有考虑低频声子的贡献。"
    },
    
    // 第四章 能带理论
    {
        id: 14,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "能带理论的基本假设是什么？",
        content: "能带理论的基本假设是什么？",
        options: [
            "自由电子近似",
            "紧束缚近似",
            "绝热近似和单电子近似",
            "周期性势场近似"
        ],
        answer: 2,
        explanation: "能带理论的基本假设是绝热近似和单电子近似。绝热近似假设原子核的运动与电子的运动相比可以忽略，单电子近似假设每个电子在原子核和其他电子的平均势场中运动。"
    },
    {
        id: 15,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "近自由电子近似中，能带间隙出现在什么位置？",
        content: "近自由电子近似中，能带间隙出现在什么位置？",
        options: [
            "布里渊区中心",
            "布里渊区边界",
            "任意位置",
            "不存在能带间隙"
        ],
        answer: 1,
        explanation: "近自由电子近似中，当波矢k接近布里渊区边界时，电子波会发生布拉格反射，导致能谱出现不连续，形成能带间隙。这是因为在布里渊区边界，入射波和反射波的波矢满足布拉格条件，两者发生干涉，形成驻波，从而导致能量的分裂。"
    },
    {
        id: 16,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "紧束缚近似中，原子能级与能带的关系是怎样的？",
        content: "紧束缚近似中，原子能级与能带的关系是怎样的？",
        options: [
            "原子能级直接成为能带",
            "原子能级展宽成能带",
            "原子能级分裂成多个能带",
            "原子能级与能带无关"
        ],
        answer: 1,
        explanation: "紧束缚近似中，由于原子之间的相互作用，孤立原子的能级会展宽成能带。能带的宽度与原子间的相互作用强度有关，相互作用越强，能带越宽。对于不同的原子能级，会形成不同的能带，如s能带、p能带等。"
    },
    {
        id: 17,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "金属、半导体和绝缘体的能带结构有什么区别？",
        content: "金属、半导体和绝缘体的能带结构有什么区别？",
        options: [
            "金属的导带和价带重叠，半导体和绝缘体的导带和价带不重叠",
            "金属和半导体的导带和价带重叠，绝缘体的导带和价带不重叠",
            "金属和绝缘体的导带和价带重叠，半导体的导带和价带不重叠",
            "三者的导带和价带都不重叠"
        ],
        answer: 0,
        explanation: "金属的导带和价带重叠，因此在任何温度下都有大量的自由电子；半导体和绝缘体的导带和价带不重叠，但半导体的禁带宽度较小，在一定温度下会有电子从价带激发到导带，而绝缘体的禁带宽度较大，只有很少的电子能激发到导带。"
    },
    
    // 第五章 晶体中电子在电场和磁场中的运动
    {
        id: 18,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "有效质量的物理意义是什么？",
        content: "有效质量的物理意义是什么？",
        options: [
            "电子的实际质量",
            "电子在晶体中运动时表现出的质量",
            "晶格原子的质量",
            "电子与晶格的相互作用质量"
        ],
        answer: 1,
        explanation: "有效质量是电子在晶体中运动时表现出的质量，它反映了晶格对电子运动的影响。由于电子在晶体中运动时会受到晶格周期势场的作用，其加速度与外力的关系不再满足牛顿第二定律，而是需要引入有效质量来描述。有效质量可以是正的，也可以是负的，甚至可以是各向异性的。"
    },
    {
        id: 19,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "回旋共振实验可以测量什么物理量？",
        content: "回旋共振实验可以测量什么物理量？",
        options: [
            "电子的有效质量",
            "电子的浓度",
            "电子的迁移率",
            "电子的寿命"
        ],
        answer: 0,
        explanation: "回旋共振实验是通过测量电子在磁场中的回旋频率来确定电子的有效质量。当电磁波的频率与电子的回旋频率相等时，会发生共振吸收，此时电磁波的频率等于eB/(m*c)（在高斯单位制中），其中m*是电子的有效质量，B是磁感应强度，e是电子电荷，c是光速。通过测量共振频率和磁感应强度，可以计算出有效质量。"
    },
    {
        id: 20,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "霍尔效应可以测量什么物理量？",
        content: "霍尔效应可以测量什么物理量？",
        options: [
            "电子的有效质量",
            "电子的浓度",
            "电子的迁移率",
            "电子的寿命"
        ],
        answer: 1,
        explanation: "霍尔效应是指当电流垂直于外磁场通过半导体时，在垂直于电流和磁场的方向会产生一个电场，这个电场称为霍尔电场。通过测量霍尔电场，可以计算出载流子的浓度和类型（电子或空穴）。"
    },
    {
        id: 21,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "德鲁德模型假设电子与晶格的碰撞是怎样的？",
        content: "德鲁德模型假设电子与晶格的碰撞是怎样的？",
        options: [
            "弹性碰撞",
            "非弹性碰撞",
            "与晶格原子的碰撞",
            "与杂质原子的碰撞"
        ],
        answer: 0,
        explanation: "德鲁德模型假设电子与晶格的碰撞是弹性碰撞，即碰撞前后电子的能量不变，只是改变了运动方向。这个模型虽然简单，但在解释金属的电导率和热导率等现象时取得了一定的成功。"
    },
    
    // 第六章 半导体晶体
    {
        id: 22,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "本征半导体的电导率随温度的变化规律是怎样的？",
        content: "本征半导体的电导率随温度的变化规律是怎样的？",
        options: [
            "随温度升高而线性增加",
            "随温度升高而指数增加",
            "随温度升高而减少",
            "与温度无关"
        ],
        answer: 1,
        explanation: "本征半导体的电导率随温度升高而指数增加，这是因为本征载流子浓度随温度升高而指数增加。本征载流子浓度n_i与温度T的关系为n_i ∝ exp(-E_g/(2k_BT))，其中E_g是禁带宽度，k_B是玻尔兹曼常数。因此，电导率σ = n_i e (μ_n + μ_p)也随温度升高而指数增加。"
    },
    {
        id: 23,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "p-n结的整流特性是由什么引起的？",
        content: "p-n结的整流特性是由什么引起的？",
        options: [
            "载流子浓度的差异",
            "势垒区的存在",
            "杂质浓度的差异",
            "温度的影响"
        ],
        answer: 1,
        explanation: "p-n结的整流特性是由势垒区的存在引起的。当p-n结正向偏置时，势垒高度降低，载流子容易通过势垒区，形成较大的正向电流；当p-n结反向偏置时，势垒高度增加，只有少数载流子能够通过势垒区，形成很小的反向电流。这种不对称的电流-电压特性就是整流特性。"
    },
    {
        id: 24,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "n型半导体的多数载流子是什么？",
        content: "n型半导体的多数载流子是什么？",
        options: [
            "电子",
            "空穴",
            "杂质原子",
            "晶格原子"
        ],
        answer: 0,
        explanation: "n型半导体是通过掺杂施主杂质（如磷、砷等）形成的，施主杂质会提供额外的电子，因此n型半导体的多数载流子是电子，少数载流子是空穴。"
    },
    {
        id: 25,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "半导体的禁带宽度随温度的变化规律是怎样的？",
        content: "半导体的禁带宽度随温度的变化规律是怎样的？",
        options: [
            "随温度升高而增加",
            "随温度升高而减少",
            "与温度无关",
            "先增加后减少"
        ],
        answer: 1,
        explanation: "半导体的禁带宽度随温度升高而减少，这是因为随着温度升高，晶格振动加剧，原子间的距离增大，导致能带结构发生变化，禁带宽度减小。例如，硅的禁带宽度在室温下约为1.12eV，在0K时约为1.17eV。"
    },
    
    // 第一章 晶体结构 - 补充题目
    {
        id: 26,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是晶体的对称性？",
        content: "什么是晶体的对称性？",
        options: [
            "晶体在某些操作下保持不变的性质",
            "晶体的各向异性",
            "晶体的周期性",
            "晶体的均匀性"
        ],
        answer: 0,
        explanation: "晶体的对称性是指晶体在某些操作（如旋转、反映、平移等）下保持不变的性质。晶体的对称性由空间群描述，空间群包括点群和平移群。"
    },
    {
        id: 27,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "什么是肖特基缺陷和弗伦克尔缺陷？",
        content: "什么是肖特基缺陷和弗伦克尔缺陷？",
        options: [
            "肖特基缺陷是空位，弗伦克尔缺陷是空位和间隙原子的组合",
            "肖特基缺陷是间隙原子，弗伦克尔缺陷是空位和间隙原子的组合",
            "肖特基缺陷是空位和间隙原子的组合，弗伦克尔缺陷是空位",
            "肖特基缺陷是空位和间隙原子的组合，弗伦克尔缺陷是间隙原子"
        ],
        answer: 0,
        explanation: "肖特基缺陷是指晶格中的原子离开原来的位置并迁移到晶体表面，在原来位置留下空位；弗伦克尔缺陷是指晶格中的原子离开原来的位置并迁移到间隙位置，形成空位和间隙原子的组合。这两种缺陷是晶体中最常见的点缺陷。"
    },
    {
        id: 28,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是热缺陷？",
        content: "什么是热缺陷？",
        options: [
            "由于热激发产生的晶格缺陷",
            "由于杂质引入产生的晶格缺陷",
            "由于辐照产生的晶格缺陷",
            "由于机械应力产生的晶格缺陷"
        ],
        answer: 0,
        explanation: "热缺陷是指由于热激发而产生的晶格缺陷，主要包括肖特基缺陷和弗伦克尔缺陷。热缺陷的浓度随温度升高而指数增加，与玻尔兹曼因子exp(-E_f/k_BT)成正比，其中E_f是缺陷形成能。热缺陷对固体的扩散、离子电导等性质有重要影响。"
    },
    
    // 第四章 能带理论 - 补充题目
    {
        id: 29,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是布里渊区？",
        content: "什么是布里渊区？",
        options: [
            "倒格子空间中的魏格纳-塞茨原胞",
            "正格子空间中的魏格纳-塞茨原胞",
            "倒格子空间中的任意区域",
            "正格子空间中的任意区域"
        ],
        answer: 0,
        explanation: "布里渊区是倒格子空间中的魏格纳-塞茨原胞，它是倒格子空间中距离原点最近的各倒格矢的中垂面所围成的区域。布里渊区在能带理论中非常重要，因为电子的能量在布里渊区边界处会发生不连续变化。"
    },
    {
        id: 30,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是费米能级？",
        content: "什么是费米能级？",
        options: [
            "绝对零度时电子占据的最高能级",
            "绝对零度时电子占据的最低能级",
            "室温时电子占据的最高能级",
            "室温时电子占据的最低能级"
        ],
        answer: 0,
        explanation: "费米能级是指在绝对零度时电子占据的最高能级。在绝对零度时，所有低于费米能级的能级都被电子占据，所有高于费米能级的能级都是空的。费米能级是固体物理学中非常重要的概念，它决定了固体的许多物理性质。"
    },
    {
        id: 31,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是布洛赫定理？",
        content: "什么是布洛赫定理？",
        options: [
            "周期势场中电子波函数是平面波",
            "周期势场中电子波函数是调幅平面波",
            "周期势场中电子波函数是驻波",
            "周期势场中电子波函数是球面波"
        ],
        answer: 1,
        explanation: "布洛赫定理指出，在周期势场中，电子的波函数可以写成调幅平面波的形式：ψ(r) = u(r)e^(ik·r)，其中u(r)是具有晶格周期性的函数，k是波矢。这个定理是能带理论的基础，它表明周期势场中电子的能量是波矢的周期函数。"
    },
    {
        id: 32,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是等能面？",
        content: "什么是等能面？",
        options: [
            "k空间中能量相同的点构成的曲面",
            "r空间中能量相同的点构成的曲面",
            "k空间中动量相同的点构成的曲面",
            "r空间中动量相同的点构成的曲面"
        ],
        answer: 0,
        explanation: "等能面是指k空间中能量相同的点构成的曲面。在自由电子近似中，等能面是球面；在晶体中，由于周期势场的影响，等能面的形状会发生变化。等能面的形状决定了固体的许多输运性质，如电导率、霍尔系数等。"
    },
    
    // 第三章 晶格振动与晶体的热学性质 - 补充题目
    {
        id: 33,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "什么是声子的色散关系？",
        content: "什么是声子的色散关系？",
        options: [
            "声子能量与波矢的关系",
            "声子能量与时间的关系",
            "声子动量与波矢的关系",
            "声子动量与时间的关系"
        ],
        answer: 0,
        explanation: "声子的色散关系是指声子能量（或频率）与波矢之间的关系，通常表示为ω(k)。对于声学支，在长波极限下，ω与k呈线性关系；对于光学支，在k=0处，ω不为零。色散关系决定了晶格振动的许多性质，如热容、热导率等。"
    },
    
    // 第六章 半导体晶体 - 补充题目
    {
        id: 34,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是直接带隙和间接带隙半导体？",
        content: "什么是直接带隙和间接带隙半导体？",
        options: [
            "导带底和价带顶在k空间同一位置的为直接带隙，不在同一位置的为间接带隙",
            "导带底和价带顶在k空间不同位置的为直接带隙，在同一位置的为间接带隙",
            "禁带宽度大的为直接带隙，禁带宽度小的为间接带隙",
            "禁带宽度小的为直接带隙，禁带宽度大的为间接带隙"
        ],
        answer: 0,
        explanation: "直接带隙半导体是指导带底和价带顶在k空间同一位置的半导体，如GaAs、InP等；间接带隙半导体是指导带底和价带顶在k空间不同位置的半导体，如Si、Ge等。直接带隙半导体在光电子器件中有重要应用，因为电子从导带跃迁到价带时不需要声子参与，发光效率高。"
    },
    {
        id: 35,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "什么是激子？",
        content: "什么是激子？",
        options: [
            "电子和空穴的束缚态",
            "电子和电子的束缚态",
            "空穴和空穴的束缚态",
            "电子和声子的束缚态"
        ],
        answer: 0,
        explanation: "激子是指半导体或绝缘体中电子和空穴的束缚态，类似于氢原子。激子可以在晶体中运动，但不携带净电荷。激子的存在会影响固体的光学性质，在低温下尤为明显。激子分为夫伦克尔激子（紧束缚）和万尼尔激子（松束缚）两种类型。"
    },
    {
        id: 36,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "什么是极化子？",
        content: "什么是极化子？",
        options: [
            "电子和晶格极化场的耦合态",
            "电子和电子的耦合态",
            "空穴和晶格极化场的耦合态",
            "声子和晶格极化场的耦合态"
        ],
        answer: 0,
        explanation: "极化子是指电子（或空穴）在离子晶体中运动时，由于库仑相互作用使周围晶格发生极化，电子与这个极化场耦合形成的准粒子。极化子的有效质量比自由电子大，迁移率较低。极化子在离子晶体和极性半导体中普遍存在。"
    },
    {
        id: 37,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "什么是等离子体振荡？",
        content: "什么是等离子体振荡？",
        options: [
            "电子气相对于正离子背景的整体振荡",
            "电子相对于电子的振荡",
            "离子相对于离子的振荡",
            "电子相对于声子的振荡"
        ],
        answer: 0,
        explanation: "等离子体振荡是指金属或半导体中的电子气相对于正离子背景的整体振荡。等离子体振荡的量子化单位称为等离激元（plasmon），它是一种集体激发模式。等离子体振荡频率与电子浓度成正比，通常在紫外或可见光范围。"
    },
    
    // 第五章 晶体中电子在电场和磁场中的运动 - 补充题目
    {
        id: 38,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "什么是朗道能级？",
        content: "什么是朗道能级？",
        options: [
            "电子在磁场中运动的量子化能级",
            "电子在电场中运动的量子化能级",
            "电子在周期势场中运动的量子化能级",
            "电子在晶格振动中运动的量子化能级"
        ],
        answer: 0,
        explanation: "朗道能级是指电子在均匀磁场中垂直于磁场方向的平面内运动时，由于量子化效应而形成的分立能级。朗道能级的存在导致了许多重要的物理现象，如量子霍尔效应、德哈斯-范阿尔芬效应等。朗道能级的间距与磁场强度成正比。"
    },
    
    // 第二章 固体的结合 - 补充题目
    {
        id: 39,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "什么是磁有序？",
        content: "什么是磁有序？",
        options: [
            "磁性材料中原子磁矩的有序排列",
            "磁性材料中电子自旋的无序排列",
            "磁性材料中原子核磁矩的有序排列",
            "磁性材料中电子轨道磁矩的有序排列"
        ],
        answer: 0,
        explanation: "磁有序是指磁性材料中原子磁矩的有序排列，包括铁磁性、反铁磁性、亚铁磁性等。磁有序的发生与原子间的交换相互作用有关，交换相互作用导致原子磁矩趋向于平行或反平行排列。"
    },
    {
        id: 40,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "什么是超导现象？",
        content: "什么是超导现象？",
        options: [
            "材料在低温下电阻突然变为零的现象",
            "材料在低温下磁导率突然变为零的现象",
            "材料在低温下热导率突然变为零的现象",
            "材料在低温下电导率突然变为零的现象"
        ],
        answer: 0,
        explanation: "超导现象是指材料在低温下电阻突然变为零的现象，同时还具有完全抗磁性（迈斯纳效应）。超导现象的发生与电子配对（库珀对）有关，这是巴丁-库珀-施里弗（BCS）理论的核心内容。"
    },
    {
        id: 41,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "晶体与非晶体的根本区别是什么？",
        content: "晶体与非晶体的根本区别是什么？",
        options: [
            "晶体有固定的熔点，非晶体没有",
            "晶体原子排列有序，非晶体原子排列无序",
            "晶体有规则的几何形状，非晶体没有",
            "晶体硬度大，非晶体硬度小"
        ],
        answer: 1,
        explanation: "晶体与非晶体的根本区别在于原子排列的有序性。晶体中原子按照一定的周期性规律排列，而非晶体中原子排列是无序的。虽然晶体通常有固定的熔点和规则的几何形状，但这些是原子有序排列的结果，不是根本区别。"
    },
    {
        id: 42,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是原胞？",
        content: "什么是原胞？",
        options: [
            "晶体中最小的重复单元",
            "晶体中包含一个格点的单元",
            "晶体中包含多个格点的单元",
            "晶体中最大的重复单元"
        ],
        answer: 0,
        explanation: "原胞是晶体结构中最小的重复单元，它只包含一个格点，能够通过平移操作生成整个晶体。原胞的选择不唯一，但体积是确定的。"
    },
    {
        id: 43,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "声子的自旋是多少？",
        content: "声子的自旋是多少？",
        options: [
            "0",
            "1/2",
            "1",
            "2"
        ],
        answer: 0,
        explanation: "声子是晶格振动的量子化单位，属于玻色子，自旋为0。而电子的自旋为1/2，光子的自旋为1。"
    },
    {
        id: 44,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "晶体的热容在低温下符合什么规律？",
        content: "晶体的热容在低温下符合什么规律？",
        options: [
            "线性规律",
            "平方规律",
            "立方规律",
            "指数规律"
        ],
        answer: 2,
        explanation: "根据德拜模型，晶体的热容在低温下与温度的立方成正比，即C_v ∝ T³。这是因为低温下只有长波声子被激发，而长波声子的模式数与频率的平方成正比。"
    },
    {
        id: 45,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "什么是能带？",
        content: "什么是能带？",
        options: [
            "晶体中电子的能量范围",
            "晶体中电子的动量范围",
            "晶体中电子的波矢范围",
            "晶体中电子的速度范围"
        ],
        answer: 0,
        explanation: "能带是指晶体中电子允许存在的能量范围。在晶体中，由于原子间的相互作用，孤立原子的能级会展宽成能带，能带之间的间隙称为禁带。"
    },
    {
        id: 46,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是价带？",
        content: "什么是价带？",
        options: [
            "最高的满带",
            "最低的空带",
            "能量最高的能带",
            "能量最低的能带"
        ],
        answer: 0,
        explanation: "价带是指晶体中最高的满带，其中填充了价电子。在绝缘体和半导体中，价带与导带之间存在禁带；在金属中，价带与导带可能重叠。"
    },
    {
        id: 47,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "电子的迁移率与什么有关？",
        content: "电子的迁移率与什么有关？",
        options: [
            "电子的有效质量和散射时间",
            "电子的浓度和有效质量",
            "电子的浓度和散射时间",
            "电子的速度和有效质量"
        ],
        answer: 0,
        explanation: "电子的迁移率μ = eτ/m*，其中e是电子电荷，τ是散射时间，m*是电子的有效质量。迁移率反映了电子在电场中漂移的能力，与材料的导电性密切相关。"
    },
    {
        id: 48,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "p型半导体的多数载流子是什么？",
        content: "p型半导体的多数载流子是什么？",
        options: [
            "电子",
            "空穴",
            "杂质原子",
            "晶格原子"
        ],
        answer: 1,
        explanation: "p型半导体是通过掺杂受主杂质（如硼、铝等）形成的，受主杂质会接受电子，产生空穴，因此p型半导体的多数载流子是空穴，少数载流子是电子。"
    },
    {
        id: 49,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是半导体的禁带宽度？",
        content: "什么是半导体的禁带宽度？",
        options: [
            "导带底与价带顶之间的能量差",
            "导带顶与价带底之间的能量差",
            "导带底与导带顶之间的能量差",
            "价带底与价带顶之间的能量差"
        ],
        answer: 0,
        explanation: "半导体的禁带宽度是指导带底与价带顶之间的能量差，通常用E_g表示。禁带宽度决定了半导体的电学和光学性质，如导电能力、发光波长等。"
    },
    {
        id: 50,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "分子晶体的结合能主要来自于什么？",
        content: "分子晶体的结合能主要来自于什么？",
        options: [
            "离子键",
            "共价键",
            "金属键",
            "范德华力"
        ],
        answer: 3,
        explanation: "分子晶体的结合能主要来自于范德华力，这是一种较弱的分子间作用力。分子晶体的熔点通常较低，硬度较小，因为范德华力较弱。"
    },
    
    // 第一章 晶体结构 - 补充题目
    {
        id: 51,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "简单立方结构的配位数是多少？",
        content: "简单立方结构的配位数是多少？",
        options: [
            "4",
            "6",
            "8",
            "12"
        ],
        answer: 1,
        explanation: "简单立方结构中，每个原子周围有6个最近邻原子，因此配位数为6。体心立方结构的配位数为8，面心立方和密排六方结构的配位数为12。"
    },
    {
        id: 52,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "面心立方结构的晶胞包含多少个原子？",
        content: "面心立方结构的晶胞包含多少个原子？",
        options: [
            "1",
            "2",
            "4",
            "8"
        ],
        answer: 2,
        explanation: "面心立方结构的晶胞包含4个原子。计算方法：8个顶点各贡献1/8个原子，6个面心各贡献1/2个原子，所以总原子数为8×1/8 + 6×1/2 = 1 + 3 = 4。"
    },
    {
        id: 53,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是晶向指数？",
        content: "什么是晶向指数？",
        options: [
            "晶面在三个坐标轴上截距的倒数的最小整数比",
            "晶向在三个坐标轴上投影的最小整数比",
            "晶面与三个坐标轴的夹角",
            "晶向与三个坐标轴的夹角"
        ],
        answer: 1,
        explanation: "晶向指数是晶向在三个坐标轴上投影的最小整数比，通常用[uvw]表示。晶面指数则是晶面在三个坐标轴上截距的倒数的最小整数比，用(hkl)表示。"
    },
    {
        id: 54,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "密排六方结构的致密度是多少？",
        content: "密排六方结构的致密度是多少？",
        options: [
            "0.52",
            "0.68",
            "0.74",
            "0.86"
        ],
        answer: 2,
        explanation: "密排六方结构的致密度为0.74，与面心立方结构相同，是所有晶体结构中致密度最高的。体心立方结构的致密度为0.68，简单立方结构的致密度为0.52。"
    },
    
    // 第二章 固体的结合 - 补充题目
    {
        id: 55,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "离子晶体的马德隆常数与什么有关？",
        content: "离子晶体的马德隆常数与什么有关？",
        options: [
            "离子的电荷",
            "离子的半径",
            "晶体的结构类型",
            "晶体的温度"
        ],
        answer: 2,
        explanation: "马德隆常数是离子晶体库仑能计算中的一个常数，它只与晶体的结构类型有关，与离子的电荷和半径无关。不同的晶体结构具有不同的马德隆常数。"
    },
    {
        id: 56,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "共价键的主要特征是什么？",
        content: "共价键的主要特征是什么？",
        options: [
            "无方向性，无饱和性",
            "有方向性，无饱和性",
            "无方向性，有饱和性",
            "有方向性，有饱和性"
        ],
        answer: 3,
        explanation: "共价键具有方向性和饱和性。方向性是指共价键沿着原子轨道最大重叠的方向形成；饱和性是指每个原子形成的共价键数目受到其价电子数的限制。"
    },
    {
        id: 57,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "金属键的本质是什么？",
        content: "金属键的本质是什么？",
        options: [
            "电子与电子之间的吸引力",
            "正离子与负离子之间的吸引力",
            "自由电子与正离子实之间的吸引力",
            "原子之间的共价键"
        ],
        answer: 2,
        explanation: "金属键的本质是自由电子与正离子实之间的吸引力。在金属中，价电子脱离原子成为自由电子，形成电子气，与正离子实之间产生库仑吸引力，从而使金属原子结合在一起。"
    },
    
    // 第三章 晶格振动与晶体的热学性质 - 补充题目
    {
        id: 58,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "一维双原子链的光学支频率在k=0处的频率是多少？",
        content: "一维双原子链的光学支频率在k=0处的频率是多少？",
        options: [
            "0",
            "ω_max",
            "√(2k/M)",
            "√(2k(1/m + 1/M))"
        ],
        answer: 3,
        explanation: "一维双原子链的光学支频率在k=0处的频率为√(2k(1/m + 1/M))，其中k是原子间的力常数，m和M是两种原子的质量。声学支频率在k=0处的频率为0。"
    },
    {
        id: 59,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "德拜温度的物理意义是什么？",
        content: "德拜温度的物理意义是什么？",
        options: [
            "晶格振动的最高频率对应的温度",
            "晶格振动的最低频率对应的温度",
            "晶格振动的平均频率对应的温度",
            "晶格振动的特征频率对应的温度"
        ],
        answer: 0,
        explanation: "德拜温度θ_D是晶格振动的最高频率对应的温度，定义为θ_D = ℏω_max/k_B，其中ℏ是约化普朗克常数，ω_max是晶格振动的最大频率，k_B是玻尔兹曼常数。当温度T << θ_D时，晶体的热容符合德拜T³定律。"
    },
    {
        id: 60,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "声子的能量是多少？",
        content: "声子的能量是多少？",
        options: [
            "ℏω",
            "k_BT",
            "mv²/2",
            "hν"
        ],
        answer: 0,
        explanation: "声子的能量为ℏω，其中ℏ是约化普朗克常数，ω是晶格振动的角频率。声子是晶格振动的量子化单位，属于玻色子。"
    },
    {
        id: 61,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "晶体的热膨胀系数与什么有关？",
        content: "晶体的热膨胀系数与什么有关？",
        options: [
            "晶格振动的频率",
            "晶格振动的非简谐性",
            "晶格振动的简谐性",
            "晶格振动的模式数"
        ],
        answer: 1,
        explanation: "晶体的热膨胀系数与晶格振动的非简谐性有关。在简谐近似下，晶格振动是简谐的，原子间的作用力与位移成正比，晶体不会发生热膨胀。只有考虑非简谐性，原子间的作用力与位移的关系是非线性的，才会导致热膨胀。"
    },
    
    // 第四章 能带理论 - 补充题目
    {
        id: 62,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是导带？",
        content: "什么是导带？",
        options: [
            "最高的满带",
            "最低的空带",
            "能量最高的能带",
            "能量最低的能带"
        ],
        answer: 1,
        explanation: "导带是指晶体中最低的空带，当电子被激发到导带后，能够在晶体中自由运动，参与导电。价带是最高的满带，其中填充了价电子。"
    },
    {
        id: 63,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "近自由电子近似适用于什么情况？",
        content: "近自由电子近似适用于什么情况？",
        options: [
            "原子间距较大，原子间相互作用较弱",
            "原子间距较小，原子间相互作用较强",
            "所有晶体都适用",
            "只有金属适用"
        ],
        answer: 0,
        explanation: "近自由电子近似适用于原子间距较大，原子间相互作用较弱的情况，此时电子的行为接近自由电子，只是受到晶格周期势场的微弱扰动。紧束缚近似则适用于原子间距较小，原子间相互作用较强的情况。"
    },
    {
        id: 64,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是布里渊区？",
        content: "什么是布里渊区？",
        options: [
            "正格子空间中的区域",
            "倒格子空间中的区域",
            "实空间中的区域",
            "动量空间中的区域"
        ],
        answer: 1,
        explanation: "布里渊区是倒格子空间中的区域，它是倒格子空间中距离原点最近的各倒格矢的中垂面所围成的区域。布里渊区在能带理论中非常重要，因为电子的能量在布里渊区边界处会发生不连续变化。"
    },
    {
        id: 65,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "能带宽度与什么有关？",
        content: "能带宽度与什么有关？",
        options: [
            "原子的价电子数",
            "原子间的相互作用强度",
            "晶体的温度",
            "晶体的体积"
        ],
        answer: 1,
        explanation: "能带宽度与原子间的相互作用强度有关。原子间的相互作用越强，原子能级展宽成的能带越宽。对于同一晶体，不同的原子能级展宽成的能带宽度也不同，通常s能级展宽成的能带较窄，p能级展宽成的能带较宽。"
    },
    
    // 第五章 晶体中电子在电场和磁场中的运动 - 补充题目
    {
        id: 66,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "有效质量的定义是什么？",
        content: "有效质量的定义是什么？",
        options: [
            "电子的实际质量",
            "电子在晶体中运动时表现出的质量",
            "晶格原子的质量",
            "电子与晶格的相互作用质量"
        ],
        answer: 1,
        explanation: "有效质量是电子在晶体中运动时表现出的质量，定义为m* = ℏ²/(d²E/dk²)，其中E是电子的能量，k是波矢。有效质量反映了晶格对电子运动的影响，它可以是正的，也可以是负的，甚至可以是各向异性的。"
    },
    {
        id: 67,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "回旋共振实验中，电子的回旋频率与什么有关？",
        content: "回旋共振实验中，电子的回旋频率与什么有关？",
        options: [
            "电子的有效质量",
            "电子的浓度",
            "电子的迁移率",
            "电子的寿命"
        ],
        answer: 0,
        explanation: "回旋共振实验中，电子的回旋频率ω_c = eB/m*，其中e是电子电荷，B是磁感应强度，m*是电子的有效质量。通过测量回旋频率和磁感应强度，可以计算出电子的有效质量。"
    },
    {
        id: 68,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "霍尔系数的符号与什么有关？",
        content: "霍尔系数的符号与什么有关？",
        options: [
            "载流子的浓度",
            "载流子的类型",
            "载流子的迁移率",
            "载流子的有效质量"
        ],
        answer: 1,
        explanation: "霍尔系数的符号与载流子的类型有关。对于n型半导体（电子导电），霍尔系数为负；对于p型半导体（空穴导电），霍尔系数为正。通过测量霍尔系数的符号，可以确定载流子的类型。"
    },
    {
        id: 69,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "德鲁德模型的主要假设是什么？",
        content: "德鲁德模型的主要假设是什么？",
        options: [
            "电子与晶格的碰撞是弹性的，碰撞时间是常数",
            "电子与晶格的碰撞是非弹性的，碰撞时间是常数",
            "电子与晶格的碰撞是弹性的，碰撞时间与温度有关",
            "电子与晶格的碰撞是非弹性的，碰撞时间与温度有关"
        ],
        answer: 0,
        explanation: "德鲁德模型的主要假设是电子与晶格的碰撞是弹性的，碰撞时间是常数。这个模型虽然简单，但在解释金属的电导率和热导率等现象时取得了一定的成功。"
    },
    
    // 第六章 半导体晶体 - 补充题目
    {
        id: 70,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "本征半导体的载流子浓度与什么有关？",
        content: "本征半导体的载流子浓度与什么有关？",
        options: [
            "温度和禁带宽度",
            "温度和杂质浓度",
            "杂质浓度和禁带宽度",
            "温度和载流子迁移率"
        ],
        answer: 0,
        explanation: "本征半导体的载流子浓度n_i与温度T和禁带宽度E_g有关，关系式为n_i ∝ exp(-E_g/(2k_BT))，其中k_B是玻尔兹曼常数。温度升高，载流子浓度指数增加；禁带宽度越大，载流子浓度越小。"
    },
    {
        id: 71,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "p-n结的势垒高度与什么有关？",
        content: "p-n结的势垒高度与什么有关？",
        options: [
            "掺杂浓度和温度",
            "掺杂浓度和禁带宽度",
            "温度和禁带宽度",
            "掺杂浓度和载流子迁移率"
        ],
        answer: 1,
        explanation: "p-n结的势垒高度与掺杂浓度和禁带宽度有关。掺杂浓度越高，势垒高度越大；禁带宽度越大，势垒高度也越大。势垒高度决定了p-n结的整流特性。"
    },
    {
        id: 72,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "半导体的迁移率与什么有关？",
        content: "半导体的迁移率与什么有关？",
        options: [
            "温度和杂质浓度",
            "温度和禁带宽度",
            "杂质浓度和禁带宽度",
            "温度和载流子浓度"
        ],
        answer: 0,
        explanation: "半导体的迁移率与温度和杂质浓度有关。温度升高，晶格振动加剧，散射增强，迁移率下降；杂质浓度增加，杂质散射增强，迁移率也下降。"
    },
    {
        id: 73,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "什么是光生伏特效应？",
        content: "什么是光生伏特效应？",
        options: [
            "光照射半导体时产生电流的现象",
            "光照射半导体时产生电压的现象",
            "光照射半导体时产生热量的现象",
            "光照射半导体时产生磁场的现象"
        ],
        answer: 1,
        explanation: "光生伏特效应是指光照射半导体时，半导体吸收光子能量，产生电子-空穴对，这些载流子在自建电场的作用下分离，产生电压的现象。这个效应是太阳能电池工作的基础。"
    },
    
    // 补充题目
    {
        id: 74,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "什么是晶格？",
        content: "什么是晶格？",
        options: [
            "晶体中原子的实际排列",
            "晶体中原子排列的周期性重复单元",
            "晶体中原子的种类",
            "晶体中原子的数量"
        ],
        answer: 1,
        explanation: "晶格是指晶体中原子排列的周期性重复单元，它是一个抽象的数学概念，用于描述晶体的周期性结构。晶体结构则是指晶格加上基元后的实际原子排列。"
    },
    {
        id: 75,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是基元？",
        content: "什么是基元？",
        options: [
            "晶体中最小的重复单元",
            "晶格中最小的重复单元",
            "晶体中包含的原子种类",
            "晶格中包含的原子种类"
        ],
        answer: 0,
        explanation: "基元是指晶体中最小的重复单元，它可以是一个原子，也可以是一组原子。晶格加上基元就构成了晶体结构。"
    },
    {
        id: 76,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "什么是结合能？",
        content: "什么是结合能？",
        options: [
            "将晶体分解为自由原子所需的能量",
            "自由原子结合成晶体时释放的能量",
            "晶体中原子间的相互作用力",
            "晶体中原子的动能"
        ],
        answer: 1,
        explanation: "结合能是指自由原子结合成晶体时释放的能量，或者将晶体分解为自由原子所需的能量。结合能的大小反映了晶体结合的牢固程度。"
    },
    {
        id: 77,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "离子晶体的结合能主要由什么组成？",
        content: "离子晶体的结合能主要由什么组成？",
        options: [
            "库仑能和排斥能",
            "共价键能和排斥能",
            "金属键能和排斥能",
            "范德华能和排斥能"
        ],
        answer: 0,
        explanation: "离子晶体的结合能主要由库仑能和排斥能组成。库仑能是正离子与负离子之间的吸引力，排斥能是离子实之间的排斥力，两者平衡时形成稳定的晶体结构。"
    },
    {
        id: 78,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "什么是格波？",
        content: "什么是格波？",
        options: [
            "晶体中原子的热运动",
            "晶体中原子的集体振动",
            "晶体中电子的运动",
            "晶体中光子的运动"
        ],
        answer: 1,
        explanation: "格波是指晶体中原子的集体振动，它是晶格振动的波动物理图像。格波的量子化单位是声子。"
    },
    {
        id: 79,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是声学支格波？",
        content: "什么是声学支格波？",
        options: [
            "相邻原子同相振动的格波",
            "相邻原子反相振动的格波",
            "频率较低的格波",
            "频率较高的格波"
        ],
        answer: 0,
        explanation: "声学支格波是指相邻原子同相振动的格波，它对应于晶体的整体运动，频率较低。光学支格波是指相邻原子反相振动的格波，频率较高。"
    },
    {
        id: 80,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "什么是禁带？",
        content: "什么是禁带？",
        options: [
            "晶体中电子允许存在的能量范围",
            "晶体中电子禁止存在的能量范围",
            "晶体中价电子的能量范围",
            "晶体中导带电子的能量范围"
        ],
        answer: 1,
        explanation: "禁带是指晶体中电子禁止存在的能量范围，它位于价带和导带之间。禁带宽度是指导带底与价带顶之间的能量差。"
    },
    {
        id: 81,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是费米面？",
        content: "什么是费米面？",
        options: [
            "k空间中能量等于费米能级的等能面",
            "k空间中能量等于导带底的等能面",
            "k空间中能量等于价带顶的等能面",
            "k空间中能量等于禁带宽度的等能面"
        ],
        answer: 0,
        explanation: "费米面是指k空间中能量等于费米能级的等能面。在绝对零度时，费米面以内的状态都被电子占据，费米面以外的状态都是空的。"
    },
    {
        id: 82,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "什么是漂移速度？",
        content: "什么是漂移速度？",
        options: [
            "电子在电场中的平均速度",
            "电子的热运动速度",
            "电子的 Fermi 速度",
            "电子的随机运动速度"
        ],
        answer: 0,
        explanation: "漂移速度是指电子在电场中的平均速度，它是电子在热运动的基础上叠加的定向运动速度。漂移速度的大小与电场强度和载流子迁移率有关。"
    },
    {
        id: 83,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是电阻率？",
        content: "什么是电阻率？",
        options: [
            "材料对电流的阻碍能力",
            "材料对电流的导通能力",
            "材料的导电率的倒数",
            "材料的导电率的平方"
        ],
        answer: 2,
        explanation: "电阻率是指材料的导电率的倒数，它反映了材料对电流的阻碍能力。电阻率的单位是欧姆·米（Ω·m）。"
    },
    {
        id: 84,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "easy",
        difficultyName: "基础",
        type: "multiple",
        title: "什么是半导体？",
        content: "什么是半导体？",
        options: [
            "导电能力介于导体和绝缘体之间的材料",
            "导电能力比导体强的材料",
            "导电能力比绝缘体弱的材料",
            "完全不导电的材料"
        ],
        answer: 0,
        explanation: "半导体是指导电能力介于导体和绝缘体之间的材料。半导体的禁带宽度较小，在一定温度下会有电子从价带激发到导带，从而导电。"
    },
    {
        id: 85,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是施主杂质？",
        content: "什么是施主杂质？",
        options: [
            "能够接受电子的杂质",
            "能够提供电子的杂质",
            "能够接受空穴的杂质",
            "能够提供空穴的杂质"
        ],
        answer: 1,
        explanation: "施主杂质是指能够提供电子的杂质，如磷、砷等。施主杂质掺杂到半导体中会产生自由电子，形成n型半导体。"
    },
    {
        id: 86,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是晶面？",
        content: "什么是晶面？",
        options: [
            "晶体中原子排列的平面",
            "晶体中原子排列的方向",
            "晶体的表面",
            "晶体的界面"
        ],
        answer: 0,
        explanation: "晶面是指晶体中原子排列的平面，它可以用晶面指数(hkl)来描述。晶面指数是晶面与三个坐标轴截距的倒数的最小整数比。"
    },
    {
        id: 87,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "体心立方结构的晶胞包含多少个原子？",
        content: "体心立方结构的晶胞包含多少个原子？",
        options: [
            "1",
            "2",
            "4",
            "8"
        ],
        answer: 1,
        explanation: "体心立方结构的晶胞包含2个原子。计算方法：8个顶点各贡献1/8个原子，1个体心贡献1个原子，所以总原子数为8×1/8 + 1 = 1 + 1 = 2。"
    },
    {
        id: 88,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是氢键？",
        content: "什么是氢键？",
        options: [
            "氢原子与其他原子之间的共价键",
            "氢原子与电负性很强的原子之间的特殊相互作用",
            "氢原子与金属原子之间的相互作用",
            "氢原子与稀有气体原子之间的相互作用"
        ],
        answer: 1,
        explanation: "氢键是指氢原子与电负性很强的原子（如F、O、N等）之间的特殊相互作用。氢键是一种较强的范德华力，它对许多物质的性质有重要影响。"
    },
    {
        id: 89,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "共价晶体的结合能与什么有关？",
        content: "共价晶体的结合能与什么有关？",
        options: [
            "原子的电负性",
            "原子的半径",
            "共价键的数量和强度",
            "原子的质量"
        ],
        answer: 2,
        explanation: "共价晶体的结合能与共价键的数量和强度有关。共价键的数量越多，强度越大，结合能就越大。共价键的强度与原子的电负性和原子半径有关。"
    },
    {
        id: 90,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是光学支格波？",
        content: "什么是光学支格波？",
        options: [
            "相邻原子同相振动的格波",
            "相邻原子反相振动的格波",
            "频率较低的格波",
            "频率较高的格波"
        ],
        answer: 1,
        explanation: "光学支格波是指相邻原子反相振动的格波，它对应于不同原子的相对运动，频率较高。声学支格波是指相邻原子同相振动的格波，频率较低。"
    },
    {
        id: 91,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "晶体的热导率与什么有关？",
        content: "晶体的热导率与什么有关？",
        options: [
            "声子的散射",
            "电子的散射",
            "声子和电子的散射",
            "晶格的结构"
        ],
        answer: 2,
        explanation: "晶体的热导率与声子和电子的散射有关。对于绝缘体和半导体，热导率主要由声子的散射决定；对于金属，热导率主要由电子的散射决定。"
    },
    {
        id: 92,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是紧束缚近似？",
        content: "什么是紧束缚近似？",
        options: [
            "假设电子是自由的，受到晶格势场的微弱扰动",
            "假设电子被紧紧束缚在原子周围，受到邻近原子的微弱影响",
            "假设电子与晶格原子强烈相互作用",
            "假设电子与晶格原子没有相互作用"
        ],
        answer: 1,
        explanation: "紧束缚近似是指假设电子被紧紧束缚在原子周围，受到邻近原子的微弱影响。在这种近似下，晶体中的电子波函数可以表示为原子轨道的线性组合。"
    },
    {
        id: 93,
        chapter: 4,
        chapterName: "第四章 能带理论",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "金属的费米面与什么有关？",
        content: "金属的费米面与什么有关？",
        options: [
            "金属的电子浓度",
            "金属的晶格结构",
            "金属的温度",
            "金属的纯度"
        ],
        answer: 0,
        explanation: "金属的费米面与金属的电子浓度有关。电子浓度越高，费米面的半径越大。费米面的形状还与金属的晶格结构有关。"
    },
    {
        id: 94,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是磁阻？",
        content: "什么是磁阻？",
        options: [
            "磁场对电阻的影响",
            "电场对电阻的影响",
            "温度对电阻的影响",
            "压力对电阻的影响"
        ],
        answer: 0,
        explanation: "磁阻是指磁场对电阻的影响，即材料的电阻随磁场的变化而变化的现象。磁阻效应在磁传感器和存储器件中有重要应用。"
    },
    {
        id: 95,
        chapter: 5,
        chapterName: "第五章 晶体中电子在电场和磁场中的运动",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "什么是量子霍尔效应？",
        content: "什么是量子霍尔效应？",
        options: [
            "在强磁场中，霍尔电阻随磁场的变化而量子化的现象",
            "在强磁场中，霍尔电阻随温度的变化而量子化的现象",
            "在强磁场中，霍尔电阻随电流的变化而量子化的现象",
            "在强磁场中，霍尔电阻随电压的变化而量子化的现象"
        ],
        answer: 0,
        explanation: "量子霍尔效应是指在强磁场中，霍尔电阻随磁场的变化而量子化的现象。这个效应是由德国物理学家克利青发现的，他因此获得了1985年的诺贝尔物理学奖。"
    },
    {
        id: 96,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是受主杂质？",
        content: "什么是受主杂质？",
        options: [
            "能够接受电子的杂质",
            "能够提供电子的杂质",
            "能够接受空穴的杂质",
            "能够提供空穴的杂质"
        ],
        answer: 0,
        explanation: "受主杂质是指能够接受电子的杂质，如硼、铝等。受主杂质掺杂到半导体中会产生空穴，形成p型半导体。"
    },
    {
        id: 97,
        chapter: 6,
        chapterName: "第六章 半导体晶体",
        difficulty: "hard",
        difficultyName: "困难",
        type: "multiple",
        title: "什么是pn结的击穿？",
        content: "什么是pn结的击穿？",
        options: [
            "pn结反向偏置时，电流突然增大的现象",
            "pn结正向偏置时，电流突然增大的现象",
            "pn结反向偏置时，电流突然减小的现象",
            "pn结正向偏置时，电流突然减小的现象"
        ],
        answer: 0,
        explanation: "pn结的击穿是指pn结反向偏置时，电流突然增大的现象。击穿可以分为雪崩击穿和隧道击穿两种类型。雪崩击穿是由于载流子在强电场下加速，与晶格原子碰撞产生新的载流子，导致电流雪崩式增大。隧道击穿是由于量子隧道效应，电子直接穿过禁带形成电流。"
    },
    {
        id: 98,
        chapter: 1,
        chapterName: "第一章 晶体结构",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "什么是倒格子？",
        content: "什么是倒格子？",
        options: [
            "与正格子具有相同对称性的格子",
            "与正格子具有不同对称性的格子",
            "正格子的倒数",
            "正格子的平方"
        ],
        answer: 0,
        explanation: "倒格子是指与正格子具有相同对称性的格子，它是正格子在波矢空间中的表示。倒格子的基矢与正格子的基矢满足正交关系。"
    },
    {
        id: 99,
        chapter: 2,
        chapterName: "第二章 固体的结合",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "金属的结合能与什么有关？",
        content: "金属的结合能与什么有关？",
        options: [
            "自由电子的浓度",
            "离子实的大小",
            "自由电子与离子实之间的相互作用",
            "以上都是"
        ],
        answer: 3,
        explanation: "金属的结合能与自由电子的浓度、离子实的大小以及自由电子与离子实之间的相互作用都有关。自由电子浓度越高，离子实越小，相互作用越强，结合能就越大。"
    },
    {
        id: 100,
        chapter: 3,
        chapterName: "第三章 晶格振动与晶体的热学性质",
        difficulty: "medium",
        difficultyName: "中等",
        type: "multiple",
        title: "晶体的热容在高温下符合什么规律？",
        content: "晶体的热容在高温下符合什么规律？",
        options: [
            "线性规律",
            "平方规律",
            "立方规律",
            "杜隆-珀蒂定律"
        ],
        answer: 3,
        explanation: "晶体的热容在高温下符合杜隆-珀蒂定律，即C_v = 3Nk_B，其中N是晶体中的原子数，k_B是玻尔兹曼常数。这个定律是经典统计力学的结果，在高温下与实验结果符合得很好。"
    },
    
    // 从Excel文件导入的题目
    {
        "id": 1177,
        "chapter": 1,
        "chapterName": "第一章 晶体结构",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "essay",
        "title": "Si晶体是______格子，由两个面心立方结构的子晶格沿体对角线位移______套构而成；其固体物理学原胞包含______个原子。",
        "content": "Si晶体是______格子，由两个面心立方结构的子晶格沿体对角线位移______套构而成；其固体物理学原胞包含______个原子。",
        "options": [],
        "answer": 0,
        "explanation": "Si是复式格子，两个面心立方子晶格沿体对角线位移1/4套构，原胞包含8个原子。"
    },
    {
        "id": 1178,
        "chapter": 1,
        "chapterName": "第一章 晶体结构",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "essay",
        "title": "由完全相同的一种原子构成的格子，每个格点周围环境相同称为______；倒格子基矢与正格子基矢满足______。",
        "content": "由完全相同的一种原子构成的格子，每个格点周围环境相同称为______；倒格子基矢与正格子基矢满足______。",
        "options": [],
        "answer": 0,
        "explanation": "布拉菲格子定义；倒格子基矢的正交关系。"
    },
    {
        "id": 1179,
        "chapter": 3,
        "chapterName": "第三章 晶格振动与晶体的热学性质",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "essay",
        "title": "声子是______的能量量子，其能量为______。",
        "content": "声子是______的能量量子，其能量为______。",
        "options": [],
        "answer": 0,
        "explanation": "声子是格波的能量量子，能量为ℏω。"
    },
    {
        "id": 1180,
        "chapter": 2,
        "chapterName": "第二章 固体的结合",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "essay",
        "title": "晶体有哪几种结合类型？简述晶体结合的一般性质。",
        "content": "晶体有哪几种结合类型？简述晶体结合的一般性质。",
        "options": [],
        "answer": 0,
        "explanation": "晶体结合类型分为离子性结合、共价结合、金属性结合、范德瓦耳斯结合和氢键结合。一般性质：相互作用力随距离变化，存在吸引和排斥的平衡。"
    },
    {
        "id": 1181,
        "chapter": 2,
        "chapterName": "第二章 固体的结合",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "essay",
        "title": "晶体的结合能，晶体的内能，原子间的相互作用势能有何区别？",
        "content": "晶体的结合能，晶体的内能，原子间的相互作用势能有何区别？",
        "options": [],
        "answer": 0,
        "explanation": "结合能是拆散晶体所需的能量；内能包含动能和势能；0K时原子有零点能，但相比势能很小，内能≈结合能。"
    },
    {
        "id": 1182,
        "chapter": 1,
        "chapterName": "第一章 晶体结构",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "essay",
        "title": "什么是热缺陷？简述肖特基缺陷和弗仑克尔缺陷的特点。",
        "content": "什么是热缺陷？简述肖特基缺陷和弗仑克尔缺陷的特点。",
        "options": [],
        "answer": 0,
        "explanation": "肖特基缺陷：原子迁移到表面留下空位；弗仑克尔缺陷：原子移到间隙位置，形成空位和间隙原子对。"
    },
    {
        "id": 1183,
        "chapter": 1,
        "chapterName": "第一章 晶体结构",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "essay",
        "title": "简述空穴的概念及其性质。",
        "content": "简述空穴的概念及其性质。",
        "options": [],
        "answer": 0,
        "explanation": "空穴带正电荷+e，有效质量为正，位于满带顶。"
    },
    {
        "id": 1184,
        "chapter": 5,
        "chapterName": "第五章 晶体中电子在电场和磁场中的运动",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "essay",
        "title": "根据量子理论简述电子对比热的贡献，写出表达式，并说明为什么在高温时可以不考虑电子对比热的贡献在低温时必须考虑？",
        "content": "根据量子理论简述电子对比热的贡献，写出表达式，并说明为什么在高温时可以不考虑电子对比热的贡献在低温时必须考虑？",
        "options": [],
        "answer": 0,
        "explanation": "电子比热C_e=γT，高温时晶格热容C_V≈3R，电子比热可忽略；低温时晶格热容∝T³，电子比热∝T，不可忽略。"
    },
    {
        "id": 1185,
        "chapter": 1,
        "chapterName": "第一章 晶体结构",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "multiple",
        "title": "晶格常数为a的面心立方晶格，原胞体积等于______",
        "content": "晶格常数为a的面心立方晶格，原胞体积等于______",
        "options": [
            "选项A",
            "选项B",
            "选项C",
            "选项D"
        ],
        "answer": 3,
        "explanation": "面心立方立方晶胞含4个原子，原胞体积为立方晶胞的1/4。"
    },
    {
        "id": 1186,
        "chapter": 1,
        "chapterName": "第一章 晶体结构",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "multiple",
        "title": "体心立方密集的致密度是______",
        "content": "体心立方密集的致密度是______",
        "options": [
            "选项A",
            "选项B",
            "选项C",
            "选项D"
        ],
        "answer": 2,
        "explanation": "体心立方空间利用率=√3π/8≈0.68。"
    },
    {
        "id": 1187,
        "chapter": 1,
        "chapterName": "第一章 晶体结构",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "multiple",
        "title": "描述晶体宏观对称性的基本对称元素有______",
        "content": "描述晶体宏观对称性的基本对称元素有______",
        "options": [
            "选项A",
            "选项B",
            "选项C",
            "选项D"
        ],
        "answer": 0,
        "explanation": "基本对称元素有1、2、3、4、6、i、m等8种。"
    },
    {
        "id": 1188,
        "chapter": 1,
        "chapterName": "第一章 晶体结构",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "multiple",
        "title": "晶格常数为a的一维双原子链，倒格子基矢的大小为______",
        "content": "晶格常数为a的一维双原子链，倒格子基矢的大小为______",
        "options": [
            "选项A",
            "选项B",
            "选项C",
            "选项D"
        ],
        "answer": 3,
        "explanation": "一维双原子链原胞长度2a，倒格子基矢大小2π/(2a)=π/a，注意选项。"
    },
    {
        "id": 1189,
        "chapter": 1,
        "chapterName": "第一章 晶体结构",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "multiple",
        "title": "晶格常数为a的简立方晶格的(110)面间距为______",
        "content": "晶格常数为a的简立方晶格的(110)面间距为______",
        "options": [
            "选项A",
            "选项B",
            "选项C",
            "选项D"
        ],
        "answer": 1,
        "explanation": "d = a/√(1²+1²+0²)=a/√2。"
    },
    {
        "id": 1190,
        "chapter": 3,
        "chapterName": "第三章 晶格振动与晶体的热学性质",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "multiple",
        "title": "晶格振动的能量量子称为______",
        "content": "晶格振动的能量量子称为______",
        "options": [
            "选项A",
            "选项B",
            "选项C",
            "选项D"
        ],
        "answer": 2,
        "explanation": "声子是晶格振动的能量量子。"
    },
    {
        "id": 1191,
        "chapter": 4,
        "chapterName": "第四章 能带理论",
        "difficulty": "medium",
        "difficultyName": "中等",
        "type": "multiple",
        "title": "由N个原胞组成的简单晶体，不考虑能带交叠，则每个s能带可容纳的电子数为______",
        "content": "由N个原胞组成的简单晶体，不考虑能带交叠，则每个s能带可容纳的电子数为______",
        "options": [
            "选项A",
            "选项B",
            "选项C",
            "选项D"
        ],
        "answer": 2,
        "explanation": "每个能带可容纳2N个电子（考虑自旋）。"
    }
];

// 全局变量
let currentMode = 'example';
let currentQuestions = [...questions];
let currentPracticeIndex = 0;
let practiceQuestions = [];
let mistakes = JSON.parse(localStorage.getItem('mistakes')) || [];
let userAnswers = JSON.parse(localStorage.getItem('userAnswers')) || {};

// DOM元素
const exampleModeBtn = document.getElementById('example-mode');
const practiceModeBtn = document.getElementById('practice-mode');
const mistakesBtn = document.getElementById('mistakes-btn');
const recommendBtn = document.getElementById('recommend-btn');

const exampleContent = document.getElementById('example-content');
const practiceContent = document.getElementById('practice-content');
const mistakesContent = document.getElementById('mistakes-content');
const recommendContent = document.getElementById('recommend-content');

const exampleFilter = document.getElementById('example-filter');
const startPractice = document.getElementById('start-practice');

// 初始化页面
function init() {
    // 绑定事件
    exampleModeBtn.addEventListener('click', () => switchMode('example'));
    practiceModeBtn.addEventListener('click', () => switchMode('practice'));
    mistakesBtn.addEventListener('click', () => switchMode('mistakes'));
    recommendBtn.addEventListener('click', () => switchMode('recommend'));
    
    exampleFilter.addEventListener('click', filterExamples);
    startPractice.addEventListener('click', startPracticeMode);
    
    // 初始化例题列表
    renderExampleList(currentQuestions);
    // 初始化错题本
    renderMistakesList();
    // 初始化智能推荐
    renderRecommendList();
}

// 切换模式
function switchMode(mode) {
    currentMode = mode;
    
    // 重置所有按钮和内容
    [exampleModeBtn, practiceModeBtn, mistakesBtn, recommendBtn].forEach(btn => btn.classList.remove('active'));
    [exampleContent, practiceContent, mistakesContent, recommendContent].forEach(content => content.classList.remove('active'));
    
    // 激活当前模式
    switch(mode) {
        case 'example':
            exampleModeBtn.classList.add('active');
            exampleContent.classList.add('active');
            break;
        case 'practice':
            practiceModeBtn.classList.add('active');
            practiceContent.classList.add('active');
            break;
        case 'mistakes':
            mistakesBtn.classList.add('active');
            mistakesContent.classList.add('active');
            renderMistakesList();
            break;
        case 'recommend':
            recommendBtn.classList.add('active');
            recommendContent.classList.add('active');
            renderRecommendList();
            break;
    }
}

// 筛选例题
function filterExamples() {
    const chapter = document.getElementById('example-chapter').value;
    const difficulty = document.getElementById('example-difficulty').value;
    
    currentQuestions = questions.filter(q => {
        const chapterMatch = chapter === 'all' || q.chapter == chapter;
        const difficultyMatch = difficulty === 'all' || q.difficulty === difficulty;
        return chapterMatch && difficultyMatch;
    });
    
    renderExampleList(currentQuestions);
}

// 渲染例题列表
function renderExampleList(questions) {
    const exampleList = document.getElementById('example-list');
    
    if (questions.length === 0) {
        exampleList.innerHTML = `
            <div class="empty-state">
                <h3>没有找到相关题目</h3>
                <p>请尝试调整筛选条件</p>
            </div>
        `;
        return;
    }
    
    exampleList.innerHTML = questions.map(q => `
        <div class="question-item">
            <h3>${q.title}</h3>
            <p>${q.content}</p>
            <div class="question-meta">
                <span>章节：${q.chapterName}</span>
                <span>难度：${q.difficultyName}</span>
            </div>
            <div class="question-actions">
                <button onclick="showExplanation(${q.id})">查看解析</button>
                <button onclick="addToPractice(${q.id})">加入刷题</button>
            </div>
        </div>
    `).join('');
}

// 查看解析
function showExplanation(id) {
    const question = questions.find(q => q.id === id);
    if (!question) return;
    
    const explanation = document.createElement('div');
    explanation.className = 'explanation';
    explanation.innerHTML = `
        <h4>解析</h4>
        <p>${question.explanation}</p>
        <p><strong>正确答案：</strong>${question.options[question.answer]}</p>
    `;
    
    const questionItem = document.querySelector(`.question-item[data-id="${id}"]`) || 
                        Array.from(document.querySelectorAll('.question-item')).find(item => 
                            item.querySelector('h3').textContent === question.title
                        );
    
    if (questionItem) {
        const existingExplanation = questionItem.querySelector('.explanation');
        if (existingExplanation) {
            existingExplanation.remove();
        } else {
            questionItem.appendChild(explanation);
        }
    }
}

// 加入刷题
function addToPractice(id) {
    const question = questions.find(q => q.id === id);
    if (!question) return;
    
    if (!practiceQuestions.includes(question)) {
        practiceQuestions.push(question);
        alert('已加入刷题列表');
    } else {
        alert('该题目已在刷题列表中');
    }
}

// 开始刷题模式
function startPracticeMode() {
    const chapter = document.getElementById('practice-chapter').value;
    const difficulty = document.getElementById('practice-difficulty').value;
    
    practiceQuestions = questions.filter(q => {
        const chapterMatch = chapter === 'all' || q.chapter == chapter;
        const difficultyMatch = difficulty === 'all' || q.difficulty === difficulty;
        return chapterMatch && difficultyMatch;
    });
    
    if (practiceQuestions.length === 0) {
        alert('没有找到符合条件的题目');
        return;
    }
    
    currentPracticeIndex = 0;
    renderPracticeQuestion();
}

// 渲染刷题题目
function renderPracticeQuestion() {
    const practiceArea = document.getElementById('practice-area');
    
    if (currentPracticeIndex >= practiceQuestions.length) {
        practiceArea.innerHTML = `
            <div class="empty-state">
                <h3>刷题完成！</h3>
                <p>你已经完成了所有题目</p>
                <button onclick="startPracticeMode()">重新开始</button>
            </div>
        `;
        return;
    }
    
    const question = practiceQuestions[currentPracticeIndex];
    
    practiceArea.innerHTML = `
        <div class="practice-question">
            <h3>题目 ${currentPracticeIndex + 1}/${practiceQuestions.length}</h3>
            <p>${question.content}</p>
            <div class="question-meta">
                <span>章节：${question.chapterName}</span>
                <span>难度：${question.difficultyName}</span>
            </div>
            <div class="options">
                ${question.options.map((option, index) => `
                    <div class="option" onclick="selectOption(${index})">
                        ${String.fromCharCode(65 + index)}. ${option}
                    </div>
                `).join('')}
            </div>
            <div class="practice-actions">
                <button onclick="submitAnswer()" class="primary">提交答案</button>
                <button onclick="skipQuestion()">跳过</button>
            </div>
        </div>
    `;
}

// 选择选项
function selectOption(index) {
    const options = document.querySelectorAll('.option');
    options.forEach((option, i) => {
        if (i === index) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
}

// 提交答案
function submitAnswer() {
    const selectedOption = document.querySelector('.option.selected');
    if (!selectedOption) {
        alert('请选择一个选项');
        return;
    }
    
    const question = practiceQuestions[currentPracticeIndex];
    const selectedIndex = Array.from(document.querySelectorAll('.option')).indexOf(selectedOption);
    const isCorrect = selectedIndex === question.answer;
    
    // 保存用户答案
    userAnswers[question.id] = selectedIndex;
    localStorage.setItem('userAnswers', JSON.stringify(userAnswers));
    
    // 标记正确和错误选项
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        if (index === question.answer) {
            option.classList.add('correct');
        } else if (index === selectedIndex && !isCorrect) {
            option.classList.add('incorrect');
        }
    });
    
    // 添加解析
    const practiceQuestion = document.querySelector('.practice-question');
    const explanation = document.createElement('div');
    explanation.className = 'explanation';
    explanation.innerHTML = `
        <h4>解析</h4>
        <p>${question.explanation}</p>
    `;
    practiceQuestion.appendChild(explanation);
    
    // 如果答错，添加到错题本
    if (!isCorrect) {
        if (!mistakes.includes(question.id)) {
            mistakes.push(question.id);
            localStorage.setItem('mistakes', JSON.stringify(mistakes));
        }
    }
    
    // 显示下一题按钮
    const practiceActions = document.querySelector('.practice-actions');
    practiceActions.innerHTML = `
        <button onclick="nextQuestion()" class="primary">下一题</button>
    `;
}

// 跳过题目
function skipQuestion() {
    currentPracticeIndex++;
    renderPracticeQuestion();
}

// 下一题
function nextQuestion() {
    currentPracticeIndex++;
    renderPracticeQuestion();
}

// 渲染错题本
function renderMistakesList() {
    const mistakesList = document.getElementById('mistakes-list');
    const mistakeQuestions = questions.filter(q => mistakes.includes(q.id));
    
    if (mistakeQuestions.length === 0) {
        mistakesList.innerHTML = `
            <div class="empty-state">
                <h3>错题本为空</h3>
                <p>继续刷题，答错的题目会自动添加到这里</p>
                <button onclick="switchMode('practice')">开始刷题</button>
            </div>
        `;
        return;
    }
    
    mistakesList.innerHTML = mistakeQuestions.map(q => `
        <div class="question-item">
            <h3>${q.title}</h3>
            <p>${q.content}</p>
            <div class="question-meta">
                <span>章节：${q.chapterName}</span>
                <span>难度：${q.difficultyName}</span>
            </div>
            <div class="question-actions">
                <button onclick="showExplanation(${q.id})">查看解析</button>
                <button onclick="removeFromMistakes(${q.id})">移除错题</button>
            </div>
        </div>
    `).join('');
}

// 从错题本移除
function removeFromMistakes(id) {
    mistakes = mistakes.filter(mistakeId => mistakeId !== id);
    localStorage.setItem('mistakes', JSON.stringify(mistakes));
    renderMistakesList();
}

// 渲染智能推荐
function renderRecommendList() {
    const recommendList = document.getElementById('recommend-list');
    
    // 基于错题和答题情况推荐题目
    const recommendedQuestions = getRecommendedQuestions();
    
    if (recommendedQuestions.length === 0) {
        recommendList.innerHTML = `
            <div class="empty-state">
                <h3>暂无推荐题目</h3>
                <p>继续刷题，系统会根据你的答题情况推荐相关题目</p>
                <button onclick="switchMode('practice')">开始刷题</button>
            </div>
        `;
        return;
    }
    
    recommendList.innerHTML = recommendedQuestions.map(q => `
        <div class="question-item">
            <h3>${q.title}</h3>
            <p>${q.content}</p>
            <div class="question-meta">
                <span>章节：${q.chapterName}</span>
                <span>难度：${q.difficultyName}</span>
            </div>
            <div class="question-actions">
                <button onclick="showExplanation(${q.id})">查看解析</button>
                <button onclick="addToPractice(${q.id})">加入刷题</button>
            </div>
        </div>
    `).join('');
}

// 获取推荐题目
function getRecommendedQuestions() {
    // 简单的推荐算法：优先推荐错题所在章节的题目，以及用户答错的题目类型
    const recommended = [];
    const mistakeChapters = [...new Set(mistakes.map(id => questions.find(q => q.id === id).chapter))];
    
    // 推荐错题章节的其他题目
    for (const chapter of mistakeChapters) {
        const chapterQuestions = questions.filter(q => q.chapter === chapter && !mistakes.includes(q.id));
        recommended.push(...chapterQuestions);
    }
    
    // 如果推荐不足，添加其他题目
    if (recommended.length < 5) {
        const otherQuestions = questions.filter(q => !recommended.includes(q) && !mistakes.includes(q.id));
        recommended.push(...otherQuestions.slice(0, 5 - recommended.length));
    }
    
    return recommended.slice(0, 5);
}

// 初始化
init();