import { IOfferD } from "./ioffer-d";

export interface IOfferH {
  serial: number;
  offerName?: string;
  offerLatName?: string;
  offerDate?: Date;
  offerFromDate?: Date;
  offerToDate?: Date;
  remainingHours?: number;
  notActive?: boolean;
  offerDs:IOfferD[]
}
