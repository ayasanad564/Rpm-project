import { Injectable } from "@angular/core";
import { GServices } from "../global/GServices.service";
import { IErrorResponse } from "src/app/interface/global/IHttpErrorResponse";
import { map } from "rxjs";

@Injectable({providedIn:'root'})
export class FavoriteService{
  constructor(
    private _GServices:GServices,


    ) {}

    paramId = 'Customer/';

    getall() {
      return this._GServices.Getall(`${this.paramId}GetallFavoriteCars`,this._GServices.PageProperties).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }
  removeFavorite(carId:number){
    return this._GServices.Delete(`${this.paramId}RmoveFavoriteCars/${carId}`).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }
  SaveFavoriteCars(carId:number){
    return this._GServices.Getall(`${this.paramId}SaveFavoriteCars/${carId}`).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }


}