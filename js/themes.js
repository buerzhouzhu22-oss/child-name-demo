// 主题数据配置
// 儿童识字小报 - 主题词汇列表

const themes = {
    // 主题1：超市购物
    supermarket: {
        name: "超市购物",
        icon: "🛒",
        titles: ["快乐超市", "走进超市", "购物小达人"],
        categories: {
            core: [
                { pinyin: "shōu yín yuán", hanzi: "收银员" },
                { pinyin: "huò jià", hanzi: "货架" },
                { pinyin: "tuī chē", hanzi: "推车" },
                { pinyin: "zhì liàng jiǎn yàn yuán", hanzi: "质量检验员" },
                { pinyin: "rù kǒu", hanzi: "入口" }
            ],
            common: [
                { pinyin: "píng guǒ", hanzi: "苹果" },
                { pinyin: "niú nǎi", hanzi: "牛奶" },
                { pinyin: "miàn bāo", hanzi: "面包" },
                { pinyin: "yá gāo", hanzi: "牙膏" },
                { pinyin: "xiāng jiāo", hanzi: "香蕉" },
                { pinyin: "bǐng gān", hanzi: "饼干" },
                { pinyin: "shuǐ guǒ", hanzi: "水果" },
                { pinyin: "shū cài", hanzi: "蔬菜" }
            ],
            environment: [
                { pinyin: "chū kǒu", hanzi: "出口" },
                { pinyin: "rù kǒu", hanzi: "入口" },
                { pinyin: "dēng", hanzi: "灯" },
                { pinyin: "qiáng", hanzi: "墙" },
                { pinyin: "chuāng", hanzi: "窗" }
            ]
        }
    },

    // 主题2：医院
    hospital: {
        name: "医院",
        icon: "🏥",
        titles: ["爱心医院", "温暖医院", "健康小卫士"],
        categories: {
            core: [
                { pinyin: "yī shēng", hanzi: "医生" },
                { pinyin: "hù shi", hanzi: "护士" },
                { pinyin: "yào jià", hanzi: "药架" },
                { pinyin: "bìng chuáng", hanzi: "病床" },
                { pinyin: "dǎ zhēn", hanzi: "打针" }
            ],
            common: [
                { pinyin: "tīng zi", hanzi: "听诊器" },
                { pinyin: "yào", hanzi: "药" },
                { pinyin: "yào shuǐ", hanzi: "药水" },
                { pinyin: "kǒu zhào", hanzi: "口罩" },
                { pinyin: "zhēn", hanzi: "针" },
                { pinyin: "tǐ wēn ji", hanzi: "体温计" },
                { pinyin: "shǒu shù dāo", hanzi: "手术刀" },
                { pinyin: "bēng dài", hanzi: "绷带" }
            ],
            environment: [
                { pinyin: "bào gào dān", hanzi: "报告单" },
                { pinyin: "pái", hanzi: "牌" },
                { pinyin: "mén", hanzi: "门" },
                { pinyin: "guāng", hanzi: "光" },
                { pinyin: "yī yuàn", hanzi: "医院" }
            ]
        }
    },

    // 主题3：公园
    park: {
        name: "公园",
        icon: "🌳",
        titles: ["美丽公园", "快乐公园", "周末去公园"],
        categories: {
            core: [
                { pinyin: "qiāo qiāo bǎn", hanzi: "跷跷板" },
                { pinyin: "huá tǐ", hanzi: "滑梯" },
                { pinyin: "qiū qiān", hanzi: "秋千" },
                { pinyin: "yǐ zi", hanzi: "椅子" },
                { pinyin: "xiǎo qiáo", hanzi: "小桥" }
            ],
            common: [
                { pinyin: "huā", hanzi: "花" },
                { pinyin: "shù", hanzi: "树" },
                { pinyin: "niǎo", hanzi: "鸟" },
                { pinyin: "yú", hanzi: "鱼" },
                { pinyin: "shuǐ", hanzi: "水" },
                { pinyin: "gǒu", hanzi: "狗" },
                { pinyin: "māo", hanzi: "猫" },
                { pinyin: "cǎo", hanzi: "草" }
            ],
            environment: [
                { pinyin: "lù", hanzi: "路" },
                { pinyin: "tài yáng", hanzi: "太阳" },
                { pinyin: "yún", hanzi: "云" },
                { pinyin: "xīng xing", hanzi: "星星" },
                { pinyin: "hú", hanzi: "湖" }
            ]
        }
    },

    // 主题4：学校
    school: {
        name: "学校",
        icon: "🏫",
        titles: ["快乐学校", "我的学校", "上学啦"],
        categories: {
            core: [
                { pinyin: "lǎo shī", hanzi: "老师" },
                { pinyin: "hēi bǎn", hanzi: "黑板" },
                { pinyin: "zhuō zi", hanzi: "桌子" },
                { pinyin: "yǐ zi", hanzi: "椅子" },
                { pinyin: "shū bāo", hanzi: "书包" }
            ],
            common: [
                { pinyin: "bǐ", hanzi: "笔" },
                { pinyin: "shū", hanzi: "书" },
                { pinyin: "běn zi", hanzi: "本子" },
                { pinyin: "chǐ", hanzi: "尺" },
                { pinyin: "xiàng pí", hanzi: "橡皮" },
                { pinyin: "qiān bǐ", hanzi: "铅笔" },
                { pinyin: "wén jù hé", hanzi: "文具盒" },
                { pinyin: "qí zi", hanzi: "旗子" }
            ],
            environment: [
                { pinyin: "qiáng", hanzi: "墙" },
                { pinyin: "dēng", hanzi: "灯" },
                { pinyin: "chuāng", hanzi: "窗" },
                { pinyin: "mén", hanzi: "门" },
                { pinyin: "hēi bǎn", hanzi: "黑板" }
            ]
        }
    },

    // 主题5：厨房
    kitchen: {
        name: "厨房",
        icon: "🍳",
        titles: ["美味厨房", "我爱做饭", "厨房小帮手"],
        categories: {
            core: [
                { pinyin: "guō", hanzi: "锅" },
                { pinyin: "pén", hanzi: "盆" },
                { pinyin: "chú chú", hanzi: "橱厨" },
                { pinyin: "dāo", hanzi: "刀" },
                { pinyin: "huǒ lú", hanzi: "火炉" }
            ],
            common: [
                { pinyin: "pán", hanzi: "盘" },
                { pinyin: "wǎn", hanzi: "碗" },
                { pinyin: "kuài zi", hanzi: "筷子" },
                { pinyin: "mǐ fàn", hanzi: "米饭" },
                { pinyin: "shuǐ", hanzi: "水" },
                { pinyin: "cài", hanzi: "菜" },
                { pinyin: "jī dàn", hanzi: "鸡蛋" },
                { pinyin: "cù", hanzi: "醋" }
            ],
            environment: [
                { pinyin: "dēng", hanzi: "灯" },
                { pinyin: "qiáng", hanzi: "墙" },
                { pinyin: "chuāng", hanzi: "窗" },
                { pinyin: "zhuō zi", hanzi: "桌子" },
                { pinyin: "yǐ zi", hanzi: "椅子" }
            ]
        }
    },

    // 主题6：动物园
    zoo: {
        name: "动物园",
        icon: "🦁",
        titles: ["欢乐动物园", "动物朋友", "探秘动物园"],
        categories: {
            core: [
                { pinyin: "hóu zi", hanzi: "猴子" },
                { pinyin: "lǎo hǔ", hanzi: "老虎" },
                { pinyin: "dà xiàng", hanzi: "大象" },
                { pinyin: "xióng māo", hanzi: "熊猫" },
                { pinyin: "cháng jǐng lù", hanzi: "长颈鹿" }
            ],
            common: [
                { pinyin: "niǎo", hanzi: "鸟" },
                { pinyin: "kǒng què", hanzi: "孔雀" },
                { pinyin: "yú", hanzi: "鱼" },
                { pinyin: "tù zi", hanzi: "兔子" },
                { pinyin: "xiǎo gǒu", hanzi: "小狗" },
                { pinyin: "xiǎo māo", hanzi: "小猫" },
                { pinyin: "xióng", hanzi: "熊" },
                { pinyin: "lù", hanzi: "鹿" }
            ],
            environment: [
                { pinyin: "lóng zi", hanzi: "笼子" },
                { pinyin: "qiáng", hanzi: "墙" },
                { pinyin: "lù", hanzi: "路" },
                { pinyin: "shù", hanzi: "树" },
                { pinyin: "cǎo", hanzi: "草" }
            ]
        }
    },

    // 主题7：交通工具
    transport: {
        name: "交通工具",
        icon: "🚗",
        titles: ["交通工具小百科", "出行安全", "文明出行"],
        categories: {
            core: [
                { pinyin: "gōng gòng qì chē", hanzi: "公共汽车" },
                { pinyin: "jiào chē", hanzi: "轿车" },
                { pinyin: "lù", hanzi: "路" },
                { pinyin: "hóng lǜ dēng", hanzi: "红绿灯" },
                { pinyin: "xíng rén dào", hanzi: "行人道" }
            ],
            common: [
                { pinyin: "lún zi", hanzi: "轮子" },
                { pinyin: "dēng", hanzi: "灯" },
                { pinyin: "mén", hanzi: "门" },
                { pinyin: "chuāng", hanzi: "窗" },
                { pinyin: "tài yáng", hanzi: "太阳" },
                { pinyin: "lù pái", hanzi: "路牌" },
                { pinyin: "lù jiǎo", hanzi: "路角" },
                { pinyin: "sī jī", hanzi: "司机" }
            ],
            environment: [
                { pinyin: "qiáng", hanzi: "墙" },
                { pinyin: "lù", hanzi: "路" },
                { pinyin: "shù", hanzi: "树" },
                { pinyin: "yún", hanzi: "云" },
                { pinyin: "cǎo", hanzi: "草" }
            ]
        }
    },

    // 主题8：图书馆
    library: {
        name: "图书馆",
        icon: "📚",
        titles: ["知识的海洋", "我爱阅读", "图书馆小记"],
        categories: {
            core: [
                { pinyin: "shū jià", hanzi: "书架" },
                { pinyin: "yuè lǎn shì", hanzi: "阅览室" },
                { pinyin: "shū bāo", hanzi: "书包" },
                { pinyin: "zhuō zi", hanzi: "桌子" },
                { pinyin: "yǐ zi", hanzi: "椅子" }
            ],
            common: [
                { pinyin: "shū", hanzi: "书" },
                { pinyin: "bǐ", hanzi: "笔" },
                { pinyin: "běn zi", hanzi: "本子" },
                { pinyin: "bào zhǐ", hanzi: "报纸" },
                { pinyin: "zá zhì", hanzi: "杂志" },
                { pinyin: "diàn nǎo", hanzi: "电脑" },
                { pinyin: "fěn bǐ", hanzi: "粉笔" },
                { pinyin: "wén jù hé", hanzi: "文具盒" }
            ],
            environment: [
                { pinyin: "qiáng", hanzi: "墙" },
                { pinyin: "dēng", hanzi: "灯" },
                { pinyin: "chuāng", hanzi: "窗" },
                { pinyin: "mén", hanzi: "门" },
                { pinyin: "lù", hanzi: "路" }
            ]
        }
    }
};

// 导出主题数据
if (typeof module !== 'undefined' && module.exports) {
    module.exports = themes;
}
