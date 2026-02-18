import { Injectable } from "@angular/core";
import { GServices } from "../global/GServices.service";
import { IErrorResponse } from "src/app/interface/global/IHttpErrorResponse";
import { map, tap } from "rxjs";
import { IInvoiceCompetitionTransactionsDetails } from "src/app/interface/Competition/iinvoiceCompetitionTransactionsDetails";
import { IInvoiceCompetitionMaster } from "src/app/interface/Competition/IinvoiceCompetitionMaster";

@Injectable({
    providedIn: 'root'
  })
  export class CompetitionService {

    paramId="Competitions/";
    paramId1="Customer/";
    
    constructor (
        private _GServices:GServices
    ) {}

    public _InvoiceCompetitionMaster!: IInvoiceCompetitionMaster;
    getall() {
        return this._GServices.Getall(`${this.paramId}Getall`,this._GServices.PageProperties).
        pipe(map((_IErrorResponse:IErrorResponse)=>{
          return _IErrorResponse;
        }));
    }
  
    GetallWithCurrency() {
      return this._GServices.Getall(`${this.paramId}GetallWithCurrency/${GServices.CurrentCurrency}`,this._GServices.PageProperties).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }),tap((res)=>{
  
      if(res.result.length>0){
        if(!res.result[0].currencyRateStatus){
          this._GServices.GetTranslateCurrencyError();
          }
      }
      
          }));
  }

    CustomerCompetitionSaveInvoice(_InvoiceCompetitionMaster:IInvoiceCompetitionMaster) {
      return this._GServices.Post(`${this.paramId1}CustomerCompetitionInvoice`,_InvoiceCompetitionMaster).
      pipe(map((_IErrorResponse:IErrorResponse)=>{
        return _IErrorResponse;
      }));
  }

  CompetitionSocialMedia(_InvoiceCompetitionMaster:IInvoiceCompetitionMaster) {
    return this._GServices.Post(`${this.paramId1}CompetitionSocialMedia`,_InvoiceCompetitionMaster).
    pipe(map((_IErrorResponse:IErrorResponse)=>{
      return _IErrorResponse;
    }));
}
    calacAllTotalPrice(order:IInvoiceCompetitionTransactionsDetails[]):number{
      var price=0;
    if(order.length>0 && order){
    order.forEach(a=>
      {
        price=price + a.totalPrice}
      
      );
    return price;
    }
    return 0;
    }
}