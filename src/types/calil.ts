export interface CalilLibrary {
  systemid: string;
  systemname: string;
  libkey: string;
  libid: string;
  short: string;
  formal: string;
  url_pc: string;
  address: string;
  pref: string;
  city: string;
  post: string;
  tel: string;
  geocode: string;
  category: "SMALL" | "MEDIUM" | "LARGE" | "UNIV" | "SPECIAL" | "BM";
  image: string;
  isil?: string;
  faid?: string | null;
  distance?: number;
}
