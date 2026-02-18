import { CommonModule, DatePipe, NgFor, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { map } from 'rxjs';
import { IArticle } from 'src/app/interface/web-site-config/iarticle';
import { ILastSiteNews } from 'src/app/interface/web-site-config/ilast-site-news';
import { GServices } from 'src/app/service/global/GServices.service';
import { LoaderService } from 'src/app/service/global/LoaderService.service';
import { WebSiteService } from 'src/app/service/webSite/webSite.service';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-article',
  standalone:true,
  imports:[SharedModule,NgFor,NgIf,DatePipe,CommonModule],
  templateUrl: './article.component.html',
  styleUrls: ['./article.component.scss']
})
export class ArticleComponent {
  @Input() isFromOutSide=false;
  colorClass:{id:number,color:string}[]=[];
  showHeaderTitle:boolean=true;
  checkLang=true;
articleArray:IArticle[];
ngAfterViewInit(): void {
  //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
  //Add 'implements AfterViewInit' to the class.
  
    window.scroll({ 
      top: 0, 
      left: 0, 
      behavior: 'smooth' 
});   
  

}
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
  this.getAllArticle();
  this.chooseRandomCssClass();
  }

  getAllArticle(){
    this.ngx.show();
  this.webSiteService.getAllArticle().pipe(map(res=>{
    if(res.success){
      if(this.isFromOutSide){
        res.result=(res.result as IArticle[]).slice(0,3).reverse();

      }else{
        res.result=(res.result as IArticle[]).reverse();

      }
    return res
    }
  })).subscribe({
    next:(res)=>{
      if(res.success){
        this.articleArray= res.result.map((b,index)=>{b['color']=this.chooseRandomCssClass(index%2==0)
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
