export type LocaleCode = 'am' | 'ru' | 'en';

export type LocalizedString = Record<LocaleCode, string>;

export interface PhoneEntry {
  id: string;
  label: LocalizedString;
  display: string;
  raw: string;
  isPrimary: boolean;
}

export interface SocialEntry {
  id: 'instagram' | 'telegram' | 'whatsapp' | 'facebook' | 'viber' | 'youtube';
  name: string;
  handle: string;
  url: string;
}

export interface RatingEntry {
  value: number;
  count: number;
  url: string;
}

export interface WorkingHourEntry {
  id: string;
  days: LocalizedString;
  hours: string | LocalizedString;
}

export interface CompanyData {
  brandName: string;
  shortName: string;
  siteUrl: string;
  foundedYear: number;
  city: LocalizedString;
  address: LocalizedString;
  phones: PhoneEntry[];
  socials: SocialEntry[];
  rating: RatingEntry;
  workingHours: WorkingHourEntry[];
  coordinates: {
    lat: number;
    lng: number;
    mapUrl: string;
    routeUrl: string;
  };
}

export declare const companyData: CompanyData;
