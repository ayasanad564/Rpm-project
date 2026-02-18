import { Component } from '@angular/core';
import { ICarSetup } from 'src/app/interface/web-site-config/icar-setup';
import { WebSiteService } from 'src/app/service/webSite/webSite.service';

@Component({
  selector: 'app-terms-and-conditions',
  templateUrl: './terms-and-conditions.component.html',
  styleUrls: ['./terms-and-conditions.component.scss']
})
export class TermsAndConditionsComponent {
  checkLang=true;
  terms:ICarSetup={
    carSetupSerial:0,
    termConditions:'',
    termLatConditions:''
  }
constructor(
  private webSiteService:WebSiteService
){

}
ngOnInit(): void {
  if (localStorage.getItem('Lang') == 'en') {
    this.checkLang=true;
    }
    else { this.checkLang=false;}

this.webSiteService.GetGenralSetup().subscribe({
  next:(res)=>{
    if(res.success){
      this.terms=res.result[0]
    }

  }
})
}


}
