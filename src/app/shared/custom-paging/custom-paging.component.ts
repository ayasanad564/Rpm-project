import { DOCUMENT } from '@angular/common';
import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { Subscription } from 'rxjs';
import { IBasePage } from 'src/app/interface/global/IBasePage';
import { IPageProperties } from 'src/app/interface/global/IPageProperties';
import { CarService } from 'src/app/service/car/Car.service';


@Component({
  selector: 'app-custom-paging',
  templateUrl: './custom-paging.component.html',
  styleUrls: ['./custom-paging.component.scss']
})
export class CustomPagingComponent implements OnInit {
  
@Input() SizePerPage:number;
@Input() BasePage:IBasePage;
numberPagerArray=[];
currentPage:number=null;
PageProperties:IPageProperties;
sub:Subscription;

@Output() OnEnterClick= new EventEmitter<any>();
@Output() ChangePage= new EventEmitter<any>();
  constructor(public carService:CarService,@Inject(DOCUMENT)private doucment:Document) { }
  onEnter( ){
    if(!this.PageProperties.pageNumber){
      this.reset();
    }
this.OnEnterClick.emit(this.PageProperties);
  }
  ngOnInit(): void {
    this.reset();

 this.sub=   this.carService.totalPageSub.subscribe({
next:(totalPage)=>{
  this.numberPagerArray=[];
  if(totalPage && totalPage!=0){
    for (let index = 1; index <=totalPage; index++) {

      this.numberPagerArray.push(index)

    }


  }

}
    })

  }

   ngAfterViewChecked(): void {
    //Called after every check of the component's view. Applies to components only.
    //Add 'implements AfterViewChecked' to the class.

   }
  reset(){
    this.PageProperties={
      pageNumber:0,
       pageSize:12,
    }
  }


  onChange(num){
    window.scroll({ 
      top: 0, 
      left: 0, 
      behavior: 'smooth' 
});   
this.PageProperties.pageNumber=num-1;
    if(this.PageProperties.pageNumber<0){
      this.PageProperties.pageNumber=0;
      return;
      }
    this.ChangePage.emit(this.PageProperties)
   this.activeClass(num);
    document.querySelector(`#Num${num.toString()}`).classList.add('active');
  }
  Next(){
    window.scroll({ 
      top: 0, 
      left: 0, 
      behavior: 'smooth' 
});  
    this.PageProperties.pageNumber++;
    if(this.PageProperties.pageNumber>=this.BasePage.totalPages){
      this.PageProperties.pageNumber--;
    }
this.ChangePage.emit(this.PageProperties)
var num= this.PageProperties.pageNumber+1;
this.activeClass(num);
document.querySelector(`#Num${num.toString()}`).classList.add('active');

  }
  Pervious(){
    window.scroll({ 
      top: 0, 
      left: 0, 
      behavior: 'smooth' 
});  
  this.PageProperties.pageNumber--;
  if(this.PageProperties.pageNumber<0){
  this.PageProperties.pageNumber=0;
  return;
  }
  this.ChangePage.emit(this.PageProperties)
  var num= this.PageProperties.pageNumber+1;
  this.activeClass(num);
  document.querySelector(`#Num${num.toString()}`).classList.add('active');

  }

ngOnDestroy(): void {
  //Called once, before the instance is destroyed.
  //Add 'implements OnDestroy' to the class.
this.sub.unsubscribe();
this.reset();
this.ChangePage.emit(this.PageProperties)
}

activeClass(num){
  var btns = document.querySelectorAll(
    '.active'
  ) as NodeListOf<HTMLInputElement>;
  if (btns.length == 0) {
    // document.querySelector(`#Num${num.toString()}`).classList.add('active');
  }
  else {
    btns.forEach((element) => {
      element.classList.remove('active');
    });
  }
}

}
