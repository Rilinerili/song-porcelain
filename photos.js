"use strict";
const photoSources = {};
const collection = {
  "ge": [
    {
      "title": "哥窑青釉八方杯",
      "links": [
        [
          "故宫博物院",
          "https://intl.dpm.org.cn/Ceramicsis/622.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ge-1-1.png"
        ]
      ]
    },
    {
      "title": "哥窑灰青釉胆式瓶",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/226890.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ge-2-1.jpg"
        ]
      ],
      "description": "展板上是米色釉，这件胆式瓶披着灰青釉。看看它细长的脖子和鼓鼓的肚子，找找哪里能看到最细的裂纹。",
      "related": true
    },
    {
      "title": "哥窑青釉贯耳瓶",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/227509.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ge-3-1.jpg"
        ],
        [
          "底部",
          "ge-3-2.jpg"
        ]
      ]
    },
    {
      "title": "哥窑青釉双耳三足炉",
      "links": [
        [
          "故宫博物院",
          "https://intl.dpm.org.cn/Ceramicsis/591.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ge-4-1.png"
        ]
      ],
      "description": "展板里炉子的腿又细又长。这只双耳三足炉却把短短的脚藏在圆肚子下，口沿上还有一双竖起的耳朵。",
      "related": true
    },
    {
      "title": "哥窑青釉海棠式花盆",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/226990.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ge-5-1.jpg"
        ],
        [
          "俯视",
          "ge-5-2.jpg"
        ],
        [
          "底部",
          "ge-5-3.jpg"
        ]
      ],
      "description": "从上面看，盆口像一朵海棠花。点一下「底部」，看看小脚之间藏着几个排水孔。"
    },
    {
      "title": "哥窑米黄釉贯耳瓶",
      "links": [
        [
          "故宫博物院",
          "https://intl.dpm.org.cn/Ceramicsis/1186.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ge-6-1.png"
        ]
      ],
      "description": "同样是贯耳瓶，这只瓶子的釉色偏米黄，耳朵长在瓶颈两侧。和前一只比一比，哪只的肚子更长？",
      "related": true
    },
    {
      "title": "哥窑青釉双鱼耳炉",
      "links": [
        [
          "故宫博物院",
          "https://intl.dpm.org.cn/Ceramicsis/651.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ge-7-1.png"
        ]
      ]
    }
  ],
  "ding": [
    {
      "title": "定窑白釉刻划花石榴纹碗",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/228028.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ding-1-1.jpg"
        ],
        [
          "碗心",
          "ding-1-2.jpg"
        ]
      ],
      "description": "碗里的枝条弯弯曲曲，叶子中间藏着石榴。点一下「碗心」，顺着花纹找找看。"
    },
    {
      "title": "定窑白釉刻划花内荷莲外莲瓣纹盘",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/228017.html"
        ]
      ],
      "views": [
        [
          "侧面",
          "ding-2-1.jpg"
        ],
        [
          "盘心",
          "ding-2-2.jpg"
        ],
        [
          "背面",
          "ding-2-3.jpg"
        ]
      ],
      "description": "花纹藏在盘子的两面。翻到背面，看看从圈足往外伸的一圈莲瓣，像不像一朵正在打开的花？"
    },
    {
      "title": "定窑白釉刻花荷莲纹梅瓶",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/228036.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ding-3-1.jpg"
        ]
      ]
    },
    {
      "title": "定窑白釉孩儿枕",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/226760.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ding-4-1.jpg"
        ]
      ]
    },
    {
      "title": "定窯 白瓷劃花蓮紋長頸瓶",
      "links": [
        [
          "國立故宮博物院，台北",
          "https://digitalarchive.npm.gov.tw/Collection/Detail/66?dep=U"
        ],
        [
          "CC BY 4.0",
          "https://creativecommons.org/licenses/by/4.0/"
        ],
        [
          "转载图源",
          "https://www.ashoucang.com/article-43920-1.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ding-5-1.jpg"
        ]
      ]
    },
    {
      "title": "定窑刻划花荷莲纹葵口碗",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/227123.html"
        ]
      ],
      "views": [
        [
          "侧面",
          "ding-6-1.jpg"
        ],
        [
          "碗心",
          "ding-6-2.jpg"
        ]
      ],
      "description": "碗口分成一瓣一瓣，像一朵盛开的葵花。换到「碗心」，还可以看看里面的荷莲纹。"
    },
    {
      "title": "定窑白釉刻划花内海水双鱼外莲瓣纹温碗",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/228032.html"
        ]
      ],
      "views": [
        [
          "侧面",
          "ding-7-1.jpg"
        ],
        [
          "碗心",
          "ding-7-2.jpg"
        ],
        [
          "底部",
          "ding-7-3.jpg"
        ]
      ],
      "description": "这只温碗的外壁刻着一圈莲瓣。点开「碗心」，里面还藏着两条小鱼。"
    }
  ],
  "ru": [
    {
      "title": "汝窑天青釉刻花莲瓣纹熏炉与鸳鸯钮炉盖",
      "links": [
        [
          "中国建设银行《欣赏》",
          "https://lu.ccb.com/chn/2017-08/16/article_2021082106153826686.shtml"
        ]
      ],
      "views": [
        [
          "正面",
          "ru-1-1.jpg"
        ]
      ],
      "description": "照片里，下半部是刻着莲瓣纹的熏炉，上面还配着一个鸳鸯钮炉盖。小鸟正把头转向哪边？"
    },
    {
      "title": "汝窑天青釉盏托",
      "links": [
        [
          "河南博物院",
          "https://www.chnmus.net/sitesources/hnsbwy/page_pc/dzjp/mzyp/rytqyzt/list1.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ru-2-1.jpg"
        ]
      ],
      "description": "展板画的是葵瓣形盏托。照片里的盏托有一个圆圆的小高台，正好能托住茶盏。",
      "related": true
    },
    {
      "title": "汝窯 青瓷蓮花式溫碗",
      "links": [
        [
          "國立故宮博物院，台北",
          "https://digitalarchive.npm.gov.tw/Collection/Detail/35?dep=U"
        ],
        [
          "CC BY 4.0",
          "https://creativecommons.org/licenses/by/4.0/"
        ],
        [
          "故宫博物院图录，第 3 页",
          "https://www.dpm.org.cn/Uploads/File/2018/06/15/u5b235f662d760.pdf#page=3"
        ]
      ],
      "views": [
        [
          "正面",
          "ru-3-1.jpg"
        ]
      ]
    },
    {
      "title": "汝窑淡天青釉弦纹三足樽式炉",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/226752.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ru-4-1.jpg"
        ],
        [
          "底部",
          "ru-4-2.jpg"
        ],
        [
          "釉面",
          "ru-4-3.jpg"
        ]
      ],
      "description": "炉身有一圈圈凸起的弦纹。看看「底部」，就能一次找到三只小脚。"
    },
    {
      "title": "汝窑天蓝釉刻花鹅颈瓶",
      "links": [
        [
          "河南博物院",
          "https://www.chnmus.net/sitesources/hnsbwy/page_pc/dzjp/zpjc/cq/article23f85aa418494272a448ad9fceced19e.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ru-5-1.jpg"
        ]
      ]
    },
    {
      "title": "汝窑天青釉三足樽承盘",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/226762.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ru-6-1.jpg"
        ],
        [
          "底部",
          "ru-6-2.jpg"
        ]
      ]
    },
    {
      "title": "汝窯 青瓷紙槌瓶「奉華」銘",
      "links": [
        [
          "國立故宮博物院，台北",
          "https://digitalarchive.npm.gov.tw/Collection/Detail/32?dep=U"
        ],
        [
          "CC BY 4.0",
          "https://creativecommons.org/licenses/by/4.0/"
        ],
        [
          "转载图源",
          "https://www.ashoucang.com/article-43931-1.html"
        ]
      ],
      "views": [
        [
          "正面",
          "ru-7-1.jpg"
        ]
      ],
      "description": "馆藏把这类直筒肚、平肩膀的瓶子叫作「纸槌瓶」。看看它的肩膀和鹅颈瓶有什么不同。"
    }
  ],
  "jun": [
    {
      "title": "钧窑玫瑰紫釉渣斗式花盆",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/227151.html"
        ]
      ],
      "views": [
        [
          "正面",
          "jun-1-1.jpg"
        ],
        [
          "底部",
          "jun-1-2.jpg"
        ]
      ],
      "description": "工匠把花盆的口做得向外张开，肚子圆鼓鼓的。这种形状在馆藏里叫「渣斗式」。翻到底部看看水往哪里流。"
    },
    {
      "title": "钧窑玫瑰紫釉海棠式花盆",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/226903.html"
        ]
      ],
      "views": [
        [
          "正面",
          "jun-2-1.jpg"
        ],
        [
          "底部",
          "jun-2-2.jpg"
        ]
      ]
    },
    {
      "title": "钧窑月白釉出戟尊",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/227008.html"
        ]
      ],
      "views": [
        [
          "正面",
          "jun-3-1.jpg"
        ],
        [
          "足底",
          "jun-3-2.jpg"
        ]
      ]
    },
    {
      "title": "钧窑玫瑰紫釉菱花式三足花盆托",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/228004.html"
        ]
      ],
      "views": [
        [
          "正面",
          "jun-4-1.jpg"
        ],
        [
          "俯视",
          "jun-4-2.jpg"
        ],
        [
          "底部",
          "jun-4-3.jpg"
        ]
      ],
      "description": "浅浅的盆托可以放在花盆下面。从上面看，它的边缘像一圈花瓣。再看底部，能数出几只脚？"
    },
    {
      "title": "钧窑天蓝釉碗",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/227966.html"
        ]
      ],
      "views": [
        [
          "正面",
          "jun-5-1.jpg"
        ],
        [
          "底部",
          "jun-5-2.jpg"
        ]
      ]
    },
    {
      "title": "钧窑天青釉紫彩长颈瓶",
      "links": [
        [
          "德基艺术博物馆",
          "https://www.dejiart.com/en/digital_library/junyaotianlanyouzicaizhangjingping/"
        ]
      ],
      "views": [
        [
          "正面",
          "jun-6-1.jpg"
        ]
      ],
      "description": "展板上画的是红斑长颈瓶。这件长颈瓶的青釉上晕开了一团紫彩，像一片小小的晚霞。",
      "related": true
    },
    {
      "title": "钧窑玫瑰紫釉仰钟式花盆",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/227946.html"
        ]
      ],
      "views": [
        [
          "正面",
          "jun-7-1.jpg"
        ],
        [
          "底部",
          "jun-7-2.jpg"
        ]
      ]
    }
  ],
  "guan": [
    {
      "title": "官窯 青瓷葵口碗",
      "links": [
        [
          "國立故宮博物院，台北",
          "https://digitalarchive.npm.gov.tw/Collection/Detail/26549?dep=U"
        ],
        [
          "CC BY 4.0",
          "https://creativecommons.org/licenses/by/4.0/"
        ],
        [
          "转载图源",
          "https://www.ashoucang.com/article-45112-1.html"
        ]
      ],
      "views": [
        [
          "正面",
          "guan-1-1.jpg"
        ]
      ]
    },
    {
      "title": "官窯 青瓷弦紋貫耳壺",
      "links": [
        [
          "國立故宮博物院，台北",
          "https://digitalarchive.npm.gov.tw/Collection/Detail/26352?dep=U"
        ],
        [
          "CC BY 4.0",
          "https://creativecommons.org/licenses/by/4.0/"
        ],
        [
          "转载图源",
          "https://www.ashoucang.com/article-45063-1.html"
        ]
      ],
      "views": [
        [
          "正面",
          "guan-2-1.jpg"
        ]
      ]
    },
    {
      "title": "官窯 青瓷尊",
      "links": [
        [
          "國立故宮博物院，台北",
          "https://digitalarchive.npm.gov.tw/Collection/Detail/18?dep=U"
        ],
        [
          "CC BY 4.0",
          "https://creativecommons.org/licenses/by/4.0/"
        ],
        [
          "转载图源",
          "https://www.ashoucang.com/article-45094-1.html"
        ]
      ],
      "views": [
        [
          "正面",
          "guan-3-1.jpg"
        ]
      ]
    },
    {
      "title": "官窯 青瓷八方弦紋盤口瓶",
      "links": [
        [
          "國立故宮博物院，台北",
          "https://digitalarchive.npm.gov.tw/Collection/Detail/26064?dep=U"
        ],
        [
          "CC BY 4.0",
          "https://creativecommons.org/licenses/by/4.0/"
        ],
        [
          "转载图源",
          "https://www.ashoucang.com/article-45050-1.html"
        ]
      ],
      "views": [
        [
          "正面",
          "guan-4-1.jpg"
        ]
      ]
    },
    {
      "title": "官窑青釉方花盆",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/227508.html"
        ]
      ],
      "views": [
        [
          "正面",
          "guan-5-1.jpg"
        ],
        [
          "底部",
          "guan-5-2.jpg"
        ]
      ]
    },
    {
      "title": "官窑粉青釉弦纹瓶",
      "links": [
        [
          "故宫博物院",
          "https://www.dpm.org.cn/collection/ceramic/226843.html"
        ]
      ],
      "views": [
        [
          "正面",
          "guan-6-1.jpg"
        ],
        [
          "底部",
          "guan-6-2.jpg"
        ]
      ]
    },
    {
      "title": "官窯 青瓷菱花式洗",
      "links": [
        [
          "國立故宮博物院，台北",
          "https://digitalarchive.npm.gov.tw/Collection/Detail/47252?dep=U"
        ],
        [
          "CC BY 4.0",
          "https://creativecommons.org/licenses/by/4.0/"
        ],
        [
          "转载图源",
          "https://www.ashoucang.com/article-45096-1.html"
        ]
      ],
      "views": [
        [
          "正面",
          "guan-7-1.jpg"
        ]
      ]
    }
  ]
};
