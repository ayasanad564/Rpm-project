import { ICar } from "./icar";
import { ICarImage } from "./icar-image";
export interface IOfferTODO {
  serial: number;
  offerName?: string;
  offerLatName?: string;
  offerDate?: Date;
  offerFromDate?: Date;
  offerToDate?: Date;
  remainingHours?: number;
  serialH: number;
  carId?: number;
  carBrand?: number;
  pricePerDay?: number;
  offerNotes?: string;
  offerLatNotes?: number;
  _car?: ICar;
  _CarImage?: ICarImage[];
}
