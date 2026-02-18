import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { GServices } from "../global/GServices.service";
import { map } from "rxjs";
import { IErrorResponse } from "src/app/interface/global/IHttpErrorResponse";
import { IContactUs } from "src/app/interface/web-site-config/icontact-us";


@Injectable({
  providedIn: 'root'
})
export class WebSiteService {
  public iContactUs: IContactUs;
  constructor (
      private _http: HttpClient,
      private _GServices:GServices
  ) {}
  paramId = 'Article/';
  paramId1 = 'ContactUs/';
  paramId2 = 'LastSiteNews/';
  paramId3 ='Company/';
  paramId4 = 'CarSetup/';


  getAllArticle() {
    return this._GServices.Getall(`${this.paramId}Article`,this._GServices.PageProperties).
    pipe(map((_IErrorResponse:IErrorResponse)=>{
      return _IErrorResponse;
    }));
}


getAllContactUs() {
  return this._GServices.Getall(`${this.paramId1}Getall`,this._GServices.PageProperties).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}

getAllLastSiteNews() {
  return this._GServices.Getall(`${this.paramId2}Getall`,this._GServices.PageProperties).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}
GetAllCompany() {
  return this._GServices.Getall(`${this.paramId3}Getall`,this._GServices.PageProperties).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}

GetGenralSetup() {
    return this._GServices.Getall(`${this.paramId4}Getall`).
    pipe(map((_IErrorResponse:IErrorResponse)=>{
      return _IErrorResponse;
    }));
}

saveContactUs(){
  return this._GServices.Post(`${this.paramId1}Save`,this.iContactUs).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}


}