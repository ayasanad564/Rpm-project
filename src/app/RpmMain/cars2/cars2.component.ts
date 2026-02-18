import { ChangeDetectorRef, Component, signal, TemplateRef, ViewChild } from '@angular/core';
import { ImageObject } from '../home/home.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { NgxSpinnerService } from 'ngx-spinner';
import { ICarImage } from 'src/app/interface/Car-Interface/icar-image';
import { CarService } from 'src/app/service/car/Car.service';
import { CarReservationService } from 'src/app/service/car/carReservation.service';
import { GServices } from 'src/app/service/global/GServices.service';
import { LoaderService } from 'src/app/service/global/LoaderService.service';
import Swal from 'sweetalert2';
import { ICar } from 'src/app/interface/Car-Interface/icar';
import { ICarColor } from 'src/app/interface/Car-Interface/icar-color';
import { CustomerService } from 'src/app/service/customer/customer.service';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { IPageProperties } from 'src/app/interface/global/IPageProperties';
import { IBasePage } from 'src/app/interface/global/IBasePage';
import { FavoriteService } from 'src/app/service/customer/favorite.service';
import { distinctUntilChanged, forkJoin, fromEvent, map, shareReplay, startWith, Subscription } from 'rxjs';
import { ITokenObj } from 'src/app/interface/customer/tokenObj';
import { SharedModule } from 'src/app/shared/shared.module';
import { CurrencyPipe, DecimalPipe, IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig, NgFor, NgIf, NgOptimizedImage } from '@angular/common';
import { ICarBrand } from 'src/app/interface/Car-Interface/icar-brand';
import { LabelType, NgxSliderModule, Options } from '@angular-slider/ngx-slider';
import { ICarType } from 'src/app/interface/Car-Interface/icar-type';
import { ICarGearBox } from 'src/app/interface/Car-Interface/icar-gear-box';

import { FormsModule } from '@angular/forms';
import { FilterPipe } from './filterPipeSearch.pipe';
import { Currency } from 'src/app/interface/global/ICurrency.enum';



@Component({
  selector: 'app-cars2',
  standalone:true,
  imports:[SharedModule,
    NgFor,TranslateModule,NgIf,NgOptimizedImage,NgxSliderModule
    ,FormsModule,
    FilterPipe,
    DecimalPipe,
    ],
  providers:[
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
  },
],
  templateUrl: './cars2.component.html',
  styleUrls: ['./cars2.component.scss']
})


export class Cars2Component {
  minValue: number = 0;
  smallIcon=false;
  favCarArray:ICar[]=[];
  favMode=false;
  Search="";
  Scrolled=false;
  carGearBoxArray:ICarGearBox[]=[]
  maxValue: number = 20000;
  options: Options = {
    floor: 0,
    ceil: 20000,
  
    translate: (value: number, label: LabelType): string => {
      switch (label) {
        case LabelType.Low:
          return this.checkLang? '<b>Start price:</b>'+"<span style='color:#d31117'>" + value+"</span>":"<b>من سعر :</b> <span style='color:#d31117'>" + value+"</span>";
        case LabelType.High:
          return this.checkLang? '<b>End price:</b>'+"<span style='color:#d31117'>" + value+"</span>":"<b>الى سعر :</b> <span style='color:#d31117'>" + value+"</span>";
        default:
          return "" + value;
      }
    }
  };
  public carArray: ICar[];
  public carTypeArray:ICarType[]=[]
  modalRef: BsModalRef;
  
  filterLoader=false;
  protected carBrands:ICarBrand[]=[];
  public readonly windowScroll$ = fromEvent(window, 'scroll').pipe(map(x => window.scrollY), startWith(0), distinctUntilChanged(), shareReplay(1));
  interval;
  transformNum=signal("(0px, 0px, 0px);");
   startNum=-100;
  carSub:Subscription;
  public carColorArray:ICarColor[]=[];
  public BasePage: IBasePage;

  InLighBox: boolean = true;
  checkLang=true;
  isAuthenticated = false;
  currentUser: ITokenObj;
userSub:Subscription;
@ViewChild('Filter') template: TemplateRef<any>;

  constructor(
    public carReservationService:CarReservationService,
public translate: TranslateService,
    private carService: CarService,
    public gService: GServices,
    public ngx: LoaderService,
    private customerService:CustomerService,
    private router:Router,
    public cd:ChangeDetectorRef,
    public favoriteService:FavoriteService,
    private modalService: BsModalService,
    private _ActivatedRoute: ActivatedRoute,

  ) {

  }
  ngOnInit(): void {
  
    this.resetCarFilter();
    try{
      this.windowScroll$.subscribe({
        next:(scrollNum)=>{
          var  ele=document.querySelector('.Backup');
          if(scrollNum<200){
            if(ele){
              this.Scrolled=false;
            ele.classList.add('d-none')
            }
          }else {
            if(ele){
              this.Scrolled=true;
            ele.classList.remove('d-none')!;

            }
          }
        }
      })
    }
    catch(ex){

    }
    
    if (localStorage.getItem('Lang') == 'en') {
      this.checkLang=true;
      }
      else { this.checkLang=false;}

    this.userSub = this.customerService.user.subscribe((user) => {
      this.currentUser = user;
      this.isAuthenticated = !!user;
    });
    this.carArray = [];
    this.ResetPage();
    this.reset();
    this._ActivatedRoute.paramMap
    .pipe(map(() => window.history.state))
    .subscribe(res => {

      if (res.example) {
        this.carService._carFilter.carBrandId=res.example;
window.history.replaceState(null,null)
this.OnfilterBrand()
      } else {
        this.GetAll();
      }

    })

    // this.GetAllBrands();
  
    this.GetAllFilterData();
       requestAnimationFrame(() => {
  
         
            window.scroll({
              behavior:'smooth',
              top:1
            })
        });
  }

  ngAfterViewInit(): void {
    //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
    //Add 'implements AfterViewInit' to the class.

  }

  GetAll(pageSize?:number,favMode?:boolean){
   this.resetBeforeChangePage();
    this.ngx.show();
   this.carSub= this.carService.getall(pageSize,(GServices.CurrentCurrency )).subscribe({
      next:(result)=>{
        if(result.success){

          this.carArray=(result.result as ICar[]).filter(a=>a.availableForRent);
          if(favMode==true){
          this.carArray=  this.carArray.filter(a=>a.favoriteCars.length==1);

          }
          this.BasePage = result.pageinfo;
          this.carService.totalPageSub.next(this.BasePage.totalPages);
          try{
            if(!this.carArray[0].currencyRateStatus??false){
              localStorage.setItem("currency",Currency.AED.toString())
              Swal.fire({
                icon:'info',
                title:this.checkLang?'Error while Getting Your Exchange Price':'حدث خطأ اثناء تحويل السعر الى العملة المطلوبه'
              })
            }
          }catch(ex){
            Swal.fire({
              icon:'info',
              title:this.checkLang?'Error while Getting Your Exchange Price':'حدث خطأ اثناء تحويل السعر الى العملة المطلوبه'
            })
          }
       
          // this.carArray.forEach(element => {
          //     this.imageObject.push(this.SetImagesArray(element.carImage!));
          // });
          this.cd.detectChanges();
          this.ngx.hide();

        }else{
          this.ngx.hide();
          Swal.fire({
            icon:"warning",
          title:"هناك خطأ ما فى الحصول على البيانات من فضلك تحدث مع الدعم الفنى"
          })

        }
      },error:(err)=> {
        this.ngx.hide();
          Swal.fire({
            icon:'error',
            title:err.message.toString()
          })
      },
    })}


    //notWorking
  GetAllOld() {
    this.ngx.show();
    this.carService.getall().subscribe({
      next: (result) => {
        if (result.success) {
          this.carService.getAllColors().subscribe({
            next:(colors)=>{
             this.carColorArray= colors.result ;
              this.carArray = result.result;
              this.carArray.forEach((element) => {

                this.imageObject.push(this.SetImagesArray(element.carImage!));
                element.carColor=[];
                element.colorPerCar.forEach(color => {
                  var colorEle =this.carColorArray.find(a=>a.carColorId==color.colorID)
                  element.carColor.push(colorEle);
                  this.cd.detectChanges();
                  this.ngx.hide();
                });

              });

            },error:(err)=>{
              this.carArray.forEach((element) => {
                this.imageObject.push(this.SetImagesArray(element.carImage!));
              });
            }

          })

        } else {
          this.ngx.hide();
          Swal.fire({
            icon: 'warning',
            title:
              'هناك خطأ ما فى الحصول على البيانات من فضلك تحدث مع الدعم الفنى',
          });
        }
      },
      error: (err) => {
        this.ngx.hide();
        Swal.fire({
          icon: 'error',
          title: err.message.toString(),
        });
      },

    });
  }
//end Old GetCars


  //Configuration For SliderImage
  SetImagesArray(carImages: ICarImage[]): ImageObject[] {
    const MyArray = new Array<ImageObject>();
    if (carImages.length > 0) {
      carImages.forEach((element) => {
        MyArray.push({
          image: `${this.gService.SrcApi + element.imageUrl!}`,
          order: element.carImageId,
          alt: 'Image Not Found',
          thumbImage: `${this.gService.SrcApi + element.imageUrl!}`,
        });
      });
    } else {
      MyArray.push({
        image: `/assets/home/Defaultimg.png`,
        alt: 'Image Not Found',
        thumbImage: `/assets/home/Defaultimg.png`,
      });
    }
    return MyArray;
  }

  public imageObject: ImageObject[][] = [];

  OnClickImage(event) {
    this.InLighBox = false;
  }
  OnCloseImage(event) {
    this.InLighBox = true;


  }

  reset() {
    this.carReservationService.iCarReservation = {
      carId:0,
      custId:'',
      reservationId:0,
      fromReservationDate:new Date(),
      toReservationDate:null,
      initialBookingAmount:0,

    };


}
onBoogking(car){
  const navigationExtras: NavigationExtras = {state:{Car:car}};
    this.router.navigate(['/CarDetails/'+car.carId],navigationExtras)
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
  this.carSub.unsubscribe();
  this.GetAll();
}

resetBeforeChangePage(){
this.ResetPage();
this.carArray=[];
this.imageObject=[];

}

ToggleFav(car){
  if (!this.isAuthenticated) {
    Swal.fire({
      title: 'You need to log in to access this feature',
      imageUrl: '/assets/home/RPM-LOGO-GREY.webp',
      imageWidth: 100,
      imageHeight: 100,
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
  if(car.favoriteCars.length==1){ 
    this.favoriteService.removeFavorite(car.carId).
    subscribe(res=> {
      if(res.success) this.GetAll();
    }
    )
  }
  else{
    this.favoriteService.SaveFavoriteCars(car.carId).subscribe(res=>{
      if(res.success) this.GetAll();
    });
  }
  }

//  slideAnmaite(){
//     this.interval= setInterval(()=>{
//       this.transformNum.set(`(${this.startNum}px, 0px, 0px);`);
//       this.startNum-=100;
//     if(-1100>this.startNum){
//       this.startNum=-1063.38;
//       this.transformNum.set(`(${this.startNum}px, 0px, 0px);`);
//     }
//       },3000)
    
//   } 
  
//   Next(){
//     this.startNum-=300;
//     this.transformNum.set(`(${this.startNum}px, 0px, 0px);`);
  
//   }
//   perv(){
//     if(this.startNum>0) return;
//     this.startNum+=400;
//     this.transformNum.set(`(${this.startNum}px, 0px, 0px);`);
  
//   }
  
// onHover(){
//   clearInterval(this.interval);
// }

  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
        this.userSub.unsubscribe();
  }
  ScrollUp(){
    window.scroll({ 
      top: 0, 
      left: 0, 
      behavior: 'smooth' 
});   
  }


//   GetAllBrands(){
//     this.carService.GetAllBrands().subscribe({
//       next:(res)=>{
//         if(res.success){
// this.carBrands=res.result;
//         }
//       }
//     })
//   }

GetAllFilterData(){
 let brandObser= this.carService.GetAllBrands();
 let observCarType =this.carService.getallCarType();
 let gearBoxObser=this.carService.GetAllCarGearbox()
 forkJoin([brandObser,observCarType,gearBoxObser]).subscribe({next:(res)=>{
  if(res[0].success){
    this.carBrands=res[0].result;

  }
  if(res[1].success){
    this.carTypeArray=res[1].result;

  }
  if(res[2].success){
    this.carGearBoxArray=res[2].result;
  }

 }
  
 })
}

  resetCarFilter(){
    this.carService._carFilter={
      carBrandId:0,
      carEngine:'',
      carGearboxId:0,
      carTypeId:0,
      fromPricePerDay:0,
      modelYear:0,
      toPricePerDay:200000
    }
  }

  OnfilterBrand(brand?:ICarBrand){
    this.resetBeforeChangePage();
    this.filterLoader=true;
    // this.carService._carFilter.carBrandId=brand.carBrandId;
    this.carService.SearchCar().subscribe({
      next:(result)=>{
        if(result.success){
          this.carArray=[];
          this.carArray=(result.result as ICar[]).filter(a=>a.availableForRent);
          this.BasePage = result.pageinfo;
          this.carService.totalPageSub.next(this.BasePage.totalPages);
  
          // this.carArray.forEach(element => {
          //     this.imageObject.push(this.SetImagesArray(element.carImage!));
          // });
          // this.cd.detectChanges();
          // this.ngx.hide();
    this.filterLoader=false;
    window.scroll({ 
      top: 10, 
      left: 0, 
      behavior: 'smooth' 
});  
this.hide();

        }else{
          // this.ngx.hide();
          Swal.fire({
            icon:"warning",
          title:"هناك خطأ ما فى الحصول على البيانات من فضلك تحدث مع الدعم الفنى"
          })
    this.filterLoader=false;


        }
      },error:(err)=> {
        // this.ngx.hide();
          Swal.fire({
            icon:'error',
            title:err.message.toString()
          })
    this.filterLoader=false;

      },
    })
  }

  OpenFilter(){
    this.modalRef = this.modalService.show(this.template);
   
  }
  hide(){
    this.modalRef.hide();
  }
  resetAndGetAll(){
    this.resetCarFilter();
    this.GetAll();
  }
  ToggalShowFav(){
    this.favMode=!this.favMode;
    if( this.favMode){
      this.GetAll(100,true);

    }else{
      this.GetAll();
    }
  }
  tempDelete(car){
    if(car.carId){
   let index=   this.carArray.findIndex(a=>a.carId==car.carId);
   this.carArray.splice(index,1);

    }

    if (!this.isAuthenticated) {
      Swal.fire({
        title: 'You need to log in to access this feature',
        imageUrl: '/assets/home/RPM-LOGO-GREY.webp',
        imageWidth: 100,
        imageHeight: 100,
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

    if(car.favoriteCars.length==1){ 
      this.favoriteService.removeFavorite(car.carId).
      subscribe(res=> {
        
      }

      )
    }


  }

  }


