export interface Store {
  id: string;
  created: string;
  updated: string;
  deleted?: any;
  name: string;
  status: string;
  icon: string;
  logo: string;
  giftcards: Giftcard[];
}
interface Giftcard {
  id: string;
  created: string;
  updated: string;
  deleted?: any;
  store: string;
  status: string;
  name: string;
  icon: string;
  rate: number;
  type?: any;
  min: number;
  max: number;
  cardMin: number;
  cardMax: number;
  country: string;
}

export interface Country {
  id: string;
  created: string;
  updated: string;
  name: string;
  officialName: string;
  cca2: string;
  cca3: string;
  currencyShortCode: string;
  currency: string;
  currencySymbol: string;
  flag: string;
}

export interface Review {
  id: string;
  created: string;
  updated: string;
  deleted?: any;
  name: string;
  email: string;
  source: string;
  text: string;
  stars: string;
  active: boolean;
}

export interface FaqCateogry {
  id: number,
  name: string;
  description: string;
  count: number;
  slug: string;
}