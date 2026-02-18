import { Component, signal ,HostListener} from '@angular/core';

import { NavigationExtras, Router, RouterModule } from '@angular/router';
import { NgxSpinnerModule } from 'ngx-spinner';
import { ICar } from 'src/app/interface/Car-Interface/icar';
import { ICarImage } from 'src/app/interface/Car-Interface/icar-image';
import { ICarSetup } from 'src/app/interface/web-site-config/icar-setup';
import { CarService } from 'src/app/service/car/Car.service';
import { GServices } from 'src/app/service/global/GServices.service';
import { LoaderService } from 'src/app/service/global/LoaderService.service';
import { WebSiteService } from 'src/app/service/webSite/webSite.service';
import Swal from 'sweetalert2';
import $ from 'jquery'; 
import { SharedModule } from 'src/app/shared/shared.module';
import { ArticleComponent } from '../article/article.component';
import { CommonModule, DecimalPipe, NgFor, NgIf, NgOptimizedImage } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { ICarBrand } from 'src/app/interface/Car-Interface/icar-brand';
import { distinctUntilChanged, fromEvent, map, shareReplay, startWith } from 'rxjs';
import { LastNewsComponent } from '../last-news/last-news.component';
import { CompetitionsComponent } from '../competitions/competitions.component';
import { CartComponent } from '../cart/cart.component';
import { Navigation } from 'swiper/modules';
import Swiper from 'swiper';
import type { SwiperOptions } from 'swiper/types';

import { Autoplay } from 'swiper/modules';
import { NewFooterComponent } from "../new-footer/new-footer.component";

Swiper.use([Autoplay, Navigation]);






export interface ImageObject{

  
  image?:string;
  thumbImage?:string;
  alt?:string;
  title?:string,

  order?:number

}
@Component({
  selector: 'app-new-home',
  standalone:true,
  imports: [
    SharedModule,
    LastNewsComponent,
    ArticleComponent,
    RouterModule,
   NgIf,
    DecimalPipe,
    CommonModule,
    CartComponent,
    CompetitionsComponent,
    NgOptimizedImage,
    
],
  templateUrl: './new-home.component.html',
  styleUrls: ['./new-home.component.scss']
})


export class NewHomeComponent   {

showScrollBtn = false;



  
 pauseAutoplay() {
    if (this.swiper && this.swiper.autoplay) {
      this.swiper.autoplay.stop();
      console.log('Autoplay paused');
    }
  }

  // استئناف autoplay
  resumeAutoplay() {
    if (this.swiper && this.swiper.autoplay) {
      this.swiper.autoplay.start();
      console.log('Autoplay resumed');
    }
  }

stopAutoplay() {
  this.swiper?.autoplay?.stop();
}

startAutoplay() {
  this.swiper?.autoplay?.start();
}
onSwiper(swiperInstance: any) {
  setInterval(() => {
    if (this.swiper && this.swiper.autoplay) {
    console.log('Autoplay running?', this.swiper.autoplay.running);
  }
}, 2000);
  console.log('Swiper instance:', this.swiper);
  console.log('Autoplay enabled?',this. swiper.autoplay.running);
  
}
@HostListener('window:scroll')
onScroll() {
  this.showScrollBtn = window.scrollY > 300;
}



 @HostListener('window:resize')
  onResize() {

    if (window.innerWidth < 768 && !this.interval) {

      this.interval = setInterval(() => {
        this.nextImage();
      }, 3000);

    } else if (window.innerWidth >= 768 && this.interval) {

      clearInterval(this.interval);
      this.interval = null;

    }
  }






 
currentIndex = 0;
swiper:any;


   images = [
    'assets/home/banner.webp',
    'assets/images/aboutUs5.webp',
    'assets/images/aboutUs4.webp',
    
  ];
  

  
  countImage:number=1;
  
  
  interval2
  filterLoader=false;
  url1=true;
  url2=true;
  url3=true;
  url4=true;
  interval;
public carArray:ICar[];
checkLang:boolean;
InLighBox:boolean=true;
public readonly windowScroll$ = fromEvent(window, 'scroll').pipe(map(x => window.scrollY), startWith(0), distinctUntilChanged(), shareReplay(1));

protected carBrands:ICarBrand[]=[];




constructor(private carService:CarService,
  public gService:GServices,
  private webSiteService:WebSiteService,
  public ngx: LoaderService,private router:Router

) {

}

ngOnDestroy() {
  if (this.interval) {
    clearInterval(this.interval);
  }
  document.body.classList.remove('dark-page');
  if (this.interval) {
    clearInterval(this.interval);
  }
}

index = 0;
  currentImage = this.images[0];


  
ngOnInit(): void {



    this.onResize(); 
    

if (window.innerWidth < 768) {
    this.interval = setInterval(() => {
      this.nextImage();
    }, 3000);
  }





    document.body.classList.add('dark-page');
     setInterval(() => {
      this.index = (this.index + 1) % this.images.length;
      this.currentImage = this.images[this.index];
    }, 5000);



    

 
this.checkImageExisten('https://www.rpmcar.ae:5002/BOX-Big-Size.webp',1);
this.checkImageExisten('https://www.rpmcar.ae:5002/BOX-Big-Size-02.webp',2);
this.checkImageExisten('https://www.rpmcar.ae:5002/Camp-Screen.webp',3);
 this.checkImageExisten('https://www.rpmcar.ae:5002/Camp-Screen-02.webp',4);






  try{
    this.windowScroll$.subscribe({
      next:(scrollNum)=>{
        var  ele=document.querySelector('.Backup');
        if(scrollNum<200){
          if(ele){
          ele.classList.add('d-none')
          }
        }else {
          if(ele){
          ele.classList.remove('d-none')!;

          }
        }
      }
    })
  }
  catch(ex){

  }
try {
  this.ngx.show();
}catch(ex){
  this.ngx.hide();
}

  if (localStorage.getItem('Lang') == 'en') {
    this.checkLang=true;
    }
    else { this.checkLang=false;}
  this.GetAllBrands();
  this.carArray=[];
  this.GetAll();
  requestAnimationFrame(()=>{
    this.activeImage();
  })


}


 async ngAfterViewInit() {


  if(!this.url1 && !this.url2){
    clearInterval(this.interval2);
    this.interval2= setInterval(()=>{
       this.nextImage();
     },6000)
  }

  //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
  //Add 'implements AfterViewInit' to the class.
 
  if(this.url3&& this.url4){

    $(document).ready(function () {
      let arrCities;
      const img=new Image();
      const img2=new Image();
      let url2=true;
      let url1=true;
      arrCities = ["Amsterdam", "Rome"];
      img.src='https://www.rpmcar.ae:5002/Camp-Screen-02.webp';
       img.onerror= ()=>{
        arrCities=['Amsterdam']
        url1=false
      }
  
    img2.onerror=()=>{
    url2=false
    arrCities=[ "Rome"] ;
  }
  
      const $cont = $(".cont");
      const $slider = $(".slider");
      const $nav = $(".nav");
      const winW = $(window).width();
      const animSpd = 750; // Change also in CSS
      const distOfLetGo = winW * 0.2;
      let curSlide = 1;
      let animation = false;
      let autoScrollVar = true;
      let diff = 0;
  
      // Generating slides
   
      
      // Change number of slides in CSS also
      let numOfCities = arrCities.length;
      let arrCitiesDivided = [];
  
      arrCities.map((city) => {
        let length = city.length;
        let letters = Math.floor(length / 4);
        let exp = new RegExp(".{1," + letters + "}", "g");
  
        arrCitiesDivided.push(city.match(exp));
      });
  
      let generateSlide = function (city) {
        let frag1 = $(document.createDocumentFragment());
        let frag2 = $(document.createDocumentFragment());
        const numSlide = arrCities.indexOf(arrCities[city]) + 1;
        const firstLetter = arrCitiesDivided[city][0].charAt(0);
  
        const $slide = $(`<a target="_blank" href="https://www.rpmcar.it/"><div data-target="${numSlide}" class="slideJq slide--${numSlide}">
                  <div class="slide__darkbg slide--${numSlide}__darkbg"></div>
                  <div class="slide__text-wrapper slide--${numSlide}__text-wrapper"></div>
                </div></a>`);
  
        // const letter = $(`<div class="slide__letter slide--${numSlide}__letter">
        //           ${firstLetter}
        //         </div>`);
  
        for (let i = 0, length = arrCitiesDivided[city].length; i < length; i++) {
          const text = $(`<div class="slide__text slide__text--${i + 1}">
                    ${arrCitiesDivided[city][i]}
                  </div>`);
          frag1.append(text);
        }
  
        const navSlide = $(
          `<li data-target="${numSlide}" class="nav__slide nav__slide--${numSlide}"></li>`
        );
        frag2.append(navSlide);
        $nav.append(frag2);
  
        // $slide.find(`.slide--${numSlide}__text-wrapper`).append(letter).append(frag1);
        $slider.append($slide);
  
        if (arrCities[city].length <= 3) {
          $(".slide--" + numSlide)
            .find(".slide__text")
            .css("font-size", "12vw");
        }
      };
  
      for (let i = 0, length = numOfCities; i < length; i++) {
        generateSlide(i);
      }
  
      $(".nav__slide--1").addClass("nav-active");
  
      // Navigation
      function bullets(dir) {
        $(".nav__slide--" + curSlide).removeClass("nav-active");
        $(".nav__slide--" + dir).addClass("nav-active");
      }
  
      function timeout() {
        animation = false;
      }
  
      function pagination(direction) {
        animation = true;
        diff = 0;
        $slider.addClass("animation");
        $slider.css({
          transform: "translate3d(-" + (curSlide - direction) * 100 + "%, 0, 0)"
        });
  
        $slider.find(".slide__darkbg").css({
          transform: "translate3d(" + (curSlide - direction) * 50 + "%, 0, 0)"
        });
  
        $slider.find(".slide__letter").css({
          transform: "translate3d(0, 0, 0)"
        });
  
        $slider.find(".slide__text").css({
          transform: "translate3d(0, 0, 0)"
        });
      }
  
      function navigateRight() {
        if (!autoScrollVar) return;
        if (curSlide >= numOfCities) return;
        pagination(0);
        setTimeout(timeout, animSpd);
        bullets(curSlide + 1);
        curSlide++;
      }
  
      function navigateLeft() {
        if (curSlide <= 1) return;
        pagination(2);
        setTimeout(timeout, animSpd);
        bullets(curSlide - 1);
        curSlide--;
      }
  
      function toDefault() {
        pagination(1);
        setTimeout(timeout, animSpd);
      }
  
      // Events
      $(document).on("mousedown touchstart", ".slideJq", function (e:any) {
        if (animation) return;
        let target = +$(this).attr("data-target");
        let startX = e.pageX || e.originalEvent.touches[0].pageX;
        $slider.removeClass("animation");
  
        $(document).on("mousemove touchmove", function (e:any) {
          let x = e.pageX || e.originalEvent.touches[0].pageX;
          diff = startX - x;
          if ((target === 1 && diff < 0) || (target === numOfCities && diff > 0))
            return;
  
          $slider.css({
            transform: "translate3d(-" + ((curSlide - 1) * 100 + diff / 30) + "%, 0, 0)"
          });
  
          $slider.find(".slide__darkbg").css({
            transform: "translate3d(" + ((curSlide - 1) * 50 + diff / 60) + "%, 0, 0)"
          });
  
          $slider.find(".slide__letter").css({
            transform: "translate3d(" + diff / 60 + "vw, 0, 0)"
          });
  
          $slider.find(".slide__text").css({
            transform: "translate3d(" + diff / 15 + "px, 0, 0)"
          });
        });
      });
  
      $(document).on("mouseup touchend", function (e) {
        $(document).off("mousemove touchmove");
  
        if (animation) return;
  
        if (diff >= distOfLetGo) {
          navigateRight();
        } else if (diff <= -distOfLetGo) {
          navigateLeft();
        } else {
          toDefault();
        }
      });
  
      $(document).on("click", ".nav__slide:not(.nav-active)", function () {
        let target = +$(this).attr("data-target");
        bullets(target);
        curSlide = target;
        pagination(1);
      });
  
      $(document).on("click", ".side-nav", function () {
        let target = $(this).attr("data-target");
  
        if (target === "right") navigateRight();
        if (target === "left") navigateLeft();
      });
  
      $(document).on("keydown", function (e) {
        if (e.which === 39) navigateRight();
        if (e.which === 37) navigateLeft();
      });
  
      $(document).on("mousewheel DOMMouseScroll",  (e:any)=> {
        if (animation) return;
        let delta = e.originalEvent.wheelDelta;
  
        if (delta > 0 || e.originalEvent.detail < 0) navigateLeft();
        if (delta < 0 || e.originalEvent.detail > 0) navigateRight();
      });
    });
  }
 

  
}




GetAll(){
this.ngx.show();
this.filterLoader=true;

this.webSiteService.GetGenralSetup().subscribe({
  next:(res)=>{
   let Genralsetup =res.result as ICarSetup[];
   this.carService.getall(100,(GServices.CurrentCurrency )).subscribe({
    next:(result)=>{
      if(result.success){
        this.carArray=result.result;
        if(Genralsetup[0].noOfShowingCars){
       this.carArray= this.carArray.slice(0,Genralsetup[0].noOfShowingCars);
        }
        // this.carArray.forEach(element => {
        //     this.imageObject.push(this.SetImagesArray(element.carImage!));
        // });
  // console.log(      this.carArray);
this.filterLoader=false;
       
      }else{
        this.ngx.hide();
this.filterLoader=false;

        Swal.fire({
          icon:"warning",
        title:"هناك خطأ ما فى الحصول على البيانات من فضلك تحدث مع الدعم الفنى"
        })

      }
    },error:(err)=> {
this.filterLoader=false;
      this.ngx.hide();
        Swal.fire({
          icon:'error',
          title:err.message.toString()
        })
    },
  })

  this.ngx.hide();
 },error:(err)=>{
    this.ngx.hide();
this.filterLoader=false;

    Swal.fire({
      icon:'error',
      title:err.message.toString()
    })
  }

});



}

SetImagesArray(carImages:ICarImage[]):ImageObject[]{
  try{
    const MyArray= new Array<ImageObject>;
    if(carImages.length >0){
      carImages.forEach(element => {
        MyArray.push({
          image:`${this.gService.SrcApi + element.imageUrl!}`,
          order:element.carImageId,
          alt:'Image Not Found',
          thumbImage:`${this.gService.SrcApi + element.imageUrl!}`,
        })
      });
    } else{
      MyArray.push({
        image:`/assets/home/Defaultimg.png`,
        alt:'Image Not Found',
        thumbImage:`/assets/home/Defaultimg.png`,
      })

    }


    return MyArray;

  }
catch(ex){}
}

public imageObject: ImageObject[][]=[];

OnClickImage(event){
this.InLighBox=false;
}
OnCloseImage(event){
  this.InLighBox=true;
}
onBoogking(car){
  const navigationExtras: NavigationExtras = {state:{Car:car}};
  this.router.navigate(['/CarDetails/'+car.carId],navigationExtras)
}

GetAllCars(){

  this.carService.getall().subscribe({
    next:(result)=>{
      if(result.success){
        this.carArray.forEach(element => {

            this.imageObject.push(this.SetImagesArray(element.carImage!));
        });
  // console.log(      this.carArray);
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
  })

}

sliderImage(){
document.querySelectorAll('.carousel-item.active').forEach(
a=>{


}
)
}


nextImage(){
  this.currentIndex = (this.currentIndex + 1) % this.images.length;
  this.currentImage = this.images[this.currentIndex];
}

perviousImage() {
  this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  this.currentImage = this.images[this.currentIndex];
}

ResetImageActive(){
  document.
  querySelectorAll('.home.carousel-item.active')
  .forEach(a=>{a.classList.remove('active');});
 var el= document.querySelectorAll('.carousel-item.Left')
 if(el){
  el.forEach((a)=>{
a.classList.remove('Left')
  })
 }

}
activeImage(isRight?){
var ele=  document.getElementById(`Slide${this.countImage}`);
if(ele){
ele.  classList.add('active');
}

  if(isRight){
    debugger
    // document.getElementById(`Slide${this.countImage}`).classList.add('active')
  }else{

var rl2=    document.getElementById(`Slide${this.countImage}`);
if(rl2){
  rl2.classList.add('Left')

}

  }



}
swipeLeftEvent($e){
this.nextImage();

}

swipRight(ev){
  this.perviousImage();
}



onHover(){
clearInterval(this.interval);
}




GetAllBrands(){
  this.carService.GetAllBrands().subscribe({
    next:(res)=>{
      if(res.success){

        this.carBrands = res.result;
         const minSlides = 5; 
        if (this.carBrands.length < minSlides) {
          const repeatTimes = Math.ceil(minSlides / this.carBrands.length);
          this.carBrands = Array.from({ length: repeatTimes }, () => this.carBrands).flat();
        }

        console.log('Brands Loaded:', this.carBrands.length);

       setTimeout(() => {
          this.initSwiper();
        }, 0);
      }
    }
  })
}


ScrollUp(){
  window.scroll({ 
    top: 0, 
    left: 0, 
    behavior: 'smooth' 
});   
}

OnFilterBrand(brandId){
  const navigationExtras: NavigationExtras = {state: {example:brandId}};
                this.router.navigate(['/cars'],navigationExtras)
}


async checkImageExisten(url,type){
  const img=new Image();
  img.src=url;
 
  if (img.complete) {
   console.log("exist")
   switch (type) {
    case 1:this.url1=true;
    break;
    case 2:this.url2=true;
    break;
    case 3:this.url3=true;
    break
    case 4:this.url4=true
   break
    default:
      break;
   }

  } else {
   img.onload =  () => {
      switch (type) {
        case 1:this.url1=true;
        break;
        case 2:this.url2=true;
        break;
        case 3:this.url3=true;
        break
        case 4:this.url4=true
       break
        default:
          break;
       }
    
    };
    
    img.onerror = () => {
   console.log("not Exsist")
   switch (type) {
    case 1:this.url1=false;
    break;
    case 2:this.url2=false;
    break;
    case 3:this.url3=false;
    break
    case 4:this.url4=false
   break
    default:
      break;
   }
  }
}

}



initSwiper() {
  if (this.swiper) {
    this.swiper.destroy(true, true);
  }

  let slidesToUse = this.carBrands;
  const minSlides = 5;
  if (this.carBrands.length < minSlides) {
    slidesToUse = [...this.carBrands, ...this.carBrands]; 
  }
   setTimeout(() => { 
    this.swiper = new Swiper('.brands-swiper', {
      loop: false,
 spaceBetween: 0,
       autoplay: { delay: 2000, disableOnInteraction: false },
      navigation: { nextEl: '.slider-next', prevEl: '.slider-prev' },
      observer: true,
      observeParents: true,
      breakpoints: {
        0: { slidesPerView: 2 },
        576: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
        992: { slidesPerView: 5 }
      }
    });

    console.log('Swiper Initialized:', this.swiper.slides.length);
  }, 0);


  console.log('Swiper Initialized:', this.swiper.slides.length, 'slides total');
}
}
