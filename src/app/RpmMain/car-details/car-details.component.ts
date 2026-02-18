import { ChangeDetectorRef, Component, ElementRef, TemplateRef, ViewChild } from '@angular/core';
import { FormControl, NgForm } from '@angular/forms';
import { ActivatedRoute, NavigationExtras, Params, Router } from '@angular/router';
import moment from 'moment'; // Default import for moment
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { Subscription, forkJoin, from, map, tap } from 'rxjs';
import { ICar } from 'src/app/interface/Car-Interface/icar';
import { ICarColor } from 'src/app/interface/Car-Interface/icar-color';
import { ICarFeature } from 'src/app/interface/Car-Interface/icar-feature';
import { ICustomerAddress } from 'src/app/interface/customer/icustomer-address';
import { ITokenObj } from 'src/app/interface/customer/tokenObj';
import { Card } from 'src/app/interface/global/Card';
import { ICarSetup } from 'src/app/interface/web-site-config/icar-setup';
import { CarService } from 'src/app/service/car/Car.service';
import { CarReservationService } from 'src/app/service/car/carReservation.service';
import { CustomerService } from 'src/app/service/customer/customer.service';
import { GServices } from 'src/app/service/global/GServices.service';
import { LoaderService } from 'src/app/service/global/LoaderService.service';
import { WebSiteService } from 'src/app/service/webSite/webSite.service';
import Swal from 'sweetalert2';
import { SwiperContainer } from 'swiper/element';
import { SwiperOptions } from 'swiper/types';

export class dateObj {
  days?: number = 0;

  hours?: number = 0;
  milliseconds?: number = 0;
  minutes?: number = 0;
  months?: number = 0;
  seconds?: number = 0;
  years?: number = 0;
}
@Component({
  selector: 'app-car-details',
  templateUrl: './car-details.component.html',
  styleUrls: ['./car-details.component.scss'],
})
export class CarDetailsComponent {
  currentCarId: number;
  termsLongText;
  TimeDateFromToPicker;
  minDate=new Date();
  showLocationBtn=false;
  customerAddressArray:ICustomerAddress[]
  private userSub: Subscription;
  currentUser: ITokenObj;
  checkLang=true;
  modelRef2:BsModalRef;
  modalRef: BsModalRef;
  modalRef3: BsModalRef;
 private getallSub:Subscription;
 terms:ICarSetup={
  carSetupSerial:0,
  termConditions:'',
  termLatConditions:''
}
  iCarSetup:ICarSetup;
  isAuthenticated = false;
  userAgreement=false;
  durationDate: dateObj = new dateObj();
  currentCar: ICar;
  numOfImage: number = 1;
  colorArray: ICarColor[] = [];
  colorsSelected: ICarColor[] = [];
  featureArray: ICarFeature[];
  selectedFeature: ICarFeature[] = [];
  featurePrice: number = 0;
  totalPrice: number = 0;
  index: number = 0;
  Sub: Subscription;
  @ViewChild('Location') template: TemplateRef<any>;
  @ViewChild('AddLoc') template2: TemplateRef<any>;
  @ViewChild('Terms') termsTemplate: TemplateRef<any>;

  constructor(
    private route: ActivatedRoute,
    private custService: CustomerService,
    public gService: GServices,
    private cd: ChangeDetectorRef,
    public carReservationService: CarReservationService,
    private carService: CarService,
    private router: Router,
  private  webSiteService:WebSiteService,
    public ngx: LoaderService,
    private modalService: BsModalService,
  ) {

  }
  ngOnInit(): void {
   
    if (localStorage.getItem('Lang') == 'en') {
      this.checkLang=true;
      }
      else { this.checkLang=false;}
      this.dropdownSettingsFeature= {
        idField: 'featureSerial',
        textField:this.checkLang? 'featureLatName':'featureName',
        selectAllText:this.checkLang? 'Select All':'اختيار الكل',
        unSelectAllText: this.checkLang?'UnSelect All': 'ازالة الاختيار من الكل',
        itemsShowLimit: 5,
        allowSearchFilter: true,
        searchPlaceholderText: this.checkLang?'Search By Name': 'بحث من خلال الاسم',
      };

    this.defualtCar();
    this.getTerms()
    this.getall();

    this.userSub = this.custService.user.subscribe((user) => {
      this.currentUser = user;
      this.isAuthenticated = !!user;
      if(this.isAuthenticated){
        this.GetAllAdress();
      }

    });

    this.reset();
    this.route.paramMap
      .pipe(map(() => window.history.state))
      .subscribe((res) => {
        if(res.Car){
        this.currentCar = res.Car;
        this.numOfImage = this.currentCar.carImage.length;
        this.currentCar.carImage.forEach(element => {
          this.contents.push({
            url:this.gService.SrcApi+element.imageUrl.replaceAll("\\",'/'),
            description:"",
            title:''
          })
        });
        this.carService.getAllColors().subscribe({
          next: (res) => {
            this.currentCar.colorPerCar.forEach((color) => {
              var obj = (res.result as ICarColor[]).find(
                (a) => a.carColorId == color.colorID
              );
              this.colorsSelected.push(obj);
            });
          },
        });

        requestAnimationFrame(() => {
          // this.removeActiveImage();
         
            window.scroll({
              behavior:'smooth',
              top:1
            })
        });
        window.history.replaceState(null,null);
      }else {
        this.Sub = this.route.params.subscribe({
          next: (params: Params) => {
            this.currentCarId = params['carId'];
            if( this.currentCarId ){
              this.carService.GetByCarIdWithCurrency(this.currentCarId).subscribe({
                next:(res)=>{
                  this.currentCar = res.result;
                  this.numOfImage = this.currentCar.carImage.length;
                  this.currentCar.carImage.forEach(element => {
                    
                    this.contents.push({
                      url:element.imageUrl?this.gService.SrcApi+element.imageUrl.replaceAll("\\",'/'):'../../../assets/home/RPM-LOGO-GREY.webp',
                      description:"",
                      title:''
                    })
                  });
                  this.carService.getAllColors().subscribe({
                    next: (res) => {
                      this.currentCar.colorPerCar.forEach((color) => {
                        var obj = (res.result as ICarColor[]).find(
                          (a) => a.carColorId == color.colorID
                        );
                        this.colorsSelected.push(obj);
                      });
                    },
                  });

                  requestAnimationFrame(() => {
                    // this.removeActiveImage();
                      
            window.scroll({
              behavior:'smooth',
              top:1
            })
                  });

                },
              })
            }

          },
        });

      }
      });

    this.Sub = this.route.params.subscribe({
      next: (params: Params) => {
        this.currentCarId = params['carId'];
        if(     this.currentCarId ){
          this.carService.GetByCarIdWithCurrency(this.currentCarId ).subscribe({
            next:(res)=>{
            }
          })
        }

      },
    });
  }

  ngOnDestroy(): void {
    this.Sub.unsubscribe();
    this.userSub.unsubscribe();
    this.getallSub.unsubscribe();
  }

  public dropdownSettingsFeature: IDropdownSettings;
  onFeatureSelect(event) {
    var feature = this.featureArray.find(
      (a) => a.featureSerial == event.featureSerial
    );
    if (feature) {
      this.selectedFeature.push(feature);
      if(feature.featureSerial==1)// 1 => Selected Feature Is Driver
      {
// this.handleLocationBehaviour(true);
      }
    }

    this.TotalPrice();
  }
  onFeaturetDeselected(event) {
    debugger;
    var index = this.selectedFeature.findIndex(
      (a) => a.featureSerial == event.featureSerial
    );
    this.selectedFeature.splice(index, 1);
  var feature=  this.selectedFeature[index];
   this.TotalPrice();
  if(event.featureSerial==1)// 1 => Selected Feature Is Driver
  {
    debugger;
// this.handleLocationBehaviour(false);
  }

  }
  onSelectAllFeature(event) {
    this.selectedFeature = [];
    this.selectedFeature = this.featureArray.slice();
    // this.handleLocationBehaviour(true);
    this.cd.detectChanges();
    this.TotalPrice();
  }
  onDeSelectAllFeature() {
    this.selectedFeature = [];
    // this.handleLocationBehaviour(false);
    this.TotalPrice();
    this.cd.detectChanges();
  }

  reset() {
    this.carReservationService.iCarReservation = {
      carId: 0,
      custId: '00000000-0000-0000-0000-000000000000',
      reservationId: 0,
      fromReservationDate: new Date(),
      toReservationDate: null,
      paymentDate: null,
      paymentRef: 0,
      paymentType: 0,
      paymentYN: false,
      reservationDate: new Date(),
      reservationStatusId: 0,
      reservationURL: 0,
      totalReservationAmount: 0,
      totalReservationPeriod: 0,
      allowKm: 0,
      depositeAmount: 0,
      depositeNotes: '',
      extraHours: 0,
      finalAmount: 0,
      kmAfterReservation: 0,
      kmBeforeReservation: 0,
      initialBookingAmount:0,
      kmDiff: 0,
       customerAddressSerial:null,
       customerAddresNotes:'',
      _CarFeatureReservation:[]
    };
    this.colorsSelected = [];
    this.selectedFeature = [];
    this.featurePrice = 0;
    this.totalPrice=0;
    this.userAgreement=false;

  }

  onSubmit(form) {}
  //image slider
  NextImage() {
    this.removeActiveImage();
    if (this.numOfImage - 1 >= this.index) {
      if (this.index == this.numOfImage - 1) {
        this.index = 0;
        document
          .querySelector('#image' + this.index.toString())
          .classList.add('active');
        return;
      } else {
        this.index++;
        document
          .querySelector('#image' + this.index.toString())
          .classList.add('active');
      }
    } else {
      this.index = 0;
      document
        .querySelector('#image' + this.index.toString())
        .classList.add('active');
    }
  }
  PreviousImage() {
    this.removeActiveImage();
    if (this.index >= 0) {
      this.index--;
      if (this.index < 0) {
        document
          .querySelector('#image' + (this.numOfImage - 1).toString())
          .classList.add('active');
        this.index = this.numOfImage - 1;
      } else {
        document
          .querySelector('#image' + this.index.toString())
          .classList.add('active');
      }
    } else {
      this.index--;
      document
        .querySelector('#image' + this.index.toString())
        .classList.add('active');
    }
  }

  removeActiveImage() {
    var btns = document.querySelectorAll(
      '.active'
    ) as NodeListOf<HTMLInputElement>;
    if (btns.length == 0) {
      document.querySelector('#image' + '0').classList.add('active');
    } else {
      btns.forEach((element) => {
        element.classList.remove('active');
      });
    }
  }

  OnDateChange(start?,end?) {
    // if(start &&end){
    //   this.carReservationService.iCarReservation.fromReservationDate=start;
    //   this.carReservationService.iCarReservation.toReservationDate=end;
    // }
    if (
      this.carReservationService.iCarReservation.fromReservationDate &&
      this.carReservationService.iCarReservation.toReservationDate
    ) {
      this.carReservationService.iCarReservation.totalReservationPeriod =
        this.Period(
          this.carReservationService.iCarReservation.fromReservationDate,
          this.carReservationService.iCarReservation.toReservationDate
        ).asMinutes();

      this.carReservationService.iCarReservation.totalReservationAmount =
        this.Period(
          this.carReservationService.iCarReservation.fromReservationDate,
          this.carReservationService.iCarReservation.toReservationDate
        ).asDays() * this.currentCar.pricePerDay;

      this.TotalPrice();
    }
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
  onSendWhatsApp(){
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
    this.ngx.show();
this.carReservationService.sendWhatapp().subscribe({
  next:(res)=>{
    if(res.success){
      Swal.fire({
        icon:'success',
        title:'We Will Send You Message Soon'
      })
      this.ngx.hide();
    }else{
      Swal.fire({
        icon:'error',
        title:'Something Error'
      })
      this.ngx.hide();
    }

  },error:(err)=>{this.ngx.hide();}
})
  }
  onBooking(form?:NgForm) {
    console.log(form.controls["ourCustomDate"].invalid)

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
          const navigationExtras: NavigationExtras = {state:{currentData:this.router.url}};
          this.router.navigate(['/security/login-register',],navigationExtras);
        }
      });

      return;
    }
    var selectedAddress=this.isAdressSelected();
if(selectedAddress.valid){
  this.carReservationService.iCarReservation.customerAddressSerial=selectedAddress.value;
}
// else{
//   Swal.fire({
//     icon:'warning',
//     title:'Please Select Location'
//   })
//   return;
// }

if(  
  !this.carReservationService.iCarReservation.fromReservationDate
   || !this.carReservationService.iCarReservation.toReservationDate  
  || form.controls["ourCustomDate"].invalid
  )
   {
Swal.fire({
  icon:'warning',
  title:'Please select the period you want to book for.'
})
return;
}
if(!this.userAgreement){
  Swal.fire({
    icon:'warning',
    title:'You Must Agree Our Terms And Conditions'
  })
}

this.ngx.show();
this.carReservationService.iCarReservation.initialBookingAmount=  this.carReservationService.iCarReservation.depositeAmount==0?this.totalPrice:this.carReservationService.iCarReservation.depositeAmount;
this.carReservationService.iCarReservation.custId=this.currentUser.customerId;
this.carReservationService.iCarReservation._CarFeatureReservation=[];
this.carReservationService.iCarReservation.totalReservationAmount=this.totalPrice;
    this.carReservationService.iCarReservation.carId = this.currentCar.carId;
    this.selectedFeature.forEach(ele=>{
      this.carReservationService.iCarReservation._CarFeatureReservation.push({
        featureSerial:ele.featureSerial,
        reservationId:this.carReservationService.iCarReservation.reservationId,
        carFeature:null,
      })
    })


    this.carReservationService.save().subscribe({
      next: (res) => {
        if (res.success) {
          
          console.log(res)
          this.custService.CheckPayReservation(res.result.reservationId).subscribe({
next:(res)=>console.log('check',res)
          })
          Swal.fire({ icon: 'success', title:this.checkLang?'The reservation has been completed successfully and you will be redirected to the payment link. ':'تم الحجز بنجاح وسيتم تحويلك الى رابط الدفع'  });
          this.reset();
          this.ngx.hide();
      window.open(res.result.paymentURL,"_blank")
          this.router.navigate(['/home']);
        } else {
          if(res.message=="1"){
            Swal.fire({
              icon:"error",
              
            title:this.checkLang? "An error occurred while obtaining the currency value. Please select the UAE Dirham currency or you can book via WhatsApp.":"حدث خطأ اثناء الحصول على قيمة العملة برجاء اختيار عملة  الدرهم الاماراتى او يمكنك الحجز من خلال الواتساب"
            })
          }
          this.ngx.hide();
          Swal.fire({
            icon: 'error',
            title: 'Something bad happen.Please Try Booking later',
          });
        }
      },error:(err)=>{this.ngx.hide();}
    });
  }

  // getAllFeature() {
  //   this.ngx.show();
  //   this.carReservationService
  //     .getAllFeature()
  //     .pipe(
  //       map((res) => {
  //         if (res.success)
  //           this.featureArray = (res.result as ICarFeature[]).filter(
  //             (a) => !a.notActive
  //           );
  //       })
  //     )
  //     .subscribe({
  //       next: (res) => {
  //         this.ngx.hide();
  //       },
  //       error: (err) => {
  //         this.ngx.hide();
  //       },
  //     });
  // }



  TotalPrice() {
   if(this.carReservationService.iCarReservation.depositeAmount < 0){
    // Swal.fire({
    //   icon:'info',
    //   title:this.checkLang?'Value should biger than 0':'يجب ان تكون القيمة اكبر من 0'
    // })
    this.carReservationService.iCarReservation.depositeAmount=0;
   }
    this.totalPrice = 0;
    this.featurePrice = 0;
    this.featurePrice = this.selectedFeature.reduce(
      (subtotal, item) => subtotal + item.featureCost,
      0
    );
    this.totalPrice =
      this.carReservationService.iCarReservation.totalReservationAmount +
      this.featurePrice +this.currentCar.securityDeposit;
    this.totalPrice = +(Math.round(this.totalPrice * 100) / 100).toFixed(2);

    // - this.carReservationService.iCarReservation.depositeAmount

  }



getall(){
  this.ngx.show();
 var featureObs= this.carReservationService
      .GetallWithCurrency()
      .pipe(
        map((res) => {
          if (res.success)
            this.featureArray = (res.result as ICarFeature[]).filter(
              (a) => !a.notActive
            );
        })
        ,tap((res)=>{
            })
      );

var  termsObs=this.webSiteService.GetGenralSetup().pipe(map((res)=>{
  if(res.success)this.iCarSetup=res.result[0];
}))

this.getallSub=forkJoin([featureObs,termsObs]).subscribe({
  next:(res)=>{
    this.ngx.hide();
  },error:(err)=>{
    this.ngx.hide();
  }
})

}

getTerms(){
  this.webSiteService.GetGenralSetup().subscribe({
    next:(res)=>{
      if(res.success){
        this.terms=res.result[0];
        this.termsLongText=this.terms.termConditions.length;
        this.terms.termConditions=this.terms.termConditions.slice(0,200);
        this.terms.termLatConditions=this.terms.termLatConditions.slice(0,200);
console.log(this.terms)
      

      }

    }
  })
}
GetAllAdress(){
  this.ngx.show()
  this.custService.GetAllAdress().subscribe({
    next:(res)=>{
if(res.success){
this.customerAddressArray=res.result;
this.customerAddressArray.forEach(e=>e['checkBoxValue']=false)

this.ngx.hide()

}
    },error:(res)=>{
  this.ngx.hide()

    }
  })
}

LocationPopOpen(){
  this.modalRef = this.modalService.show(this.template);

}
ChangeAddressSelection(value,address){
this.customerAddressArray.forEach(a=>{
  if(a.serial!=address.serial){
    a['checkBoxValue']=false;
    this.cd.detectChanges();


  }
})

}

isAdressSelected():{value:number,valid:boolean}
{
var exist=  this.selectedFeature.find(a=>a.featureSerial==1)
  if(exist){
    var a= this.customerAddressArray.filter(a=>a['checkBoxValue']);
    if(a.length>0)return {value:a[0].serial,valid:true}
    else return {valid:false,value:null
    }
    }
    else {
      return {valid:true,value:null
      }
  }

}
hide(){
  this.modalRef.hide();
}
hide2(){
  this.modelRef2.hide();
  this.GetAllAdress();
}
handleLocationBehaviour(showBtn:boolean){
this.showLocationBtn=showBtn;
if(showBtn){
  this.LocationPopOpen();
}else{
this.GetAllAdress();
}
}
defualtCar(){
  this.currentCar={
    carName:'',
    carLatName:'',
    carBrand:null,
    carColor:null,
    carId:0,
    securityDeposit:0,
    carGearbox:{
      carGearboxLatName:'',
      carGearboxName:'',
      carGearboxId:0
    },
    carType:null,
    carBrandId:0,
    colorPerCar:null,
    availableForRent:true,
carEngine:null,
carGearboxId:null,
carImage:null,
carTypeId:null,
engineNo:null,
favoriteCars:null,
modelYear:null,
lateNumber:null,
notActive:false,notes:'',
pricePerDay:0,
offerPrice:0,
      }
}


onDateSelected(ev){
this.carReservationService.iCarReservation.fromReservationDate=ev[0];
this.carReservationService.iCarReservation.toReservationDate=ev[1];

this.OnDateChange()
}

OnAddloc(){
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
this.modelRef2=this.modalService.show(this.template2);
}


ShowTerms(){
this.modalRef3=this.modalService.show(this.termsTemplate);

}
hide3(){
  this.modalRef3.hide();
}


//new swiper
@ViewChild('swiper') swiper!: ElementRef<SwiperContainer>;
@ViewChild('swiperThumbs') swiperThumbs!: ElementRef<SwiperContainer>;

contents: Card[] = [
 
];

index1 = 0;

// Swiper
swiperConfig: SwiperOptions = {
  spaceBetween: 10,
  navigation: true,
}

swiperThumbsConfig: SwiperOptions = {
  spaceBetween: 10,
  slidesPerView: 4,
  freeMode: true,
  watchSlidesProgress: true,

}

ngAfterViewInit() {
if(this.swiper){
  this.swiper.nativeElement.swiper.activeIndex = this.index1;
}
if( this.swiperThumbs){
  this.swiperThumbs.nativeElement.swiper.activeIndex = this.index1;

}

}

slideChange(swiper: any) {
  this.index1 = swiper.detail[0].activeIndex;
}


}
