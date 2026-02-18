import { Injectable } from "@angular/core";
import { NgxSpinnerService } from "ngx-spinner";
import { Subject } from "rxjs";

@Injectable({
  providedIn:'root'
})
export class LoaderService{
 isLoding=new Subject<boolean>();

constructor(private ngRx:NgxSpinnerService ){


  }


show(){
  this.isLoding.next(true);
  this.ngRx.show();
}

hide(){
  this.isLoding.next(false);
  this.ngRx.hide();
}

}