import { HttpClient } from '@angular/common/http';
import { ApplicationRef, ChangeDetectorRef, Component, Output, TemplateRef, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RoutesRecognized } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { CountryISO, SearchCountryField } from 'ngx-intl-tel-input';
import { NgxSpinnerService } from 'ngx-spinner';
import { filter, map, pairwise, tap } from 'rxjs';
import { ITokenObj } from 'src/app/interface/customer/tokenObj';
import { CustomerService } from 'src/app/service/customer/customer.service';
import { GServices } from 'src/app/service/global/GServices.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  modalRef: BsModalRef;
  perviousLink="";
  trueLogin = false;
  @ViewChild('ForgetPass') template: TemplateRef<any>;
  selectedCountry="UnitedArabEmirates";

  forgetForm=new FormGroup({
    mobile: new FormControl(null, [Validators.required]),
  });


  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
  });
  BranchCode: any;
  YEars: any;
  getBranch: any;
  getYears: any;
  rememberMe: boolean;
  SearchCountryField = SearchCountryField;

  CountryISO = CountryISO;
  preferredCountries: CountryISO[] = [CountryISO.UnitedArabEmirates];
  
  constructor(
    private _http: HttpClient,
    public customerService: CustomerService,
    private router: Router,
    private cd: ChangeDetectorRef,
    private spinner: NgxSpinnerService,
    private globals: GServices,
    private appRef: ApplicationRef,
    private modalService: BsModalService,
    private route: ActivatedRoute,
  ) {
    this.customerService.iCustomerLogin = {
      password: '',
      username: '',
    };
  }

  get email() {
    return this.loginForm.get('email');
  }
  get password() {
    return this.loginForm.get('password');
  }
  onRememberMeChange() {
    this.rememberMe = !this.rememberMe;
    console.log('Remember me changed to ' + this.rememberMe);
  }
get mobile(){
  return this.forgetForm.get('mobile');
}


  login(loginForm: FormGroup) {

  if (this.loginForm.valid) {
      this.spinner.show();
      try{
        this.customerService.Login().pipe(tap(data=>{

          if(data.success && data.result){
            this.customerService.user.next(data.result);
            localStorage.setItem('userData',JSON.stringify(data.result))

          }

        })).subscribe((data) => {
          if(data.success){
            if (data.result === null) {
              alert('invaild user name or Password');
             
            } else {
              this.trueLogin = true;
              localStorage.setItem('token', data.result.keycust);
              // this.globals.httpOptions.headers = this.globals.httpOptions.headers.set("Authorization", `Bearer ${data.result.xToken}`)
              localStorage.setItem('customerName', data.result.customerName);
              localStorage.setItem('email', data.result.email);
              localStorage.setItem('name', data.result.address);
              localStorage.setItem('Lang', 'ar');
              localStorage.setItem('textDir', 'rtl');
              localStorage.setItem("passUserName", data.result.loginName);
              localStorage.removeItem("fromForgotPassword");
            this.cd.detectChanges();
              Swal.fire({
                icon:'success',
                title:"login Successfully"
              })
              var isExist=this.perviousLink.includes("CarDetails");
              var isSocail=this.router.url.includes("social");
          
              if(isExist){
                this.router.navigate([this.perviousLink])
              }else if(isSocail) {
                
// Swal.fire({
//   icon:"success",
//   title:"You Move For Next Step"
// })
this.customerService.LoginSocailSucessSubject.next(true);
              }
              
else{
  this.router.navigate(['/home'])

}
              // localStorage.setItem('user', JSON.stringify(data.result.user));
              // this.customerService.
              // this.router.navigateByUrl("/CHome");
              this.cd.detectChanges();
            }
          }
          else {
            Swal.fire({
              icon:'error',
              title:"Unknow Error"
            })
  this.spinner.hide();

          }
  this.spinner.hide();
        });
      }catch(ex){
        this.spinner.hide();
Swal.fire({
  icon:'error',
  title:"Something Error"
})
      }
    }
  }

  getControls(name: string) {
    return (this.forgetForm.get(name) as FormArray).controls;
  }
  resetPassword() {


    if (this.email.value) {
      localStorage.setItem("passUserName", this.email.value);
      localStorage.removeItem("fromForgotPassword");
      this.router.navigate(["auth/UpdatePassword"]);
    } else {
      alert("you must enter username or email.");
    }
  }

  forgotPassword() {
    // Swal.fire({
    //   iconHtml:'<img src="/assets/home/RPM-LOGO-GREY.webp" width=100 height=100>',
    //   title:'This Feature Will Coming Soon 😊',
    //   customClass: {
    //     icon: 'border-0',
    //   }
    // })
    // return

    // this.router.navigate(["auth/forgot-password"]);

    this.modalRef = this.modalService.show(this.template);


  }
hide(){
  this.modalRef.hide();
}

ngOnInit(): void {
  //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
  //Add 'implements OnInit' to the class.
  this.route.paramMap
  .pipe(map(() => window.history.state))
  .subscribe((res) => {
    if(res.currentData){
      this.perviousLink=res.currentData;
      window.history.replaceState(null,null);
    }
  });
}
OnSubmit(){
     Swal.fire({
      iconHtml:'<img src="/assets/home/RPM-LOGO-GREY.webp" width=100 height=100>',
      title:'This Feature Will Coming Soon 😊',
      customClass: {
        icon: 'border-0',
      }
    })
    return
var PhoneNumber=this.forgetForm.get('mobile').value.e164Number;
if(PhoneNumber){
  this.customerService.sendResetCode(PhoneNumber).subscribe({
    next:(res)=>{
    }
})}

}


}

