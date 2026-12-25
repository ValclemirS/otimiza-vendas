export interface Planilha {
  id: string;
  tag: string;
  name: string;
  desc: string;
  images: string[];
}

export interface Bonus {
  name: string;
  file: string;
  sub: string;
  desc: string;
  image: string;
}

export interface StackItem {
  label: string;
  bonus?: boolean;
}

export interface Depoimento {
  text: string;
  author: string;
  role: string;
}

export interface Faq {
  q: string;
  a: string;
}
