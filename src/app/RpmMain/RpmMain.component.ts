import { Component } from "@angular/core";
import { Subscription, distinctUntilChanged, fromEvent, map, shareReplay, startWith } from "rxjs";
import { ICompany } from "../interface/web-site-config/icompany";
import { WebSiteService } from "../service/webSite/webSite.service";
import { LoaderService } from "../service/global/LoaderService.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-RpmMain',
  templateUrl: './RpmMain.component.html',
  styleUrls: ['./RpmMain.component.scss']
})
export class RpmMainComponent  {
  public readonly windowScroll$ = fromEvent(window, 'scroll').pipe(map(x => window.scrollY), startWith(0), distinctUntilChanged(), shareReplay(1));
  iCompany:ICompany;
  Sub:Subscription;
  isCompetition=false;
  scrollerSub:Subscription;
  constructor(private webSiteService:WebSiteService,
    private router:Router,
    public ngx: LoaderService,) { }

  ngOnInit(): void {
   
    this. reset();
    this.GetAll();

  }
  ngDoCheck(): void {
    //Called every time that the input properties of a component or a directive are checked. Use it to extend change detection by performing a custom check.
    //Add 'implements DoCheck' to the class.
    this.isCompetition= this.router.url.includes('Competition');
    
  }
  ngAfterViewChecked(): void {

  }
  ngAfterViewInit(): void {
    try{
      this.windowScroll$.subscribe({
        next:(scrollNum)=>{
          var  ele=document.querySelector('.floating_btn');
          if(scrollNum<80){
            if(ele){
            ele.classList.remove('fly-icon')
            }
          }else {
            if(ele){
            ele.classList.add('fly-icon')!;

            }
          }
        }
      })
    }
    catch(ex){

    }

}

reset() {
  this.iCompany = {
    companyId:0,
    commercialRegistration:'',
    companyAraName:'',
    companyLatName:'',
    facebookUrl:'',
    iBranch:[],
    instagramUrl:'',
    snapchatUrl:'',
    taxFileNumber:'',
    taxRegistration:'',
    whatsappNo:''
    };
  }


  GetAll(){
    this.ngx.show();
    this.Sub=this.webSiteService.GetAllCompany().subscribe({
    next:(res)=>{
      if(res.success){
        this.iCompany=res.result[0];
      }
      this.ngx.hide();
    },error:(error)=>{
      this.ngx.hide();
    }
  })

  }

  ngOnDestroy(): void {
    this.Sub.unsubscribe();
    if( this. scrollerSub){
      this. scrollerSub.unsubscribe();

    }
  }
}