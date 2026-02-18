import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { SecurityComponent } from "./security.component";
import { LoginComponent } from "./login/login.component";
import { RegisterComponent } from "./register/register.component";
import { LoginRegisterComponent } from "./login-register/login-register.component";
import { ProfileComponent } from "./profile/profile.component";
import { AuthGuard } from "../shared/auth.guard";
import { PersonalDetailsComponent } from "./personal-details/personal-details.component";
import { LocationComponent } from "./location/location.component";


const routes:Routes=[
  {
    path:'',
    component:SecurityComponent,
    children:[
      {path:'login',
    component:LoginComponent},
    {
      path:'register',
      component:RegisterComponent
    },
    {
      path:'login-register',
      component:LoginRegisterComponent
    }
    ,
    {
      path:"profile",
      component:ProfileComponent,
    canActivate:[AuthGuard],
    children:[
      {
        path:'',
        component:PersonalDetailsComponent
      },
      {
        path:'location',
        component:LocationComponent
      }
    ]
    }
  ]
  }
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SecurityRoutingModule { }