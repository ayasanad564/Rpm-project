import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { GServices } from "../global/GServices.service";
import { Observable, Subject, catchError, map, tap } from "rxjs";
import { IErrorResponse } from "src/app/interface/global/IHttpErrorResponse";
import { ICarFilter } from "src/app/interface/Car-Interface/icarFilter";
import { Currency } from "src/app/interface/global/ICurrency.enum";
import Swal from "sweetalert2";


@Injectable({
  providedIn: 'root'
})
export class CarService {
  public totalPageSub=new Subject<number>();
  public _carFilter:ICarFilter;
  constructor (
      private _http: HttpClient,
      private _GServices:GServices
  ) {}


  paramId = 'Car/';
  paramId1 = 'CarColor/';
  paramId2= 'Rpm/';
  paramId3='CarBrand/';
  paramsId4='CarType/';
  paramsId5='CarGearbox/'
  getall(pageSize?:number,currency?:Currency) {
    if(!currency){
      currency=Currency.AED;
    }
    if(!pageSize || pageSize==0) pageSize=12;
    this._GServices.PageProperties.pageSize=pageSize;
      return this._GServices.Getall(`${this.paramId}Getall/${currency}`,this._GServices.PageProperties).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }),);
  }
  getallCarType() {
      return this._GServices.Getall(`${this.paramsId4}Getall`).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }

GetAllCarGearbox(){
  
  return this._GServices.Getall(`${this.paramsId5}Getall`).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}
  getAllColors() {
      return this._GServices.Getall(`${this.paramId1}Getall`).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }

GetAllBrands(){
  return this._GServices.Getall(`${this.paramId3}Getall`).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}

  GetAllOffers() {
    this._GServices.PageProperties.pageSize=12;
      return this._GServices.Getall(`${this.paramId2}Offer`,this._GServices.PageProperties).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }
GetByCarId(carId){
  return this._GServices.Getall(`${this.paramId}GetByCarId/${carId}`).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}

GetByCarIdWithCurrency(carId){
  return this._GServices.Getall(`${this.paramId}GetByCarIdWithCurrency/${carId}/${GServices.CurrentCurrency}`).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }),tap((res)=>{
if(!res.result.currencyRateStatus){
this._GServices.GetTranslateCurrencyError();
}
  }));
}
SearchCar(){
  return this._GServices.Post(`${this.paramId2}SerachCars/${GServices.CurrentCurrency}`,this._carFilter,"NoSpinner").
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }),tap((res)=>{
    try{
      if(!res.result[0].currencyRateStatus &&res.result.length>0){
        this._GServices.GetTranslateCurrencyError();
        }
    }catch(ex){}
  
      }));
}
checkIfAnImageExsit(url:string){
return  this._http.get(url,{responseType:'arraybuffer',});
}
}
