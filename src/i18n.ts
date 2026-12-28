import { getCollection } from 'astro:content';

export const langs = ['en', 'mk'] as const;
export type Lang = (typeof langs)[number];
export const sections = ['research', 'academic', 'professional'] as const;
export type Section = (typeof sections)[number];
export type Text = string | { en: string; mk: string };

export const say = (t: Text, lang: Lang) => (typeof t === 'string' ? t : t[lang]);
export const path = (lang: Lang, section?: Section) =>
  `${lang === 'mk' ? '/mk' : ''}/${section ? `${section}/` : ''}`;
/** English lives at the root, Macedonian under /mk. */
export const langParam = (lang: Lang) => (lang === 'mk' ? 'mk' : undefined);

export async function entries(section: Section) {
  const all = await getCollection(section);
  // Astro only logs a broken YAML file, so stop the build here instead.
  if (!all.length) throw new Error(`src/data/${section}.yaml has no valid entries`);
  return all.map((e) => e.data).sort((a, b) => a.order - b.order);
}

/** The order of the groups on each page. */
export const groups: Record<Section, Record<string, { en: string; mk: string }>> = {
  research: {
    published: { en: 'Published papers', mk: 'Објавени трудови' },
    forthcoming: { en: 'Accepted, proceedings to come', mk: 'Прифатени, зборникот допрва излегува' },
    ongoing: { en: 'Working on now', mk: 'Во тек' },
  },
  academic: {
    awards: { en: 'Awards', mk: 'Признанија' },
    education: { en: 'Education', mk: 'Образование' },
    teaching: { en: 'Teaching', mk: 'Настава' },
    projects: { en: 'Projects', mk: 'Проекти' },
  },
  professional: {
    experience: { en: 'Experience', mk: 'Искуство' },
    projects: { en: 'Projects', mk: 'Проекти' },
    community: { en: 'Community', mk: 'Заедница' },
    skills: { en: 'Tools I use', mk: 'Алатки што ги користам' },
  },
};

/** The label beside each highlight on the home page, by group. */
export const tags: Record<string, { en: string; mk: string }> = {
  published: { en: 'Published', mk: 'Објавен' },
  forthcoming: { en: 'Accepted', mk: 'Прифатен' },
  ongoing: { en: 'In progress', mk: 'Во тек' },
  awards: { en: 'Award', mk: 'Признание' },
  education: { en: 'Education', mk: 'Образование' },
  teaching: { en: 'Teaching', mk: 'Настава' },
  projects: { en: 'Project', mk: 'Проект' },
  experience: { en: 'Work', mk: 'Работа' },
  community: { en: 'Community', mk: 'Заедница' },
  skills: { en: 'Tools', mk: 'Алатки' },
};

export const ui = {
  en: {
    name: 'Borjan Dimeski',
    self: 'English',
    description:
      'Borjan Dimeski is a computer science student and AI engineer in Skopje. Research on language models, teaching, and AI systems for the public sector.',
    skip: 'Skip to content',
    menu: 'Main',
    cv: 'CV',
    portrait: 'Portrait of Borjan Dimeski',
    who: 'I research language models, and I build AI systems that people use. Computer science student and AI engineer in Skopje.',
    contact: 'Contact',
    previous: 'Previous',
    next: 'Next',
    pause: 'Pause',
    play: 'Play',
    removeSlop: 'Remove AI slop',
    restoreSlop: 'Bring back the AI slop',
    factsLabel: 'In short',
    facts: [
      ['1st', 'of 998 students in my generation'],
      ['10.00', 'grade average, out of 10'],
      ['7', 'papers published or accepted in 2026'],
      ['~300', 'students tutored at Kodrum'],
    ],
    notFound: 'There’s nothing at this address',
    home: 'Go to the home page',
    section: {
      research: {
        name: 'Research',
        all: 'All research',
        lead: 'I’m a computer science student and AI engineer. I’m interested in mathematics, large language models and their applications.',
      },
      academic: {
        name: 'Academic',
        all: 'All academic work',
        lead: 'I’m finishing a computer science degree at FINKI in Skopje, where I am also a laboratory teaching assistant.',
      },
      professional: {
        name: 'Professional',
        all: 'All professional work',
        lead: 'I work at the Vezilka AI Factory, and I co-founded a tutoring centre called Kodrum.',
      },
    },
  },
  mk: {
    name: 'Борјан Димески',
    self: 'Македонски',
    description:
      'Борјан Димески е студент по компјутерски науки и инженер за вештачка интелигенција во Скопје. Истражување на јазични модели, настава и системи за јавниот сектор.',
    skip: 'Кон содржината',
    menu: 'Главно мени',
    cv: 'CV',
    portrait: 'Портрет на Борјан Димески',
    who: 'Истражувам јазични модели и градам системи со вештачка интелигенција што луѓето ги користат. Студент по компјутерски науки и инженер за вештачка интелигенција во Скопје.',
    contact: 'Контакт',
    previous: 'Претходно',
    next: 'Следно',
    pause: 'Паузирај',
    play: 'Пушти',
    removeSlop: 'Тргни го AI-ѓубрето',
    restoreSlop: 'Врати го AI-ѓубрето',
    factsLabel: 'Накратко',
    facts: [
      ['1.', 'место меѓу 998 студенти во генерацијата'],
      ['10,00', 'просек на студиите'],
      ['7', 'објавени или прифатени трудови во 2026'],
      ['~300', 'студенти на часовите во „Кодрум“'],
    ],
    notFound: 'На оваа адреса нема ништо',
    home: 'Кон почетната страница',
    section: {
      research: {
        name: 'Истражување',
        all: 'Сите истражувања',
        lead: 'Студент сум по компјутерски науки и инженер за вештачка интелигенција. Ме интересираат математиката, големите јазични модели и нивната примена.',
      },
      academic: {
        name: 'Академско',
        all: 'Сè од академскиот дел',
        lead: 'Ги завршувам студиите по компјутерски науки на ФИНКИ во Скопје, каде што сум и демонстратор на лабораториски вежби.',
      },
      professional: {
        name: 'Кариера',
        all: 'Сè од кариерата',
        lead: 'Работам во Vezilka AI Factory и сум коосновач на едукативниот центар „Кодрум“.',
      },
    },
  },
} as const;
