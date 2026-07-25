export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SeriesSlide {
  id: string;
  subtitle: string;
  title: string;
  description: string;
  seriesNumber: string;
  itemsCount: number;
  category: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
}
