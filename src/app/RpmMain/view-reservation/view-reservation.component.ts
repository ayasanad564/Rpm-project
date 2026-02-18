import { Component } from '@angular/core';
import { CarReservationService } from 'src/app/service/car/carReservation.service';
import { SharedModule } from 'src/app/shared/shared.module';
import {MatTabsModule} from '@angular/material/tabs';
import { CarBoxComponent } from 'src/app/shared/car-box/car-box.component';
import { Subscription } from 'rxjs';
import { CarService } from 'src/app/service/car/Car.service';
import { ICar } from 'src/app/interface/Car-Interface/icar';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-view-reservation',
  standalone: true,
  imports: [SharedModule,MatTabsModule,CarBoxComponent],
  templateUrl: './view-reservation.component.html',
  styleUrl: './view-reservation.component.scss'
})
export class ViewReservationComponent {
resvationArrayUpComing=[];
resvationArrayCompleted=[];
  
filterLoader=true;
carSub:Subscription;
constructor(private _carReservation:CarReservationService,private carService:CarService) {
 
}

ngOnInit(): void {
  //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
  //Add 'implements OnInit' to the class.
  this.filterLoader=true;
  this._carReservation.getMyReservation().subscribe({
    next:(res)=>{
  this.resvationArrayUpComing=res.result.filter(a=>new Date(a.fromReservationDate).setHours(0,0,0,0)>=new Date().setHours(0,0,0,0))
  this.resvationArrayCompleted=res.result.filter(a=>new Date(a.fromReservationDate).setHours(0,0,0,0)<new Date().setHours(0,0,0,0))
  this.filterLoader=false;
   },error:(err)=>{this.filterLoader=false}
  });

}



// GetAll(pageSize?:number,favMode?:boolean){
//   this.carSub= this.carService.getall(pageSize).subscribe({
//      next:(result)=>{
//        if(result.success){

//          this.resvationArray=(result.result as ICar[]).filter(a=>a.availableForRent);
//          if(favMode==true){
//          this.resvationArray=  this.resvationArray.filter(a=>a.favoriteCars.length==1);

//          }
//         //  this.BasePage = result.pageinfo;
//         //  this.carService.totalPageSub.next(this.BasePage.totalPages);
//          // this.carArray.forEach(element => {
//          //     this.imageObject.push(this.SetImagesArray(element.carImage!));
//          // });
//         //  this.cd.detectChanges();
//         //  this.ngx.hide();

//        }else{
//         //  this.ngx.hide();
//          Swal.fire({
//            icon:"warning",
//          title:"هناك خطأ ما فى الحصول على البيانات من فضلك تحدث مع الدعم الفنى"
//          })

//        }
//      },error:(err)=> {
//       //  this.ngx.hide();
//          Swal.fire({
//            icon:'error',
//            title:err.message.toString()
//          })
//      },
//    })}


}

