import { ICarFeature } from "./icar-feature";

export interface ICarFeatureReservation{
reservationId:number;
featureSerial :number;
featureNotes ?:string
carFeature?:ICarFeature

}