export interface PartnerProfile {
  name: string;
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
  excerpt: string;
  detail: string;
}

export interface PhotoMemory {
  id: string;
  src: string;
  caption: string;
  date: string;
  location: string;
  tilt: number;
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
  whispers: Array<{ text: string; author: string }>;
  music: {
    title: string;
    artist: string;
    url: string; // Leave empty to use built-in warm ambient chord synth
  };
}

/**
 * Single source of truth for your Love Log site.
 * Fork the repo, customize the fields below (or use the in-page Customizer to export JSON),
 * push to `main`, and GitHub Actions will publish automatically to GitHub Pages.
 */
export const defaultCoupleConfig: CoupleConfig = {
  siteTitle: "Love Log",
  heroTitle: "把微小的日常，酿成一辈子的档案",
  motto: "从春末的傍晚到往后的每个四季，记下每一次心动与并肩。",
  firstMeetDate: "2024-05-20",
  firstMeetTime: "18:30:00",
  timeZone: "Asia/Shanghai",
  partner1: {
    name: "林屿",
    roleLabel: "记录光影的人",
    bio: "胶片相机常驻背包，喜欢在黄昏替你拍下风吹过头发的瞬间。",
    avatar: "./images/partner1.jpg",
    birthday: "1998-09-14",
    links: [
      { label: "GitHub", url: "https://github.com/tuhang" },
      { label: "Instagram", url: "https://instagram.com" },
    ],
  },
  partner2: {
    name: "苏禾",
    roleLabel: "收藏四季的人",
    bio: "热衷冰美式与海边散步，总能把普通周末过成值得回味的假期。",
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
      note: "提前备好蛋糕和一张手写明信片",
    },
    {
      id: "bday-2",
      title: "苏禾的生日",
      date: "1999-03-27",
      kind: "birthday",
      note: "春天的风里总有偏爱与惊喜",
    },
  ],
  stories: [
    {
      id: "story-1",
      date: "2024-05-20",
      title: "巷口咖啡馆的第一次长谈",
      location: "上海 · 安福路",
      tag: "初遇",
      excerpt: "原本只约了一小时喝拿铁，不知不觉聊到路灯亮起。",
      detail:
        "那天下午阳光斜照在木桌上，我们从胶片相机聊到各自喜欢的城市，窗外起风的时候才发现已经坐了整整四个小时。分开时在路口挥了三次手，那一刻就知道故事才刚刚开始。",
    },
    {
      id: "story-2",
      date: "2024-08-17",
      title: "蓝调时刻的海岸线散步",
      location: "青岛 · 小麦岛",
      tag: "旅行",
      excerpt: "海风有点咸，天空从橘粉变成深蓝，我们听完了整张专辑。",
      detail:
        "傍晚六点半走到海边栈道，夕阳把云层染成淡粉色。一人一只耳机，听着海浪声从涨潮走到夜色降临，在礁石边拍下了第一张合影。",
    },
    {
      id: "story-3",
      date: "2024-11-09",
      title: "雨夜共撑一把透明伞",
      location: "杭州 · 满觉陇",
      tag: "日常",
      excerpt: "晚桂香气混着细雨，街头灯影落在地砖上像电影画面。",
      detail:
        "晚饭后突降小雨，便利店只剩最后一把透明长柄伞。我们挤在伞下慢吞吞走回住处，路过糖炒栗子摊买了一袋热栗子，暖手也暖心。",
    },
    {
      id: "story-4",
      date: "2025-05-20",
      title: "山顶露营与一周年星河",
      location: "安吉 · 云上营地",
      tag: "纪念",
      excerpt: "关掉手机信号，在海拔千米的晚风里数到了四颗流星。",
      detail:
        "一周年没有去喧闹的餐厅，而是开去山顶搭了双人露营椅。深夜云层散开后银河格外清澈，两盏暖光营地灯照着我们写给明年今日的信。",
    },
    {
      id: "story-5",
      date: "2026-01-01",
      title: "跨年烟花与新一年的清单",
      location: "家中阳台",
      tag: "日常",
      excerpt: "热红酒煮好了，阳台上能看到远处升起的金色烟花。",
      detail:
        "一起在厨房忙活了整个晚上，倒数零点时碰杯许愿，把今年想去的地方和想学的小事一条条写进了愿望清单里。",
    },
  ],
  photos: [
    {
      id: "photo-1",
      src: "./images/memory-cafe.jpg",
      caption: "初见那天的窗边拿铁与阳光",
      date: "2024.05.20",
      location: "安福路咖啡馆",
      tilt: -2.4,
    },
    {
      id: "photo-2",
      src: "./images/memory-sea.jpg",
      caption: "海风轻拂的蓝调黄昏",
      date: "2024.08.17",
      location: "青岛海岸线",
      tilt: 1.8,
    },
    {
      id: "photo-3",
      src: "./images/memory-rain.jpg",
      caption: "雨夜灯火与同一把伞",
      date: "2024.11.09",
      location: "杭州雨巷",
      tilt: -1.4,
    },
    {
      id: "photo-4",
      src: "./images/memory-stars.jpg",
      caption: "一周年山顶的澄澈星河",
      date: "2025.05.20",
      location: "云上山脊",
      tilt: 2.2,
    },
  ],
  bucketList: [
    { id: "b1", title: "一起看一次完整的海上日落", category: "旅行", done: true, completedDate: "2024-08-17" },
    { id: "b2", title: "在雨天逛一家藏在巷子里的旧书店", category: "烟火日常", done: true, completedDate: "2024-11-09" },
    { id: "b3", title: "一起拍完一整卷 35mm 彩色胶片", category: "烟火日常", done: true, completedDate: "2025-02-14" },
    { id: "b4", title: "去山顶露营看一次夏日银河", category: "旅行", done: true, completedDate: "2025-05-20" },
    { id: "b5", title: "亲手给对方做一顿从早市买菜的晚餐", category: "烟火日常", done: true, completedDate: "2025-09-14" },
    { id: "b6", title: "在零点倒数时一起看新年烟花", category: "约定", done: true, completedDate: "2026-01-01" },
    { id: "b7", title: "冬天去北方小镇看一场大雪", category: "旅行", done: false },
    { id: "b8", title: "沿着环海公路自驾一整周", category: "旅行", done: false },
    { id: "b9", title: "一起领养一只黏人的小猫", category: "约定", done: false },
    { id: "b10", title: "把合照整理成一本纸质影集", category: "烟火日常", done: false },
    { id: "b11", title: "在海边小屋听着雨声睡到自然醒", category: "旅行", done: false },
    { id: "b12", title: "每年纪念日互写一封明年拆封的信", category: "约定", done: false },
  ],
  whispers: [
    { text: "世界很大，幸好你在我伸手就能碰到的地方。", author: "林屿" },
    { text: "和你在一起后，连等红灯的三十秒都变得值得期待。", author: "苏禾" },
    { text: "我想把所有好看的晚霞，都第一时间拍给你看。", author: "林屿" },
    { text: "四季更迭，唯独想和你慢慢走这件事从没变过。", author: "苏禾" },
    { text: "最好的浪漫，是柴米油盐里依然彼此偏爱。", author: "林屿" },
    { text: "下一个一千天，也请继续多多指教。", author: "苏禾" },
  ],
  music: {
    title: "Starlight Rhodes (内置环境音)",
    artist: "Love Log Synth",
    url: "",
  },
};

export const CONFIG_STORAGE_KEY = "love-log-custom-config-v1";
export const BUCKET_STORAGE_KEY = "love-log-bucket-state-v1";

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
    // Ignore quota or privacy mode errors
  }
}

export function resetCoupleConfig(): void {
  try {
    localStorage.removeItem(CONFIG_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
