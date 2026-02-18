export interface ICarReservationView{
  reservationId?:number
  carId?:number;
custId ?:string;
 offerSerial:number;
 reservationDate :Date;
 fromReservationDate :Date;
toReservationDate :Date;
totalReservationAmount?: number;
  totalReservationPeriod?: number;
}