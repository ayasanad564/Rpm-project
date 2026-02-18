import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule, DecimalPipe, IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig, NgOptimizedImage } from '@angular/common';
import { HomeComponent } from './home/home.component';
import { NavbarComponent } from './navbar/navbar.component';
import { RpmMainRoutingModule } from './RpmMain-routing.module';
import { SharedModule } from '../shared/shared.module';
// import { NgImageSliderModule } from 'ng-image-slider';
import { RpmMainComponent } from './RpmMain.component';
import { NgxSpinnerModule } from 'ngx-spinner';
import { LastNewsComponent } from './last-news/last-news.component';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { Cars2Component } from './cars2/cars2.component';
import { FooterComponent } from './footer/footer.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { OffersComponent } from './offers/offers.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { TestComponent } from './test/test.component';
import { CarDetailsComponent } from './car-details/car-details.component';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { TermsAndConditionsComponent } from './terms-and-conditions/terms-and-conditions.component';
import { ArticleComponent } from './article/article.component';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
// import { provideNativeDateAdapter } from '@angular/material/core';
import { OwlDateTimeModule, OwlNativeDateTimeModule } from '@danielmoncada/angular-datetime-picker';



import { register } from 'swiper/element/bundle';
import { SwiperDirective } from '../shared/swiper-directive.directive';
import { NewFooterComponent } from './new-footer/new-footer.component';
register();
@NgModule({
  declarations: [
  // HomeComponent,
  RpmMainComponent,
  // LastNewsComponent,
  FooterComponent,

  ContactUsComponent,
  OffersComponent,
  AboutUsComponent,
  TestComponent,
  CarDetailsComponent,
  TermsAndConditionsComponent,
  SwiperDirective
  // ArticleComponent,
  

  ],
  exports:[],
  imports: [
    OwlNativeDateTimeModule,
    OwlDateTimeModule,
    CommonModule,
    RpmMainRoutingModule,
    SharedModule,
    TranslateModule,
    DecimalPipe,
    FormsModule,
    ReactiveFormsModule,
    NgxSpinnerModule,
    NgMultiSelectDropDownModule,
    // NgImageSliderModule,
    ModalModule.forRoot(),
    NgOptimizedImage,
    MatFormFieldModule,
      MatButtonModule,
     MatInputModule,
     NewFooterComponent,
     MatDatepickerModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
,
  providers:[
  {
    provide: IMAGE_CONFIG,
    useValue: {
  
      placeholderResolution: 40,
      
    }
  },
  {
    provide: IMAGE_LOADER,
    useValue: (config: ImageLoaderConfig) => {
      
      return `${config.src}`;
    },
  },]
})
export class MainModule { }
