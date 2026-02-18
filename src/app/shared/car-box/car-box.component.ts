import { Component, Input } from '@angular/core';
import { SharedModule } from '../shared.module';
import { ICar } from 'src/app/interface/Car-Interface/icar';
import { GServices } from 'src/app/service/global/GServices.service';
import { CommonModule, DecimalPipe, NgIf, NgOptimizedImage } from '@angular/common';
import { ICarReservation } from 'src/app/interface/Car-Interface/icar-reservation';

@Component({
  selector: 'app-car-box',
  standalone: true,
  imports: [SharedModule,CommonModule,NgOptimizedImage,    DecimalPipe,
  ],
  templateUrl: './car-box.component.html',
  styleUrl: './car-box.component.scss'
})
export class CarBoxComponent {
  checkLang:boolean;
  constructor(public gService:GServices){}
@Input()  carArray:ICar[]=[];
@Input()carResveration:ICarReservation[]=[];

// @Input() set carResveration(value:ICarReservation[]){
// value.forEach(carRes=>{
//   this.carArray.push(carRes.car);
// })
// }

onBoogking(car){

}
ngOnInit(): void {
  if (localStorage.getItem('Lang') == 'en') {
    this.checkLang=true;
    }
    else { this.checkLang=false;}
}
}
