import { Injectable } from "@angular/core";

import { map, tap } from "rxjs/operators";
import { Observable } from "rxjs";
import { GServices } from "../global/GServices.service";
import { ICarReservation } from "src/app/interface/Car-Interface/icar-reservation";
import { IErrorResponse } from "src/app/interface/global/IHttpErrorResponse";
import { ICarReservationView } from "src/app/interface/Car-Interface/CarReservationView";


@Injectable({
  providedIn: 'root'
})
export class CarReservationService {

  constructor (
      private _GServices:GServices
  ) {}

  public iCarReservation: ICarReservation;
  public iCarReservationView:ICarReservationView;
  paramId = 'CarReservation/';
  paramId1 = 'Customer/';
  paramId2 = 'Rpm/';
  paramId3 = 'CarFeature/';


  getall() {
    return this._GServices.Getall(`${this.paramId}Getall`,this._GServices.PageProperties).
    pipe(map((_IErrorResponse:IErrorResponse)=>{
      return _IErrorResponse;
    }));
}
sendWhatapp(){
  return this._GServices.Getall(`${this.paramId2}SendWhatappOpenConv`).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}

  update() {
      return this._GServices.Put(`${this.paramId}Update`,this.iCarReservation).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }

  save() {

      return this._GServices.Post(`${this.paramId2}CustReservation/${GServices.CurrentCurrency}`,this.iCarReservation).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }

  delete() {
      return this._GServices.Delete(`${this.paramId}Delete/`+this).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }

  find(id:number): Observable<any> {
      return this._GServices.Find(`${this.paramId}Find/` + id).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
          return _IErrorResponse;
      }));
  }


  getAllFeature() {
      return this._GServices.Getall(`${this.paramId3}Getall`).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }

  GetallWithCurrency() {
    return this._GServices.Getall(`${this.paramId3}GetallWithCurrency/${GServices.CurrentCurrency}`).
    pipe(map((_IErrorResponse:IErrorResponse)=>{
      return _IErrorResponse;
    }),tap((res)=>{
      debugger;
      if(!res.result[0].currencyRateStatus){
      this._GServices.GetTranslateCurrencyError();
      }
        }));
}


  getMyReservation(pageSize?:number){
  if(!pageSize || pageSize==0) pageSize=12;
  this._GServices.PageProperties.pageSize=pageSize;
  return this._GServices.Getall(`${this.paramId1}CustomerViewReservation/${GServices.CurrentCurrency}`,this._GServices.PageProperties).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}

}