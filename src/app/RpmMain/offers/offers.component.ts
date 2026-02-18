import { ChangeDetectorRef, Component } from '@angular/core';
import { groupBy, map, mergeMap, of, reduce } from 'rxjs';
import { IOfferH } from 'src/app/interface/Car-Interface/ioffer-h';
import { IOfferTODO } from 'src/app/interface/Car-Interface/iofferTODO';
import { CarService } from 'src/app/service/car/Car.service';
import { GServices } from 'src/app/service/global/GServices.service';
import { LoaderService } from 'src/app/service/global/LoaderService.service';
import { ImageObject } from '../home/home.component';
import { ICarImage } from 'src/app/interface/Car-Interface/icar-image';
import { NavigationExtras, Router } from '@angular/router';
import { ICar } from 'src/app/interface/Car-Interface/icar';
import { IBasePage } from 'src/app/interface/global/IBasePage';

@Component({
  selector: 'app-offers',
  templateUrl: './offers.component.html',
  styleUrls: ['./offers.component.scss']
})
export class OffersComponent {
  Offers:IOfferTODO[][]=[];
  public BasePage: IBasePage;
  car:ICar;
  public imageObject: ImageObject[][] = [];
  constructor(private carService:CarService,
    public ngx: LoaderService,
    public cd:ChangeDetectorRef,
    public gService:GServices,
    private router:Router,

    ){

  }
  ngOnInit(): void {
   this.GetAll();
   this.resetBeforeChangePage();

  }
  GetAll(){
    this.ngx.show();
  this.resetBeforeChangePage();
  this.carService.GetAllOffers().subscribe({
    next:(res)=>{
      if(res.success){
        this.BasePage = res.pageinfo;
        this.carService.totalPageSub.next(this.BasePage.totalPages);
        var results = (res.result as IOfferTODO[]).reduce(function(results, org) {
        (results[org.serial] = results[org.serial] || []).push(org);
          return results;
      }, {});
      Object.keys(results).forEach(key => {
        this.Offers.push(results[key]);
        results[key].forEach(elem=>{
          this.imageObject.push(this.SetImagesArray(elem._CarImage!));
        })
      });

      }
      this.ngx.hide();
    },error:(error)=>{
      this.ngx.hide();
    }
  })
  }


  onBooking(offer){
this.car=offer._car;
this.car.pricePerDay=offer.pricePerDay;
    const navigationExtras: NavigationExtras = {state:{Car:this.car}};
      this.router.navigate(['/CarDetails'],navigationExtras)
  }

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
    this.GetAll();
  }

  resetBeforeChangePage(){
  this.ResetPage();
  this.Offers=[];
  this.imageObject=[];
  }

}


