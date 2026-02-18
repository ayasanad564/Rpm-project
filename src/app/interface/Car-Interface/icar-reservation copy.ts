
export interface ICarReservation {
  reservationId: number;
  carId: number;
  custId: string;
  reservationDate?: Date;
  fromReservationDate?: Date;
  toReservationDate?: Date;
  totalReservationAmount?: number;
  totalReservationPeriod?: number;
  paymentType?: number;
  paymentDate?: Date;
  paymentYN?: boolean;
  paymentRef?: number;
  reservationStatusId?: number;
  custReservationNotes?: string;
  adminReservationNotes?: string;
  reservationURL?: number;
  adminReservationUser?: number;
  extraHours?: number;
  allowKm?: number;
  kmBeforeReservation?:number
  kmAfterReservation?:number
  kmDiff?:number
  depositeAmount?:number
  depositeNotes?:string
  finalAmount?:number
  trafficViolationsReservations?:ITrafficViolationsReservation[];
}
