import { NavItem, SeriesSlide, PortfolioItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'work', label: 'INTRODUCTION', href: '#work' },
  { id: 'about', label: 'ABOUT ME', href: '#about' },
  { id: 'passion', label: 'EXPERIENCE', href: '#passion' },
  { id: 'blog', label: 'PROJECTS', href: '#blog' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export const SERIES_SLIDES: SeriesSlide[] = [
  {
    id: 'mountains',
    subtitle: 'This is my',
    title: 'Portfolio',
    description: 'An architectural exploration into elevated tranquility, sharp ridge silhouettes, and alpine minimalism.',
    seriesNumber: '01 / 03',
    itemsCount: 12,
    category: 'LANDSCAPE ARCHITECTURE',
  },
  {
    id: 'oceans',
    subtitle: 'The depth of the',
    title: 'Oceans',
    description: 'Immersion in monochromatic water forms, abyssal quietude, and fluid coastal geometry.',
    seriesNumber: '02 / 03',
    itemsCount: 16,
    category: 'OCEANOGRAPHIC FORM',
  },
  {
    id: 'deserts',
    subtitle: 'The silence of the',
    title: 'Deserts',
    description: 'Stark horizons, wind-sculpted sand contours, and eternal monochromatic landscapes.',
    seriesNumber: '03 / 03',
    itemsCount: 9,
    category: 'MONOLITHIC LANDSCAPES',
  },
];

export const SOCIAL_LINKS = [
  { name: 'Facebook', url: 'https://facebook.com' },
  { name: 'Twitter', url: 'https://twitter.com' },
  { name: 'Instagram', url: 'https://instagram.com' },
  { name: 'Youtube', url: 'https://youtube.com' },
];

export const PORTFOLIO_WORKS: PortfolioItem[] = [
  {
    id: '1',
    title: 'Junior Architectural Assistant',
    category: 'Studio Practice',
    year: '2024 - 2025',
    description: 'Collaborated on schematic design and BIM modeling in Revit for residential & commercial projects, drafting construction documentation and detail sets.',
  },
  {
    id: '2',
    title: '3D Visualizer & Computational Design',
    category: 'Digital Design',
    year: '2023 - 2024',
    description: 'Produced high-resolution V-Ray and Rhino 3D renderings, parametric facade options using Grasshopper, and client presentation boards for urban masterplans.',
  },
  {
    id: '3',
    title: 'Sustainability & Site Research Intern',
    category: 'Environmental Architecture',
    year: '2022 - 2023',
    description: 'Conducted site sun-path and CFD airflow analyses, prepared environmental impact studies, and assisted in material selection for LEED-certified timber structures.',
  },
];
