export interface EnergyMetrics {
  monthlyBill: number;
  panelsNeeded: number;
  areaRequired: number; // in m²
  annualSavings: number;
  paybackYears: number;
  treesSaved: number;
  co2Reduced: number; // in kg/year
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
  beforeBill: number;
  afterBill: number;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: string;
  badge?: string;
  colorClass: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
