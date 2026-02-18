import { NgModule } from "@angular/core";
import { LoaderComponent } from "./loader/loader.component";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgxSpinnerModule } from "ngx-spinner";
import { AppComponent } from "../app.component";
import { InterceptorServices } from "../service/global/Interceptor.service";
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { NavbarComponent } from "../RpmMain/navbar/navbar.component";
import { RouterModule } from "@angular/router";
import { ModalModule } from "ngx-bootstrap/modal";
import { CustomPagingComponent } from "./custom-paging/custom-paging.component";
import { LocationComponent } from "../Security/location/location.component";
import { CompetitionService } from "../service/competition/competition.service";
import { CurrencyTranslatePipe } from "./currency-translate.pipe";



@NgModule({
  declarations: [
    LoaderComponent,
    NavbarComponent,
    CustomPagingComponent,
LocationComponent,
    CurrencyTranslatePipe
  ],
  imports: [
    CommonModule,
    FormsModule,
    ModalModule.forRoot(),
    ReactiveFormsModule,
    NgxSpinnerModule,
    TranslateModule,
    RouterModule,


  ],
  exports:[

    LoaderComponent, 
     NavbarComponent,
    CustomPagingComponent,
    LocationComponent,
    TranslateModule,
    CurrencyTranslatePipe
  ],
  providers: [
    CompetitionService,
    {
      provide: HTTP_INTERCEPTORS, useClass: InterceptorServices, multi:true
    } 
  ],
  bootstrap: [AppComponent],
})
export class SharedModule { }
