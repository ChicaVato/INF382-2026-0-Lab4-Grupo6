
export enum AppView {
  LOGIN = 'LOGIN',
  HOME = 'HOME',
  PRODUCTS = 'PRODUCTS',
  TRANSFERS = 'TRANSFERS',
  PAYMENTS = 'PAYMENTS',
  SECURITY = 'SECURITY',
  SUPPORT = 'SUPPORT',
  PROFILE = 'PROFILE',
  NOTIFICATIONS = 'NOTIFICATIONS',
  TRANSFER_BETWEEN = 'TRANSFER_BETWEEN',
  TRANSFER_THIRD = 'TRANSFER_THIRD',
  TRANSFER_EXTERIOR = 'TRANSFER_EXTERIOR',
  PAY_SERVICES = 'PAY_SERVICES',
  PAY_CARDS = 'PAY_CARDS',
  PAY_CREDITS = 'PAY_CREDITS',
  SUCCESS = 'SUCCESS',
  PRODUCT_DETAIL = 'PRODUCT_DETAIL',
  REQUEST_PRODUCT = 'REQUEST_PRODUCT',
  SCAN_QR = 'SCAN_QR',
  ALL_PRODUCTS = 'ALL_PRODUCTS'
}

export interface Account {
  id: string;
  type: string;
  name: string;
  number: string;
  balance: number;
  currency: 'USD' | 'PEN';
  status?: string;
}

export interface Transaction {
  id: string;
  title: string;
  date: string;
  amount: number;
  icon: string;
}
