import { NgFor, NgIf, DatePipe, CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map } from 'rxjs';
import { ILastSiteNews } from 'src/app/interface/web-site-config/ilast-site-news';
import { GServices } from 'src/app/service/global/GServices.service';
import { LoaderService } from 'src/app/service/global/LoaderService.service';
import { WebSiteService } from 'src/app/service/webSite/webSite.service';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-last-news',
  standalone:true,
  imports:[SharedModule,NgFor,NgIf,DatePipe,CommonModule],

  templateUrl: './last-news.component.html',
  styleUrls: ['./last-news.component.scss']
})
export class LastNewsComponent {
  colorClass:{id:number,color:string}[]=[];
showHeaderTitle:boolean=true;
checkLang=true;
lastNewsArray:ILastSiteNews[]=[];
constructor(private webSiteService:WebSiteService,
  private router:Router,
   public ngx: LoaderService,
   public gService: GServices,) {
    if(    this.router.url.includes('home')){
    this. showHeaderTitle=false;
    }

  this.colorClass=[
    {
      id:0,color:'red'
    },
    {
      id:1,color:'green'
    },
    {
      id:2,color:'yellow'
    },
    {
      id:3,color:'blue'
    },
    {
      id:4,color:'red'
    },
  ]

}
ngOnInit(): void {
  if (localStorage.getItem('Lang') == 'en') {
    this.checkLang=true;
    }
    else { this.checkLang=false;}
this.getAllLastNews();
this.chooseRandomCssClass();
}

getAllLastNews(){
  this.ngx.show();
this.webSiteService.getAllLastSiteNews().pipe(map(res=>{
  if(res.success){
res.result=(res.result as ILastSiteNews[]).filter(a=>a.active).reverse();
  return res
  }
})).subscribe({
  next:(res)=>{
    if(res.success){
      this.lastNewsArray= res.result.map((b,index)=>{b['color']=this.chooseRandomCssClass(index%2==0)
      return b;
      });
    }
    this.ngx.hide();
  },error:(err)=>{ this.ngx.hide();}
})
}

chooseRandomCssClass(lightOrDark:boolean=false){
var check= lightOrDark ? 'dark':'light' ;
var  randomId = Math.floor(Math.random() * 4);
var color =this.colorClass.find(a=>a.id==randomId);
return check +' '+color.color;

}



}
