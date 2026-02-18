import { IFavoriteCar } from "../customer/ifavorite-car";
import { ICarBrand } from "./icar-brand";
import { ICarColor } from "./icar-color";
import { ICarGearBox } from "./icar-gear-box";
import { ICarImage } from "./icar-image";
import { ICarType } from "./icar-type";
import { IColorPerCar } from "./icolor-per-car";

export interface ICar {
  carId: number;
  carName?: string;
  carLatName?: string;
  modelYear?: number;
  carGearboxId?: number;
  carTypeId?: number;
  carBrandId?: number;
  carEngine?: string;
  lateNumber?: string;
  engineNo?: number;
  notes?: string;
  pricePerDay?: number;
  notActive?: boolean;
  availableForRent?: boolean;
  carImage?:ICarImage[];
  carType:ICarType;
  offerPrice:number;
  securityDeposit:number;
  carBrand:ICarBrand;
  carColor:ICarColor[];
  carGearbox:ICarGearBox;
  colorPerCar:IColorPerCar[];
  favoriteCars?:IFavoriteCar[];
  isImageCompleted?:boolean;
  currencyRateStatus?:boolean;

}
