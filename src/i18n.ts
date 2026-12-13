// The site in two languages: English (the default, at /…) and a Chinese copy (at /zh/…).
// On the Chinese copy ONLY THE DESCRIPTIONS are in Traditional Chinese (Taiwan): the paragraphs (Lonely Ocean, AI &
// BRAIN, EDUCATION, STORY = ART), each block's summary, the painting notes, the Top Suggestions cards' lines, the
// teaching jobs' and Misc answers, and the SNN demo's explanations. Everything else stays English on both: titles,
// headings, the menu, buttons, labels, captions, dates, quotes, and every post you click into (/blog/…, /trip/…).
// The Chinese text uses the rounded "PBJ Round" font (a trimmed jf open huninn, see global.css).
//
// Chinese summaries / teaching-job text live in src/content/zh/blog/<post id>.md and the Misc answers in
// src/content/zh/misc/<question id>.md.

export type Lang = 'en' | 'zh';
export const LANGS: Lang[] = ['en', 'zh'];

/** the <html lang> of each */
export const HTML_LANG: Record<Lang, string> = { en: 'en', zh: 'zh-Hant-TW' };

const base = () => import.meta.env.BASE_URL.replace(/\/$/, '');

/** Which language a page is in, from its URL (/zh/… is the Chinese copy). */
export function getLang(u: URL): Lang {
  let p = u.pathname;
  const b = base();
  if (b && p.startsWith(b)) p = p.slice(b.length);
  return /^\/zh(\/|$)/.test(p) ? 'zh' : 'en';
}

/** getStaticPaths: one copy of each page per language (the `lang` rest parameter: none for English, "zh") */
export const langParams = () => LANGS.map((lang) => ({ lang: lang === 'zh' ? 'zh' : undefined, code: lang }));

/** The same page in the other language ("/pbj/zh/category/misc/" <-> "/pbj/category/misc/"). */
export function otherLangPath(u: URL, to: Lang): string {
  const b = base();
  let p = u.pathname;
  if (b && p.startsWith(b)) p = p.slice(b.length);
  p = p.replace(/^\/zh(?=\/|$)/, '') || '/';
  return `${b}${to === 'zh' ? `/zh${p === '/' ? '/' : p}` : p}`;
}

// ---------------------------------------------------------------- dates (English on both copies)
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Oct 2026" */
export function formatDate(date: Date, _lang: Lang = 'en'): string {
  return `${MONTHS_EN[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/** just the month: "Jul" (the big month on a Travel block) */
export const monthText = (date: Date, _lang: Lang = 'en') => MONTHS_EN[date.getUTCMonth()];

/** a range in one year: "Jan – Jun 2026" */
export function sameYearRange(from: Date, to: Date, _lang: Lang = 'en'): string {
  return `${MONTHS_EN[from.getUTCMonth()]} – ${formatDate(to)}`;
}

// ---------------------------------------------------------------- words used in many places (English on both)
const UI_EN = {
  siteTitle: 'Jeffrey Wu — Portfolio & Blogs',
  siteDescription:
    'Portfolio and blogs of Jeffrey Wu, EE undergraduate at NCHU: IC design, spiking neural network accelerators, Verilog/FPGA, essays and travel.',
  titleSuffix: 'Jeffrey Wu',
  underConstruction: 'This blog is under construction. Please come back later.',
  dayUnderConstruction: 'This day is under construction. Please come back later.',
  mainPage: 'Main page',
  skipToMenu: 'Skip to the Menu',
  information: 'Information',
  categories: 'Categories',
  home: 'Jeffrey Wu — home',
  langSwitch: 'Language',
  newTab: '(opens in a new tab)',
  posts: (n: number) => `${n} ${n === 1 ? 'post' : 'posts'}`,
  questions: (n: number) => `${n} ${n === 1 ? 'question' : 'questions'}`,
};

export const UI = {
  en: UI_EN,
  // only the (hidden) page description is Chinese: it is a description
  zh: {
    ...UI_EN,
    siteDescription:
      'Jeffrey Wu 的作品集與部落格。中興大學電機系學生：IC 設計、脈衝神經網路加速器、Verilog／FPGA、文章與旅行。',
  },
} as const;

export const ui = (lang: Lang) => UI[lang];

/** lang="zh-Hant-TW" for a description on the Chinese copy that really is Chinese (gets the rounded font); else none */
export const zhMark = (lang: Lang, text?: string | null) =>
  lang === 'zh' && text && /[㐀-鿿]/.test(text) ? 'zh-Hant-TW' : undefined;
