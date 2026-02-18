import { ICar } from "./icar";

export interface IOfferD {
  serial: number;
  serialH: number;
  carId?: number;
  carBrand?: number;
  pricePerDay?: number;
  offerNotes?: string;
  offerLatNotes?: string;
  car?:ICar[];
}
