import { Injectable } from "@angular/core";
import { BehaviorSubject, Subject, map } from "rxjs";
import { ICustomer, VCustomer } from "src/app/interface/customer/iCustomer";
import { IErrorResponse } from "src/app/interface/global/IHttpErrorResponse";
import { GServices } from "../global/GServices.service";
import { ICustomerLogin } from "src/app/interface/customer/iCustomerLogin";
import { Router } from "@angular/router";
import { ITokenObj } from "src/app/interface/customer/tokenObj";
import { FormFile } from "src/app/interface/Car-Interface/iformFile";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { ICustomerAddress } from "src/app/interface/customer/icustomer-address";
import { IVCustomerTemp } from "src/app/interface/Car-Interface/iVCustomerTemp";


@Injectable({
  providedIn: 'root'
})
export class CustomerService{
  public LoginSocailSucessSubject=new BehaviorSubject<boolean>(false);
  public VCustomerTemp:IVCustomerTemp;
  public iCustomer:ICustomer;
public vCustomer:VCustomer;
public iCustomerLogin:ICustomerLogin
public iCustomerAddress:ICustomerAddress
user=new BehaviorSubject<ITokenObj>(null);
  constructor(
    private _GServices:GServices,
    private _Router: Router,
    private _http:HttpClient

    ) {}
    paramId = 'Customer/';
    paramId1 = 'Auth/';
    paramId2 = 'Rpm/';


    getall() {
      return this._GServices.Getall(`${this.paramId}Getall`,this._GServices.PageProperties).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }


  update() {
      return this._GServices.Post(`${this.paramId}Update`,this.vCustomer).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }

  save() {

      return this._GServices.Post(`${this.paramId}Save`,this.vCustomer).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }

  delete() {
      return this._GServices.Delete(`${this.paramId}Delete/`+this.vCustomer).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }
Login(){
  return this._GServices.Post(`${this.paramId1}loginCust/`,this.iCustomerLogin).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}
logOut() {
  // return this._GServices.Getall('User/UserLogOut').pipe(map((_IErrorResponse: IErrorResponse) => {

  //   return _IErrorResponse;
  // }));
  this.user.next(null);
  localStorage.clear();
  this._Router.navigate(['/security/login-register'])
}

autoLogin(){
  const userDat:ITokenObj = JSON.parse(localStorage.getItem('userData'));
  if(!userDat){
    return;
  }
  if(userDat.keycust){
    this.user.next(userDat)
  }

}

resetPassWithWhats(mobileNumber){
  return this._GServices.Getall(`${this.paramId2}ResetPassWithWhats/${mobileNumber}`).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
}
sendResetCode(phone:string){
  return this._GServices.Getall(`${this.paramId2}SEndResetCode/${phone}`).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));

}

updateCustImage(image:string){

  return this._GServices.Put(`${this.paramId}UpdateCustImage`,JSON.stringify(image)).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));

  // return this._http.put(`https://localhost:7288/api/${this.paramId}UpdateCustImage`,image)
}
ADDnewAddress(){
  return this._GServices.Post(`${this.paramId}ADDnewAddress`,this.iCustomerAddress).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}
RemoveCustAddress(serial:number){
  return this._GServices.Delete(`${this.paramId}RemoveCustAddress/${serial}`,this.iCustomerAddress).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}

GetAllAdress(){
  return this._GServices.Delete(`${this.paramId}GetAllAddress`).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}

getAllFav(){

  return this._GServices.Getall(`${this.paramId}GetallFavoriteCars`,this.iCustomerAddress).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}
CheckPayReservation(ResvationId:number){
  
  return this._GServices.Getall(`${this.paramId}CheckPayReservation/${ResvationId}/${GServices.CurrentCurrency}`).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  }));
}

SavCustomerSocial(){
  return this._GServices.Post(`${this.paramId}SavCustomerSocial`,this.VCustomerTemp).
  pipe(map((_IErrorResponse:IErrorResponse)=>{
    return _IErrorResponse;
  })); 
}
}