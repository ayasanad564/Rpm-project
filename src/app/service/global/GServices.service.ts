import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { ChangeDetectorRef, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject, observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';
import { Router } from '@angular/router';
import { IPageProperties } from 'src/app/interface/global/IPageProperties';
import { IErrorResponse } from 'src/app/interface/global/IHttpErrorResponse';
import { Currency } from 'src/app/interface/global/ICurrency.enum';
import Swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class GServices {
  public PageProperties:IPageProperties;

  public static readonly CurrentCurrency=Currency[localStorage.getItem("currency")] ?Currency[localStorage.getItem("currency")] :Currency.AED ;
  public  GetTranslateCurrencyError(){
    debugger
    Swal.fire({
      icon:'info',
      title:this.translate.instant("ERRORS.CurrencyError")
    })
    localStorage.setItem("currency",'0');
  }
// public SrcApi="https://localhost:7288/";
//   public URLAPI = 'https://localhost:7288/api/';
// public SrcApi="https://www.rpmcar.ae:5004/";
// public URLAPI ="https://www.rpmcar.ae:5004/api/";
public SrcApi="https://www.rpmcar.ae:5002/";
public URLAPI ="https://www.rpmcar.ae:5002/api/";
  // public URLAPI = 'https:www.besttopsystems.net:777/api/';
  /*   this.getconfig().subscribe(data => {
      this.URLAPI=data.apiUrl;
    }); */

  constructor(
    private httpClient: HttpClient,
    private translate: TranslateService,
    private _Router: Router,) {

      this.PageProperties={
        pageNumber:0,
        pageSize:0
       }

  }
  private getconfig(): Observable<any> {
    //retrun type IApi --any for justknow -
    return this.httpClient.get<any>("./assets/config.json");
  }
  // Set Header For Request ..
  setHeader(options?) {
    const params=new HttpParams();
    if(options){
      {
        params.append("userParams",options)
      }
    }
    let auth_token = localStorage.getItem('token') != null && localStorage.getItem('token') != '' ?
      localStorage.getItem('token') : '';
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${auth_token}`,

    });
    const requestOptions = { headers: headers,params:options};
    return requestOptions;
  }
  // all Api Method


  public Getall(ApiRoute, options?: any): Observable<IErrorResponse> {
    return this.httpClient.get<IErrorResponse>(`${this.URLAPI}${ApiRoute}`, this.setHeader(options??null)).pipe(retry(0), catchError(
      this.handleError));
  }
  public Find(ApiRoute, options?: any): Observable<IErrorResponse> {
    return this.httpClient.get<IErrorResponse>(`${this.URLAPI}${ApiRoute}`, this.setHeader()).pipe(retry(1), catchError(
      this.handleError));
  }
  public Post(ApiRoute, Obj, options?: any): Observable<any> {
    return this.httpClient.post<any>(`${this.URLAPI}${ApiRoute}`,
      Obj, this.setHeader(options??null)).pipe(retry(1), catchError(
        this.handleError));
  }
  public Put(ApiRoute, Obj, options?: any): Observable<IErrorResponse> {

    return this.httpClient.put<IErrorResponse>(`${this.URLAPI}${ApiRoute}`, Obj, this.setHeader()).pipe(retry(1), catchError(
      this.handleError));
  }
  public Delete(ApiRoute: string, options?: any) {
    return this.httpClient.delete<IErrorResponse>(`${this.URLAPI}${ApiRoute}`, this.setHeader()).pipe(retry(1), catchError(
      this.handleError));
  }

public postWithImageProgress(ApiRoute:string,){

}



GetCurrencyRate(){
  // https://v6.exchangerate-api.com/v6/84f8002ee6dc372655e4a658/latest/AED
return this.httpClient.get('https://v6.exchangerate-api.com/v6/84f8002ee6dc372655e4a658/latest/AED');

}

  private handleError(error: HttpErrorResponse) {
    console.log(error)
    if (error.status === 401) {
      //Clear Storage Data
      console.error('An error occurred:', error.statusText);
      localStorage.setItem('username', '');
      localStorage.setItem('GroupID', '0');
      localStorage.setItem('userid', '');
      localStorage.removeItem('token');
      // Navigate To Login Page
      // window.location.replace('/auth/login');
      this._Router.navigate(['/security/login-register'])

    } else {

      console.error(
        `Backend returned code ${error.status}, body was: `, error.statusText);
    }

    return throwError(() => new Error('Something bad happened; please try again later.'));
  }
}
