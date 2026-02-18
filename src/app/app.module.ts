import { NgModule } from '@angular/core';
import { BrowserModule, HammerModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TranslateModule } from '@ngx-translate/core';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { InterceptorServices } from './service/global/Interceptor.service';
import { provideNativeDateAdapter } from '@angular/material/core';
import { FooterComponent } from './RpmMain/footer/footer.component';
import { NewFooterComponent } from './RpmMain/new-footer/new-footer.component';

@NgModule({
  declarations: [
    AppComponent,


    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    TranslateModule.forRoot(),
    CommonModule,
    BrowserAnimationsModule,
    NgOptimizedImage,
    HammerModule,
            



  ],
  providers: [
  
    {
      provide: HTTP_INTERCEPTORS, useClass: InterceptorServices, multi:true
    } ,provideNativeDateAdapter()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
