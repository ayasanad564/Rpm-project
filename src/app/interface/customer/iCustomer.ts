import {  Genders } from './gender.enum';

export interface ICustomer {
 customerId :any;
  customerName?: string;
  loginName?: string;
  mobile?: string;
  email?: string;
  birthDay: Date;
  mobile1?: string;
  address?: string;
  countryCode?: number;
  notActive?: boolean;
  gender?: Genders;
}
export interface VCustomer {
  customerId?:string;
  customerName?: string;
  loginName?: string;
  mobile?: string;
  email?: string;
  birthDay: Date;
  mobile1?: string;
  address?: string;
  countryCode?: number;
  notActive?: boolean;
  gender?: string;
  keycust?: string;
  password?: string;
 imageUrl ?:string
}
