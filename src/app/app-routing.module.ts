import { IMAGE_CONFIG, IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [ {
  path: '',
  loadChildren: () =>
    import('./RpmMain/RpmMain.module').then((m) => m.MainModule),
},
{
  path: 'security',
  loadChildren: () =>
    import('./Security/security.module').then((m) => m.SecurityModule),
},
{
  path: '',
  redirectTo: '/home',
  pathMatch: 'full',
},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
 
})
export class AppRoutingModule { }

