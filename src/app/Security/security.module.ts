import { CommonModule } from "@angular/common";
import { HTTP_INTERCEPTORS } from "@angular/common/http";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { NgxSpinnerModule } from "ngx-spinner";
import { AppComponent } from "../app.component";
import { InterceptorServices } from "../service/global/Interceptor.service";
import { LoaderComponent } from "../shared/loader/loader.component";
import { LoginComponent } from './login/login.component';
import { SharedModule } from "../shared/shared.module";
import { SecurityRoutingModule } from "./security.routing";
import { SecurityComponent } from "./security.component";
import { RegisterComponent } from './register/register.component';
import { NgxIntlTelInputModule } from "ngx-intl-tel-input";
import { LoginRegisterComponent } from './login-register/login-register.component';
import { ProfileComponent } from './profile/profile.component';
import { PersonalDetailsComponent } from './personal-details/personal-details.component';


@NgModule({
  declarations: [
    LoginComponent,SecurityComponent, RegisterComponent, LoginRegisterComponent, ProfileComponent, PersonalDetailsComponent,

    
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgxSpinnerModule,
    SharedModule,
    TranslateModule,
    SecurityRoutingModule,
    NgxIntlTelInputModule,
  ],
  exports:[
    SecurityComponent, RegisterComponent, LoginRegisterComponent, 
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS, useClass: InterceptorServices, multi:true
    }
  ],
  bootstrap: [AppComponent],
})
export class SecurityModule { }
