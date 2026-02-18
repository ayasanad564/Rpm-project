import { DOCUMENT } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { TranslationService } from 'src/app/i18n';
import { ITokenObj } from 'src/app/interface/customer/tokenObj';
import { Currency } from 'src/app/interface/global/ICurrency.enum';
import { CustomerService } from 'src/app/service/customer/customer.service';
import { GServices } from 'src/app/service/global/GServices.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})


export class NavbarComponent implements OnInit,OnDestroy{
  private userSub:Subscription;
  public  Currency= Currency;
iconSelectedCurre="AE";
  collapsed=false;
  currencyList=false;
  checkLang: boolean;
  currentLang: string;
  selectedLang!: string;
  currentUser:ITokenObj;
  isAuthenticated=false;
constructor(
  @Inject(DOCUMENT) private document: Document,
  private custService:CustomerService,
   public globals: GServices,
   private cd:ChangeDetectorRef,
    private translationService: TranslationService,){}
ngOnInit(): void {
 let currency= localStorage.getItem('currency');

  if(!currency){
    localStorage.setItem("currency","0");
  ;
   currency= localStorage.getItem('currency');
 
  }
  this.iconSelectedCurre=Currency[currency];
  this.iconSelectedCurre=this.iconSelectedCurre.substring(0,this.iconSelectedCurre.length-1).toString().toLocaleUpperCase()
 
// setTimeout( ()=>this.startTime() , 500);
// this.StopInterval=setInterval(()=>this.startTime() , 1000);
  this.currentLang = localStorage.getItem('Lang');
if(!this.currentLang){
  localStorage.setItem("Lang","ar");
  localStorage.setItem('textDir','rtl');
}


  // this.translationService.use(this.currentLang);
  const htmlTag = this.document.getElementsByTagName('html')[0] as HTMLHtmlElement;
  htmlTag.dir = localStorage.getItem('textDir');
  htmlTag.lang=localStorage.getItem("Lang") ;
  this.document.body.className = localStorage.getItem("Lang") == 'en' ? 'body_En' : 'body_Ar'
  this.cd.detectChanges()

this.userSub=this.custService.user.subscribe(
user=>{
   this.currentUser=user;
   if(this.currentUser){
    this.currentUser.imageUrl=  this.currentUser.imageUrl+'?random+\=' + Math.random();

   }
    this.isAuthenticated=!!user;
  }
)
// localStorage.setItem('Lang','en');
this.translationService.setLanguage(localStorage.getItem('Lang'));
if(this.collapsed){
  requestAnimationFrame(()=>{
    var whatsIcon= document.getElementsByClassName("floating_btn.fly-icon")[0];
    whatsIcon.classList.add('d-none')
  })

}
if (localStorage.getItem('Lang') == 'en') {
  this.checkLang=true;
  }
  else { this.checkLang=false;}
}
ngOnDestroy(): void {
    this.userSub.unsubscribe();
}
changeLang(lang:string){
  // localStorage.setItem('Lang',lang);
  // this.translationService.setLanguage(lang);
  // document.location.reload();
  var CurrentLang=localStorage.getItem("Lang");
  if(CurrentLang==lang){
    return;
  }
  if (localStorage.getItem('Lang') == 'en') {
    localStorage.setItem('Lang', 'ar');
    this.translationService.setLanguage('ar');
    localStorage.setItem('textDir', 'rtl');

    const htmlTag = this.document.getElementsByTagName('html')[0] as HTMLHtmlElement;
    htmlTag.dir = this.selectedLang === 'ar' ? 'ltr' : 'rtl';
    htmlTag.lang = this.selectedLang;
    this.document.body.className = this.selectedLang === 'ar' ? 'body_Ar' : 'body_En';
    try {
      this.translationService.use(this.selectedLang);
    } catch {

    }
  }
  else {
    localStorage.setItem('Lang', 'en');
    this.translationService.setLanguage('en');
    localStorage.setItem('textDir', 'ltr');

    const htmlTag = this.document.getElementsByTagName('html')[0] as HTMLHtmlElement;
    htmlTag.dir = this.selectedLang === 'ar' ? 'rtl' : 'ltr';
    htmlTag.lang = this.selectedLang;
    this.document.body.className = this.selectedLang === 'en' ? 'body_En' : 'body_Ar';
    try {
      this.translationService.use(this.selectedLang);
    } catch { }
  }


  document.location.reload();

}
GetCurrentUser(){

}

onOpenMenu(){
  this.collapsed=!this.collapsed;
}


setCurrency(curr:Currency){
localStorage.setItem('currency',curr.toString());
document.location.reload();

}
menuOpen = false;

toggleMenu() {
  this.menuOpen = !this.menuOpen;
}


}
