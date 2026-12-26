export interface PartnerProfile {
  name: string;
  latinName: string;
  roleLabel: string;
  bio: string;
  avatar: string;
  birthday: string;
  links: Array<{ label: string; url: string }>;
}

export interface AnniversaryItem {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  kind: "anniversary" | "birthday";
  note: string;
}

export type StoryTag = "初遇" | "旅行" | "日常" | "纪念";

export interface StoryEntry {
  id: string;
  date: string;
  title: string;
  location: string;
  tag: StoryTag;
  image: string;
  excerpt: string;
  detail: string;
}

export interface PhotoMemory {
  id: string;
  src: string;
  caption: string;
  date: string;
  location: string;
  filmStock: string;
}

export interface BucketGoal {
  id: string;
  title: string;
  category: "旅行" | "烟火日常" | "约定";
  done: boolean;
  completedDate?: string;
}

export interface CoupleConfig {
  siteTitle: string;
  heroTitle: string;
  motto: string;
  firstMeetDate: string; // YYYY-MM-DD
  firstMeetTime: string; // HH:mm:ss
  timeZone: string;
  partner1: PartnerProfile;
  partner2: PartnerProfile;
  anniversaries: AnniversaryItem[];
  stories: StoryEntry[];
  photos: PhotoMemory[];
  bucketList: BucketGoal[];
  whispers: Array<{ text: string; author: string; date: string }>;
  music: {
    title: string;
    artist: string;
    url: string;
  };
}

export const defaultCoupleConfig: CoupleConfig = {
  siteTitle: "Love Log",
  heroTitle: "把微小的日常，酿成一辈子的档案",
  motto: "从春末的傍晚到往后的每个四季，以胶片与时间记录每一次并肩。",
  firstMeetDate: "2024-05-20",
  firstMeetTime: "18:30:00",
  timeZone: "Asia/Shanghai",
  partner1: {
    name: "林屿",
    latinName: "LIN YU",
    roleLabel: "光影收藏者",
    bio: "随身带着胶片相机，习惯在日落前按下快门，留住风掠过发梢的瞬间。",
    avatar: "./images/partner1.jpg",
    birthday: "1998-09-14",
    links: [
      { label: "GitHub", url: "https://github.com/tuhang" },
      { label: "Instagram", url: "https://instagram.com" },
    ],
  },
  partner2: {
    name: "苏禾",
    latinName: "SU HE",
    roleLabel: "四季记录者",
    bio: "偏爱海边晚风与手冲拿铁，总能把平淡的周末过成值得反复翻阅的章节。",
    avatar: "./images/partner2.jpg",
    birthday: "1999-03-27",
    links: [
      { label: "微博", url: "https://weibo.com" },
      { label: "小红书", url: "https://www.xiaohongshu.com" },
    ],
  },
  anniversaries: [
    {
      id: "anniv-start",
      title: "恋爱纪念日",
      date: "2024-05-20",
      kind: "anniversary",
      note: "在梧桐树影下确认彼此心意的那天",
    },
    {
      id: "bday-1",
      title: "林屿的生日",
      date: "1998-09-14",
      kind: "birthday",
      note: "一份温热的手写明信片与秋日蛋糕",
    },
    {
      id: "bday-2",
      title: "苏禾的生日",
      date: "1999-03-27",
      kind: "birthday",
      note: "春天的风里永远藏着偏爱与惊喜",
    },
  ],
  stories: [
    {
      id: "story-1",
      date: "2024.05.20",
      title: "巷口咖啡馆的第一次长谈",
      location: "上海 安福路",
      tag: "初遇",
      image: "./images/memory-cafe.jpg",
      excerpt: "原本只约了一小时喝拿铁，不知不觉聊到窗外路灯亮起。",
      detail:
        "那天下午阳光斜照在原木长桌上，我们从胶片相机聊到各自喜欢的城市，窗外起风时才发现已经坐了整整四个小时。分别时在路口挥了三次手，那一刻就知道故事才刚刚开始。",
    },
    {
      id: "story-2",
      date: "2024.08.17",
      title: "潮汐退去前的海岸线散步",
      location: "青岛 小麦岛",
      tag: "旅行",
      image: "./images/memory-sea.jpg",
      excerpt: "海风带着微咸的温度，天空从橘粉沉入深蓝，我们听完了整张专辑。",
      detail:
        "傍晚六点半走到海边栈道，夕阳把云层染成淡绯色。一人一只耳机，听着潮声从涨潮走到暮色降临，把第一张海边合影留在了那卷胶片的第 17 格。",
    },
    {
      id: "story-3",
      date: "2024.11.09",
      title: "雨夜与同一把透明长柄伞",
      location: "杭州 满觉陇",
      tag: "日常",
      image: "./images/memory-rain.jpg",
      excerpt: "细雨落在石板路与车窗玻璃上，街灯把整个夜晚拉成慢镜头。",
      detail:
        "晚饭后突降秋雨，便利店只剩最后一把透明伞。我们并肩慢吞吞走回住处，路过糖炒栗子摊买了一袋热栗子，雨水敲在伞面上的声音至今记得清清楚楚。",
    },
    {
      id: "story-4",
      date: "2025.05.20",
      title: "海拔千米的星空一周年",
      location: "安吉 云上山脊",
      tag: "纪念",
      image: "./images/memory-stars.jpg",
      excerpt: "关掉手机信号，在山顶晚风里等云层散开，数到了四颗流星。",
      detail:
        "一周年没有去喧闹的餐厅，而是开车上山支起双人椅。深夜云雾散开后银河格外清澈，两盏暖光营地灯照着我们写给明年今日的信。",
    },
    {
      id: "story-5",
      date: "2026.01.01",
      title: "暮色光晕与新一年的清单",
      location: "家中阳台",
      tag: "日常",
      image: "./images/memory-dusk.jpg",
      excerpt: "热红酒刚刚煮好，远方升起的金色光芒照亮了新一页日历。",
      detail:
        "一起在厨房忙活了一整个傍晚，倒数零点时碰杯许愿，把今年想抵达的海岸与想做的小事一条条写进了愿望手记。",
    },
  ],
  photos: [
    {
      id: "photo-1",
      src: "./images/memory-cafe.jpg",
      caption: "初见那天的窗边拿铁与长木桌",
      date: "2024.05.20",
      location: "上海 安福路",
      filmStock: "Kodak Portra 400",
    },
    {
      id: "photo-2",
      src: "./images/memory-sea.jpg",
      caption: "海风轻拂的盛夏潮汐",
      date: "2024.08.17",
      location: "青岛 海岸线",
      filmStock: "Cinestill 50D",
    },
    {
      id: "photo-3",
      src: "./images/memory-rain.jpg",
      caption: "秋雨落满玻璃窗的夜晚",
      date: "2024.11.09",
      location: "杭州 雨巷",
      filmStock: "Cinestill 800T",
    },
    {
      id: "photo-4",
      src: "./images/memory-stars.jpg",
      caption: "一周年山脊之上的澄澈星河",
      date: "2025.05.20",
      location: "安吉 云上山脊",
      filmStock: "Fujifilm Provia 100F",
    },
    {
      id: "photo-5",
      src: "./images/memory-dusk.jpg",
      caption: "余晖里并肩走过的剪影",
      date: "2026.01.01",
      location: "城市日落",
      filmStock: "Kodak Gold 200",
    },
  ],
  bucketList: [
    { id: "b1", title: "一起看一次完整的海上日落", category: "旅行", done: true, completedDate: "2024.08.17" },
    { id: "b2", title: "在雨天逛一家藏在巷子里的旧书店", category: "烟火日常", done: true, completedDate: "2024.11.09" },
    { id: "b3", title: "一起拍完一整卷 35mm 彩色胶片", category: "烟火日常", done: true, completedDate: "2025.02.14" },
    { id: "b4", title: "去山顶露营看一次夏日银河", category: "旅行", done: true, completedDate: "2025.05.20" },
    { id: "b5", title: "亲手给对方做一顿从早市买菜的晚餐", category: "烟火日常", done: true, completedDate: "2025.09.14" },
    { id: "b6", title: "在零点倒数时一起看新年烟花", category: "约定", done: true, completedDate: "2026.01.01" },
    { id: "b7", title: "冬天去北方小镇看一场大雪", category: "旅行", done: false },
    { id: "b8", title: "沿着环海公路自驾一整周", category: "旅行", done: false },
    { id: "b9", title: "一起领养一只黏人的小猫", category: "约定", done: false },
    { id: "b10", title: "把合照印成一本装帧考究的纸质画册", category: "烟火日常", done: false },
    { id: "b11", title: "在海边小屋听着雨声睡到自然醒", category: "旅行", done: false },
    { id: "b12", title: "每年纪念日互写一封明年拆封的信", category: "约定", done: false },
  ],
  whispers: [
    { text: "世界很大，幸好你在我伸手就能碰到的地方。", author: "林屿", date: "2024.05.20" },
    { text: "和你在一起后，连等红灯的三十秒都变得值得期待。", author: "苏禾", date: "2024.08.17" },
    { text: "我想把所有好看的晚霞，都第一时间拍给你看。", author: "林屿", date: "2024.11.09" },
    { text: "四季更迭，唯独想和你慢慢走这件事从没变过。", author: "苏禾", date: "2025.05.20" },
    { text: "最好的浪漫，是柴米油盐里依然彼此偏爱。", author: "林屿", date: "2025.09.14" },
    { text: "下一个一千天，也请继续多多指教。", author: "苏禾", date: "2026.01.01" },
  ],
  music: {
    title: "Starlight Rhodes",
    artist: "Love Log Ambient",
    url: "",
  },
};

export const CONFIG_STORAGE_KEY = "love-log-custom-config-v3";
export const BUCKET_STORAGE_KEY = "love-log-bucket-state-v3";

export function loadCoupleConfig(): CoupleConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return defaultCoupleConfig;
    const parsed = JSON.parse(raw) as Partial<CoupleConfig>;
    return {
      ...defaultCoupleConfig,
      ...parsed,
      partner1: { ...defaultCoupleConfig.partner1, ...parsed.partner1 },
      partner2: { ...defaultCoupleConfig.partner2, ...parsed.partner2 },
      music: { ...defaultCoupleConfig.music, ...parsed.music },
    };
  } catch {
    return defaultCoupleConfig;
  }
}

export function saveCoupleConfig(config: CoupleConfig): void {
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage errors
  }
}

export function resetCoupleConfig(): void {
  try {
    localStorage.removeItem(CONFIG_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
