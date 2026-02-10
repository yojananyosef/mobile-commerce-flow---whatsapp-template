
export * from './core/domain/entities';

export interface StoreConfig {
  name: string;
  tagline: string;
  description: string;
  logo: string;
  primaryColor: string;
  whatsappNumber: string;
  currency: string;
  currencySymbol: string;
  flowApiKey?: string;
  flowSecretKey?: string;
}

export enum AppStep {
  CATALOG,
  CHECKOUT,
  PAYMENT_PENDING,
  SUCCESS
}
