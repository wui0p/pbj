import type { Lang } from './i18n';

export const SITE_TITLE = 'Jeffrey Wu — Portfolio & Blogs';
export const SITE_DESCRIPTION =
  'Portfolio and blogs of Jeffrey Wu, EE undergraduate at NCHU: IC design, spiking neural network accelerators, Verilog/FPGA, essays and travel.';

export const LINKS = {
  github: 'https://github.com/wui0p',
  linkedin: 'https://www.linkedin.com/in/jeffrey-wu-42278b301',
};

export const CATEGORY_SLUGS = ['research', 'teaching', 'thoughts', 'misc', 'travel'] as const;
export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

type Named = { label: string; blurb: string };

export const CATEGORIES: Record<CategorySlug, Named & { zh: Named }> = {
  research: { label: 'Research', blurb: 'Work, projects, and results', zh: { label: '研究', blurb: '研究、專案與成果' } },
  teaching: {
    label: 'Teaching',
    blurb: 'My work and jobs for teaching',
    zh: { label: '教學', blurb: '我的教學工作與經歷' },
  },
  thoughts: { label: 'Thoughts', blurb: 'Things I want to share', zh: { label: '心得', blurb: '我想分享的事' } },
  misc: { label: 'Misc', blurb: 'Random things about me', zh: { label: '雜記', blurb: '關於我的大小事' } },
  travel: { label: 'Travel', blurb: 'Fly away from my problems', zh: { label: '旅遊', blurb: '飛離我的煩惱' } },
};

/** a category's name and blurb in that language */
export const categoryText = (slug: CategorySlug, lang: Lang = 'en'): Named =>
  CATEGORIES[slug]; // the menu and category names stay English on the Chinese copy too

/**
 * The category's name in the top bar and as The Menu's names (2026-12-14, Jeffrey's picks): Chinese on the Chinese
 * copy (研究 教學 心得 雜記 旅遊). Everywhere else (The Menu's short lines, the category pages, labels, back links)
 * the names stay English.
 */
export const navLabel = (slug: CategorySlug, lang: Lang = 'en'): string =>
  lang === 'zh' ? CATEGORIES[slug].zh.label : CATEGORIES[slug].label;

/**
 * My teaching in numbers, in this order. Shown on the home page (EDUCATION, the 3D bars) and beside
 * the Teaching page's painting — edit them here and both follow.
 */
export const TEACHING_STATS: { num: string; label: string; zh: string }[] = [
  // zh: Jeffrey's wording, 2026-12-17 (shown on /zh/ in EDUCATION and beside the Teaching page's painting)
  { num: '370+', label: 'hours of teaching', zh: '小時教學時數' },
  { num: '90+', label: 'students taught', zh: '位教過的學生' },
  { num: '1020+', label: 'solutions written', zh: '份撰寫的詳解' },
  { num: '21', label: 'original problems written', zh: '道自己出的原創題目' },
];

/** The headed groups on each category page, in page order (a post picks one with `section:`). */
export const SECTIONS: Record<CategorySlug, { id: string; label: string; zh: string }[]> = {
  research: [
    { id: 'academic', label: 'Academic Studies', zh: '學術研究' },
    { id: 'curiosity', label: 'Side Curiosity', zh: '課外探索' },
    { id: 'old-essay', label: 'Old Essay', zh: '早期報告' },
  ],
  teaching: [
    { id: 'jobs', label: 'Teaching Job', zh: '教學工作' },
    { id: 'others', label: 'Others', zh: '其他' },
  ],
  thoughts: [
    { id: 'memo', label: 'My Take', zh: '我的觀點' },
    { id: 'recommendations', label: 'Recommendations', zh: '推薦' },
  ],
  misc: [], // questions, not posts (src/content/misc)
  travel: [],
};

/** a section heading in that language */
export const sectionLabel = (s: { label: string; zh: string }, _lang: Lang = 'en') => s.label; // headings stay English
