import { Component, ElementRef } from '@angular/core';
import { TranslationService } from './i18n';
import { locale as enLang } from './i18n/vocabs/en';
import { locale as chLang } from './i18n/vocabs/ch';
import { locale as esLang } from './i18n/vocabs/es';
import { locale as jpLang } from './i18n/vocabs/jp';
import { locale as deLang } from './i18n/vocabs/de';
import { locale as frLang } from './i18n/vocabs/fr';
import { locale as arLang } from './i18n/vocabs/ar';
import { CustomerService } from './service/customer/customer.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'PRM';
  textDir='rtl'
  public Elem:ElementRef;
    constructor(private translationService: TranslationService,private customerService:CustomerService) {


      // register translations
      this.translationService.loadTranslations(
        enLang,
        arLang
      );
      try
      {
        this.textDir=localStorage.getItem('textDir');
      }
      catch{

      }
    }


    ngOnInit(): void {
      //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
      //Add 'implements OnInit' to the class.
      this.customerService.autoLogin();
    }
}
