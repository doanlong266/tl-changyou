export type SlideId = "top" | "news";

export type SlideNavigate = (index: number) => void;

export type NavItem = {
  label: string;
  sub: string;
  children: string[];
  href?: string;
  slide?: number;
};

export type TopServiceIcon = "credit-card" | "download" | "user-plus";

export type TopServiceItem = {
  label: string;
  icon: TopServiceIcon;
  colorClass: string;
};

export type HeroAssets = {
  bg: string;
  logo: string;
  qr: string;
  download: string;
  register: string;
  topup: string;
  play: string;
  navActive: string;
  navDivider: string;
};

export type HeroData = {
  assets: HeroAssets;
};

export type NewsAssets = {
  bg: string;
  main: string;
  sideTop: string;
  sideBottom: string;
  slideDot: string;
  slideDotActive: string;
  slideFrame: string;
  complexTitle: string;
  tabSprite: string;
  railBg: string;
};

export type NewsItem = {
  tag: string;
  title: string;
  date: string;
  important?: boolean;
};

export type NewsPanelData = {
  tabs: string[];
  items: NewsItem[];
  showMore?: boolean;
  wideTitle?: boolean;
};

export type PromoCardData = {
  image: string;
  label: string;
  title: string;
  compact?: boolean;
};

export type QuickRailButton = {
  label: string;
  src: string;
  width: number;
  height: number;
  marginClass: string;
};

export type NewsData = {
  assets: NewsAssets;
  promos: PromoCardData[];
  panels: NewsPanelData[];
  quickRailIcons: string[];
  quickRailButtons: QuickRailButton[];
};

export type HomeData = {
  slideIds: SlideId[];
  navItems: NavItem[];
  topServiceItems: TopServiceItem[];
  hero: HeroData;
  news: NewsData;
};
