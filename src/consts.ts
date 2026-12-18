export const SITE_TITLE = 'aruma256';
export const SITE_DESCRIPTION = 'Webエンジニア aruma256 のサイト。つくったものや実績、技術ブログ';

export const AUTHOR = {
  name: 'aruma256',
  avatar: '/assets/images/aruma_white_square.png',
  bio: 'Webエンジニア。VR、競プロ、謎解きなど。',
  links: [
    { label: 'X', icon: 'x', url: 'https://x.com/aruma256' },
    { label: 'GitHub', icon: 'github', url: 'https://github.com/aruma256' },
  ],
} as const;

/** match: このパスで始まるページを開いているとき、その項目を現在地として示す */
export const NAV = [
  // プロフィールはトップページの中にある
  { title: 'プロフィール', url: '/#profile', match: [] },
  { title: 'ブログ', url: '/posts', match: ['/posts', '/tags'] },
] as const;

export const GA_MEASUREMENT_ID = 'G-Q0KBBGX3BJ';

/** 切り替えボタンで選んだ配色 ('light' | 'dark') を localStorage に保存するキー */
export const THEME_STORAGE_KEY = 'theme';
