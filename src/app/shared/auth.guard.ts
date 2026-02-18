import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, Router, CanActivateChildFn, CanActivateFn } from '@angular/router';
import { jwtDecode } from "jwt-decode";
import { CustomerService } from '../service/customer/customer.service';
import { map, catchError } from 'rxjs';
@Injectable({ providedIn: 'root' })

class PermissionsService {

  constructor(private router: Router) {}

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if ( localStorage.getItem('token')!= null&& localStorage.getItem('token')!='') {
      try
      {
        var xx=  jwtDecode(localStorage.getItem('token'));
        return true;
      }
      catch{
        this.router.navigate(['/security/login-register'])
      return false;
      }

      // logged in so return true
      return true;
    }
    else{
      this.router.navigate(['/security/login-register'])
      return false;
    }
      //your logic goes here
  }
}

export const AuthGuard: CanActivateFn = (next: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean => {
  return inject(PermissionsService).canActivate(next, state);
}

