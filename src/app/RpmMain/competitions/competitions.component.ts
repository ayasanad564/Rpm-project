import { ChangeDetectorRef, Component, Inject, Input, TemplateRef, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { ICompetitions } from 'src/app/interface/Competition/iCompetition';
import { CompetitionService } from 'src/app/service/competition/competition.service';
import { IPageProperties } from 'src/app/interface/global/IPageProperties';
import { GServices } from 'src/app/service/global/GServices.service';
import { IBasePage } from 'src/app/interface/global/IBasePage';
import { interval, map, Observable, shareReplay, Subscription, timer } from 'rxjs';
import { CarService } from 'src/app/service/car/Car.service';
import { AsyncPipe, DecimalPipe, DOCUMENT, IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig, NgClass, NgFor, NgIf, NgOptimizedImage } from '@angular/common';
import moment from 'moment';
import { dateObj } from '../car-details/car-details.component';
import { ITime } from 'src/app/interface/Competition/iTimer';
import FlipDown from "../../../assets/Global/Js/flipdown.js";
import { LoaderService } from 'src/app/service/global/LoaderService.service';
import { CartComponent } from '../cart/cart.component';
import Swal from 'sweetalert2';
import { IInvoiceCompetitionMaster } from 'src/app/interface/Competition/IinvoiceCompetitionMaster';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { CustomerService } from 'src/app/service/customer/customer.service';
import { ITokenObj } from 'src/app/interface/customer/tokenObj';
import { NavigationExtras, Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-competitions',
  standalone: true,
  imports: [SharedModule,NgOptimizedImage,RouterLink,AsyncPipe,NgIf,NgFor,CartComponent,NgClass,DecimalPipe],
  providers:[
    SharedModule,
    {
    provide: IMAGE_CONFIG,
    useValue: {
      placeholderResolution: 40
    }
  },
  {
    provide: IMAGE_LOADER,
    useValue: (config: ImageLoaderConfig) => {
      return `${config.src}`;
    },
  },],
  templateUrl: './competitions.component.html',
  styleUrl: './competitions.component.scss'
})
export class CompetitionsComponent {
avalibleCompetition:boolean=true;
  competitionArray:ICompetitions[]=[];
  invoiceMaster:IInvoiceCompetitionMaster
  flip:FlipDown;
  filterLoader=false;
  itemlength=0;
  public timeLeft$: Observable<ITime>;
  public BasePage: IBasePage;
  competitionSub:Subscription;
  checkLang=false;
  modalRef: BsModalRef;
  userSub:Subscription
  durationDate:dateObj;
  currentUser: ITokenObj;
  isAuthenticated = false;
  currentUrlPermit="";
  @ViewChild('ShowPermitTemp') template2: TemplateRef<any>;

  constructor(public _competitionService:CompetitionService,
    private gService:GServices,
    private loader:LoaderService,
    @Inject(DOCUMENT) private document:Document,
    private custService: CustomerService,
private router:Router,
    private modalService: BsModalService,
    private cd:ChangeDetectorRef,
    public carService:CarService ){

  }
ngOnInit(): void {
  if (localStorage.getItem('Lang') == 'en') {
    this.checkLang=true;
    }
    else { this.checkLang=false;}
  if(!this.router.url.includes('home')){
    this.document.body.classList.add("fitBody")

  }
  // this.loader.show();
  
  this.userSub = this.custService.user.subscribe((user) => {
    this.currentUser = user;
    this.isAuthenticated = !!user;
  

  });
  this.reset();
  //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
  //Add 'implements OnInit' to the class.

  this.ResetPage();
  this.GetAll();


}
  GetAll(){
    this.filterLoader=true;
    this.ResetPage();
this.competitionSub= this._competitionService.GetallWithCurrency().subscribe({
  next:(res)=>{
    if(res.success){
      

    this.competitionArray=[];
    this.competitionArray=res.result;
    this.BasePage =res.pageinfo;
  var isHome=  this.router.url.includes('home')
  if(isHome){
  if(this.competitionArray.length>0){
    this.avalibleCompetition=true;
    this.document.getElementsByClassName("minicartId")[0].classList.add("minInhome");
  }else{
    this.avalibleCompetition=false;
  }
  }

    this.competitionArray.forEach((element) => {
      if(element.endDateTime> new Date()){
        element.isTimerEnded=true;
      }
      var twoDaysFromNow = (new Date(element.endDateTime).getTime() / 1000);
      requestAnimationFrame(()=>{
        let headings =this.checkLang? ["Days", "Hours", "Minutes", "Seconds"]:["أيام", "ساعات", "دقائق", "ثوانى"];
     
      this. flip= new FlipDown(twoDaysFromNow, "registerBy"+element.competitionsId.toString(),{
      headings:headings,
    }).start().ifEnded(() => {
      console.log("The countdown has ended!");
      element.isTimerEnded=true;
    });;


    // MyFlib._parseOptions( ["Nap", "Óra", "Perc", "Másodperc"]);
      })
    //  element.timerObserv= interval(1000).pipe(
    //     map(x => this.calcDateDiff( new Date(element.endDateTime))),
    //     shareReplay(1)
    //   );
    });
 
    console.log(this.competitionArray)
  }
    // this.carService.totalPageSub.next(this.BasePage.totalPages);
    this.filterLoader=false;
    this.cd.detectChanges();
  },error:(err)=>{
    this.filterLoader=false;
Swal.fire({
  icon:'error',
  title:this.checkLang?"An error occurred while obtaining data.":"حدث خطأ اثناء الحصول على البيانات"
})
  }
})
  }


  OnEnter(event: IPageProperties) {
    
    this.gService.PageProperties = event;
    this.GetAll();
  }
  
  ResetPage() {
    this.BasePage = {
      currentPage: 0,
      endPage: 0,
      pageSize: 0,
      startPage: 0,
      totalItems: 0,
      totalPages: 0,
    };
  }
  OnChangePage(event) {
    this.gService.PageProperties = event;
    this.competitionSub.unsubscribe();
    this.GetAll();
  }
  handleEvent(ev){
    console.log(ev)
  }



  Period(FristDate: Date, EndDate: Date): moment.Duration {
    try {
      if (FristDate && EndDate) {
        var fDate = moment(FristDate);
        var EDate = moment(EndDate);
        var Period = moment.duration(EDate.diff(fDate)) as any;
        this.durationDate = Period._data;
        // console.log(Period._data);
        return Period;
      }
    } catch (ex) {
      return null;
    }
  }


  ngAfterViewInit(): void {
    //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
    //Add 'implements AfterViewInit' to the class.
 



  }


   calcDateDiff(endDay: Date = new Date(2022, 0, 1)): ITime {
    const dDay = endDay.valueOf();
  
    const milliSecondsInASecond = 1000;
    const hoursInADay = 24;
    const minutesInAnHour = 60;
    const secondsInAMinute = 60;
  
    const timeDifference = dDay - Date.now();
  
    const daysToDday = Math.floor(
      timeDifference /
        (milliSecondsInASecond * minutesInAnHour * secondsInAMinute * hoursInADay)
    );
  
    const hoursToDday = Math.floor(
      (timeDifference /
        (milliSecondsInASecond * minutesInAnHour * secondsInAMinute)) %
        hoursInADay
    );
  
    const minutesToDday = Math.floor(
      (timeDifference / (milliSecondsInASecond * minutesInAnHour)) %
        secondsInAMinute
    );
  
    const secondsToDday =
      Math.floor(timeDifference / milliSecondsInASecond) % secondsInAMinute;
  
    return { secondsToDday, minutesToDday, hoursToDday, daysToDday };
  }


StartTimer(FromDate){
  this.timeLeft$ = interval(1000).pipe(
    map(x => this.calcDateDiff()),
    shareReplay(1)
  );
}


OnAddToCart(item:ICompetitions){
  if(item.isTimerEnded){
    Swal.fire({
      icon:'warning',
      title:this.checkLang ?"This Event is Expired":'هذا الحدث انتهى'
    })
    return;
  }
  if (!this.isAuthenticated) {
    Swal.fire({
      title: 'You need to log in to access this feature',
      iconHtml:
        '<img src="/assets/home/RPM-LOGO-GREY.webp" width=100 height=100>',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      customClass: {
        icon: 'border-0',
      },
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, i wanna sign in ',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.router.navigate(['/security/login-register']);
      }
    });

    return;
  }
  let exist=this._competitionService._InvoiceCompetitionMaster.invoiceCompetitionTransactionsDetails.find(a=>a.competitionsId==item.competitionsId)
  if(exist){
    Swal.fire({
      icon:'warning',
      title:this.checkLang?"This product is already in the cart":'هذا المنتج موجود فى السلة بالفعل'
    })
    return;
  }
this._competitionService._InvoiceCompetitionMaster.invoiceCompetitionTransactionsDetails.push({
competitionsId:item.competitionsId
    ,id:0,
    initialBookingAmount:0,
    invoiceCompetitionMasterId:0,
    quantity:1,
    totalPrice:item.competitionValue ,
    competitions:item
  
  });
  this.itemlength=this._competitionService._InvoiceCompetitionMaster.invoiceCompetitionTransactionsDetails.length;
  this._competitionService._InvoiceCompetitionMaster.invoiceTotalPrice=this._competitionService.calacAllTotalPrice(this._competitionService._InvoiceCompetitionMaster.invoiceCompetitionTransactionsDetails)
  
  }
  OnOpenCart(){
    let ele=this.document.getElementsByClassName("onlineShopContiner")[0];
    if(ele){
      ele.classList.toggle("transLeftInit")
    }
  }

 

  reset(){
    this._competitionService._InvoiceCompetitionMaster={
      custId: '00000000-0000-0000-0000-000000000000',
   customerReference:'',
   invoiceCompetitionMasterId:0,
   invoiceCompetitionTransactionsDetails:[],
   invoiceId:0,
   invoiceTotalPrice:0,
   isDirectPayment:false,
   paymentURL:'',
   recurringId:'',
   userDefinedField:''
    }
  }
  ShowPermit(url){
    this.currentUrlPermit=url;
    this.modalRef=this.modalService.show(this.template2);
  }

  hide(){
    this.modalRef.hide();
  }

  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
this.userSub.unsubscribe();
this.document.body.classList.remove('fitBody'); 
// clearInterval(this.flip)
  }


  async Social(comId,compDesAr,compDesEn,item:ICompetitions){
    if(item.isTimerEnded){
      Swal.fire({
        icon:'warning',
        title:this.checkLang ?"This Event is Expired":'هذا الحدث انتهى'
      })
      return;
    }
    if( /webOS|iPhone/i.test(navigator.userAgent) ) {
      // run your code here

   await Swal.fire({
    icon:'warning',
    title:this.checkLang ? "If you are using an iPhone, please use a browser other than Safari to subscribe.":".اذا كنت تستخدم جهاز من نوع ايفون يرجى استعمال متصفح غير سفارى  للاشتراك ",
  confirmButtonText:this.checkLang?'Ok,Continue':'اعى ذلك ,استمرار '
  })
     }

    const navigationExtras: NavigationExtras = {state:{CompId:comId,CompdesAr:compDesAr,CompdesEn:compDesEn}};
    this.router.navigate(['/social'],navigationExtras)
  }
}
  


