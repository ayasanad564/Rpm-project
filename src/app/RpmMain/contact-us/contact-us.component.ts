import { ChangeDetectorRef, Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { IContactUs } from 'src/app/interface/web-site-config/icontact-us';
import { LoaderService } from 'src/app/service/global/LoaderService.service';
import { WebSiteService } from 'src/app/service/webSite/webSite.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss']
})
export class ContactUsComponent {
  checkLang=true;
  constructor(public webSiteService:WebSiteService,
    public ngx: LoaderService,
    public cd:ChangeDetectorRef,
    public translate: TranslateService,

    ){

  }
ngOnInit(): void {
 this. reset();
    
 if (localStorage.getItem('Lang') == 'en') {
  this.checkLang=true;
  }
  else { this.checkLang=false;}
}

  reset() {
    this.webSiteService.iContactUs = {
        phone: '',
        comment: '',
        contactUsId: 0,
        updateNews: false,
        email: '',
        name: '',
      };
    }



    onSubmit(form) {
      var isInvalid = form.invalid;
      if (isInvalid) {
        Swal.fire({
          icon: 'error',
          title: this.translate.instant('INTERACTIONMESSAGE.FormInvaild'),
        });
        return;
      }

        this.webSiteService.saveContactUs().subscribe((res) => {
          if (res.success) {
            Swal.fire({
              icon: 'success',
              title: this.translate.instant('Your Message Sending Successfully'),
              showConfirmButton: true,
              timer: 2000,
            });
            this.reset();
            form.resetForm();
          } else {
            Swal.fire({
              icon: 'error',
              title: this.translate.instant('Error While Sending Your Message Please Try Again Later .'),
              text: '',
            });
          }
        });
      }

}
