import { ChangeDetectorRef, Component } from '@angular/core';
import { IBasePage } from 'src/app/interface/global/IBasePage';
import { ICompany } from 'src/app/interface/web-site-config/icompany';
import { IContactUs } from 'src/app/interface/web-site-config/icontact-us';
import { LoaderService } from 'src/app/service/global/LoaderService.service';
import { WebSiteService } from 'src/app/service/webSite/webSite.service';
import Swal from 'sweetalert2';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';



@Component({
  selector: 'app-new-footer',
  standalone: true,
  imports: [
     CommonModule,    
    RouterModule,    
    TranslateModule  
  ],
  templateUrl: './new-footer.component.html',
  styleUrl: './new-footer.component.scss'
})
export class NewFooterComponent {


  iCompany:ICompany;
  checkLang=true;
  public BasePage:IBasePage;

 constructor(
  public router: Router,
  private webSiteService: WebSiteService,
  public ngx: LoaderService,
  public cd: ChangeDetectorRef
) {


  }
ngOnInit(): void {
  if (localStorage.getItem('Lang') == 'en') {
    this.checkLang=true;
    }
    else { this.checkLang=false;}
  this.ResetPage();
 this. reset()

  this.GetAll()
}

GetAll(){
  this.ngx.show();
this.webSiteService.GetAllCompany().subscribe({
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

ResetPage(){
  this.BasePage={
    currentPage:0,
    endPage:0,
    pageSize:0,
    startPage:0,
    totalItems:0,
    totalPages:0
  }
    }

    GooglePlay(){
      Swal.fire({


        imageUrl: '/assets/home/RPM-LOGO-GREY.webp',
        imageWidth: 100,
        imageHeight: 100,
        customClass: {
          icon: 'no-border',
        },
          title:"our app is now in the development stage and a release will be comming soon",

      })
    }
}
