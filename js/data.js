const WORKS = {
  aigc: [
    { id: 'a1', title: '创意广告：dreamsprite', type: 'video', src: 'assets/works/aigc/dreamsprite.mov', cover: 'assets/works/aigc/cover-1.jpg' },
    { id: 'a2', title: '创意视频：Fucking AI',   type: 'video', src: 'assets/works/aigc/fucking-ai.mov',  cover: 'assets/works/aigc/cover-2.jpg' },
    { id: 'a3', title: '剧情短片：线团散作云',    type: 'video', src: 'assets/works/aigc/xian-tuan.mov',   cover: 'assets/works/aigc/cover-3.jpg' },
    { id: 'a4', title: '创意视频：水墨武侠',      type: 'video', src: 'assets/works/aigc/shuimo.mov',      cover: 'assets/works/aigc/cover-4.jpg' },
    { id: 'a5', title: '创意视频：博物馆的显眼包', type: 'video', src: 'assets/works/aigc/bowuguan.mov',    cover: 'assets/works/aigc/cover-5.jpg' },
    { id: 'a6', title: '创意视频：瞳孔',          type: 'video', src: 'assets/works/aigc/tongkong.mov',    cover: 'assets/works/aigc/cover-6.jpg' },
    { id: 'a7', title: '创意视频：过山车游览中国', type: 'video', src: 'assets/works/aigc/guoshanche.mp4',  cover: 'assets/works/aigc/cover-7.jpg' },
    { id: 'a8', title: '创意视频：反战',           type: 'video', src: 'assets/works/aigc/fanzhan.mp4',    cover: 'assets/works/aigc/cover-8.jpg' },
  ],
  video: [
    { id: 'v1', title: '甘肃政法大学法学院宣传片',                   type: 'video', src: 'assets/works/video/gansu.mp4',    cover: 'assets/works/video/cover-gansu.jpg' },
    { id: 'v2', title: '口播：最亲密的朋友',                       type: 'video', src: 'assets/works/video/kobo.mov',    cover: 'assets/works/video/cover-kobo.jpg' },
    { id: 'v3', title: '王亚洲舞蹈',                               type: 'video', src: 'assets/works/video/wangyz.mp4', cover: 'assets/works/video/cover-wangyz.jpg' },
    { id: 'v4', title: '沙龙拍摄',                                 type: 'video', src: 'assets/works/video/shalong.mov', cover: 'assets/works/video/cover-shalong.jpg' },
    { id: 'v5', title: '舞动太极',                                 type: 'video', src: 'assets/works/video/taiji.mp4',   cover: 'assets/works/video/cover-taiji.jpg' },
    { id: 'v6', title: '渝乐现场：舞剧《绝对考验》',                type: 'video', src: 'assets/works/video/wuju.mp4',   cover: 'assets/works/video/cover-wuju.jpg' },
    { id: 'v7', title: '渝乐现场：重马推出「拯救心脏」专题培训课程',  type: 'video', src: 'assets/works/video/chongma.mp4', cover: 'assets/works/video/cover-chongma.jpg' },
    { id: 'v8', title: '渝乐现场：开心麻花《乌龙山伯爵》在重庆上演',  type: 'video', src: 'assets/works/video/longshan.mp4', cover: 'assets/works/video/cover-longshan.jpg' },
  ],
  image: [
    { id: 'i1', title: '人像摄影 01',   type: 'image', src: 'assets/works/image/人像1.jpg' },
    { id: 'i2', title: '人像摄影 02',   type: 'image', src: 'assets/works/image/人像2.jpg' },
    { id: 'i3', title: '校园风光 01',   type: 'image', src: 'assets/works/image/校园风光1.jpg' },
    { id: 'i4', title: '校园风光 02',   type: 'image', src: 'assets/works/image/校园风光2.jpg' },
    { id: 'i5', title: '海报设计 01',   type: 'image', src: 'assets/works/image/海报1.jpg' },
    { id: 'i6', title: '海报设计 02',   type: 'image', src: 'assets/works/image/海报2.jpg' },
    { id: 'i7', title: '海报设计 03',   type: 'image', src: 'assets/works/image/海报3.jpg' },
    { id: 'i8', title: '海报设计 04',   type: 'image', src: 'assets/works/image/海报4.jpg' },
  ],
  text: [
    { id: 't1', title: '《中国教育报》：武汉体育学院以"四聚"强"四力" 打造特色体育思政', type: 'image', src: 'assets/works/text/cover-1.jpg', link: 'https://paper.jyb.cn/zgjyb/html/2025-07/20/content_144743_18727118.htm?sn=f33d02d695b4fd44&ts=1778148808' },
    { id: 't2', title: '新闻报道：廖三宁，亚洲杯上的武体健儿',                                   type: 'image', src: 'assets/works/text/cover-2.jpg', link: 'https://mp.weixin.qq.com/s/sadE1PtLnzpZmCy4eSreYw' },
    { id: 't3', title: '新闻报道：这条"美人鱼"，来自武体',                                     type: 'image', src: 'assets/works/text/cover-3.jpeg', link: 'https://mp.weixin.qq.com/s/CurfkW2U6cxzf3yRpUlkfg' },
    { id: 't4', title: '新闻报道：危急时刻，武体新生跪地施救',                                   type: 'image', src: 'assets/works/text/cover-4.jpeg', link: 'https://mp.weixin.qq.com/s/HHjjyefI4qYPtfAQ9kT0NQ' },
    { id: 't5', title: '新闻报道：一金一银！',                                                  type: 'image', src: 'assets/works/text/cover-5.jpg',  link: 'https://mp.weixin.qq.com/s/W2PnwsN0qFOCDjG36t6heg' },
    { id: 't6', title: '《湖北日报》：武体健儿闪耀新加坡世锦赛，斩获7金1银2铜',                    type: 'image', src: 'assets/works/text/cover-6.jpg',  link: 'https://news.hubeidaily.net/hbrbsharenew/index_share/5/4376082/3928055/3928055/0?w=1778150097223' },
    { id: 't7', title: '《湖北日报》：武汉体育学院学子斩获世界大运会一金一银',                      type: 'image', src: 'assets/works/text/cover-7.jpg',  link: 'https://news.hubeidaily.net/hbrbsharenew/index_share/5/4301280/3863340/3863340/0?w=1778150227655' },
    { id: 't8', title: '《湖北日报》：武体开学典礼"新星"闪耀',                                  type: 'image', src: 'assets/works/text/cover-8.jpg',  link: 'https://news.hubeidaily.net/hbrbsharenew/index_share/5/4547014/4081235/4081235/0?w=1778150357954' },
  ],
};

// Featured works shown on homepage carousel
const FEATURED = [
  { ...WORKS.aigc[0],  category: 'aigc'  },  // 创意广告：dreamsprite
  { ...WORKS.aigc[1],  category: 'aigc'  },  // 创意视频：Fucking AI
  { ...WORKS.aigc[2],  category: 'aigc'  },  // 剧情短片：线团散作云
  { ...WORKS.aigc[3],  category: 'aigc'  },  // 创意视频：水墨武侠
  { ...WORKS.aigc[4],  category: 'aigc'  },  // 创意视频：博物馆的显眼包
  { ...WORKS.video[0], category: 'video' },  // 甘肃政法大学法学院宣传片
  { ...WORKS.video[2], category: 'video' },  // 王亚洲舞蹈
  { ...WORKS.video[5], category: 'video' },  // 渝乐现场：舞剧《绝对考验》
];

const CATEGORY_LABELS = {
  aigc:  'AIGC',
  video: 'Video',
  image: 'Image',
  text:  'Article',
};

const CONTACT = {
  email:  'xz563611@163.com',
  phone:  '17783463206',
  wechat: 'xz986387492',
};
