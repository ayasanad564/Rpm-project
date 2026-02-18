import { importProvidersFrom, NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { RpmMainComponent } from "./RpmMain.component";
import { LastNewsComponent } from "./last-news/last-news.component";
import { Cars2Component } from "./cars2/cars2.component";
import { ContactUsComponent } from "./contact-us/contact-us.component";
import { AboutUsComponent } from "./about-us/about-us.component";
import { OffersComponent } from "./offers/offers.component";
import { TestComponent } from "./test/test.component";
import { CarDetailsComponent } from "./car-details/car-details.component";
import { AuthGuard } from "../shared/auth.guard";
import { TermsAndConditionsComponent } from "./terms-and-conditions/terms-and-conditions.component";
import { ArticleComponent } from "./article/article.component";

const routes:Routes=[
{
  path:'',
  component:RpmMainComponent,
  children:[{path:'home',
    loadComponent: () => import('./new-home/new-home.component').then((m) => m.NewHomeComponent),
  },
  {
    path:'lastNews',
    component:LastNewsComponent
  },
  {
    path:'article',
    component:ArticleComponent
  },
  {
path:'cars',
loadComponent: () => import('./cars2/cars2.component').then((m) => m.Cars2Component),
  },
  {
    path:'ContactUs',component:ContactUsComponent
  },
  {
    path:'AboutUs',component:AboutUsComponent
  },
  {
    path:'offers', component:OffersComponent
  },
  {
    path:'Test',component:TestComponent
  },
  {
    path:'CarDetails/:carId' ,component:CarDetailsComponent
  },
  {
    path:'CarDetails',component:CarDetailsComponent
  },
  {
    path:'TermsAndConditions',component:TermsAndConditionsComponent
  },
  {path:'ReservationView',
    loadComponent: () => import('./view-reservation/view-reservation.component').then((m) => m.ViewReservationComponent),
  },
  {path:'Competition',
    loadComponent: () => import('./competitions/competitions.component').then((m) => m.CompetitionsComponent),
  },
  
  {path:'Winners',
    loadComponent: () => import('../shared/winners/winners.component').then((m) => m.WinnersComponent),
  },
  {
path:'social',
loadComponent:()=>import('../RpmMain/social-competition-follow-us/social-competition-follow-us.component').then((m)=>m.SocialCompetitionFollowUsComponent)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  }
]
}

]


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RpmMainRoutingModule { }
