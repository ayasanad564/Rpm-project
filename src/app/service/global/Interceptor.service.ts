import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpEvent, HttpRequest, HttpHandler } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { LoaderService } from './LoaderService.service';
import { CustomerService } from '../customer/customer.service';
import { Router } from '@angular/router';

@Injectable()
export class InterceptorServices implements HttpInterceptor {
    constructor(
      private customerService:CustomerService,
      private loaderService: LoaderService,
      private router:Router
    ) {
    }
  intercept(httpRequest: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
//debugger;
var requestMethod = httpRequest.method;
if(requestMethod=='GET')
{
  return next.handle(httpRequest).pipe(
    finalize(() =>setTimeout(() => {

      }, 1000)))

}
else{
  this.loaderService.show();
  return next.handle(httpRequest).pipe(
    finalize(() =>setTimeout(() => {
        this.loaderService.hide()
      }, 1000)),catchError((error: any) => {
        if (error['status'] !== 401 && error['status'] !== 403) {
          this.loaderService.hide();

          return throwError(() => error);
        }
      else{
        this.loaderService.hide();
       this.customerService.logOut();

       this.router.navigate(['security/login-register']);
        return throwError(() => error);
      }}))

}


  }
}