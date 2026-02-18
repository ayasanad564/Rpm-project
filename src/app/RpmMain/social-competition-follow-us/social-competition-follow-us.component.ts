import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {MatStepper, MatStepperModule} from '@angular/material/stepper';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, Subscription } from 'rxjs';
import { IResponseTempSocialLogin } from 'src/app/interface/Car-Interface/iVCustomerTemp';
import { ICustomer } from 'src/app/interface/customer/iCustomer';
import { ITokenObj } from 'src/app/interface/customer/tokenObj';
import { LoginRegisterComponent } from 'src/app/Security/login-register/login-register.component';
import { SecurityModule } from 'src/app/Security/security.module';
import { CompetitionService } from 'src/app/service/competition/competition.service';
import { CustomerService } from 'src/app/service/customer/customer.service';
import { SharedModule } from 'src/app/shared/shared.module';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-social-competition-follow-us',
  standalone: true,
  imports: [MatStepperModule,SharedModule,ReactiveFormsModule,CommonModule,SecurityModule,RouterLink],
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
  providers:[  {
    provide: STEPPER_GLOBAL_OPTIONS,
    useValue: { showError: true }
  }],
  templateUrl: './social-competition-follow-us.component.html',
  styleUrl: './social-competition-follow-us.component.scss'
})
export class SocialCompetitionFollowUsComponent {
  countSubmit=0;
  isLinear=true;
  descAr="";
  descEn="";
  competitionId=0;
  SocailForm!:FormGroup;
  isAuthenticated:boolean=false;
  userSub:Subscription
  LoginForm!:FormGroup;
  submitStatus=false;
  currentUser: ITokenObj;
  customerRegReturend:ICustomer={
    customerId:'',
    birthDay:null,
    address:'',
    countryCode:0,
    customerName:'',
    email:'',
    gender:0,
    loginName:'',
    mobile:'',
    mobile1:'',
  
  }

  checkLang:boolean;
loader=false;
constructor(    private route: ActivatedRoute,private formBuilder:FormBuilder,private customerService:CustomerService,private _competitionService:CompetitionService){

}
@ViewChild('stepper') private myStepper: MatStepper;

 ngOnInit() {

  this.LoginForm=this.formBuilder.group({
    isLogin:new FormControl(false,[Validators.requiredTrue])
  })

  this.SocailForm=this.formBuilder.group({
    insta: new FormControl(false, [
      Validators.requiredTrue,
    ]),
    ticktok: new FormControl(false, [
      Validators.requiredTrue,
    ]), 
      snapChat: new FormControl(false, [
      Validators.requiredTrue,
    ]),
    google: new FormControl(true, [
      Validators.requiredTrue,
    ]),
  })
 this.countSubmit=0;
  if (localStorage.getItem('Lang') == 'en') {
    this.checkLang=true;
    }
    else { this.checkLang=false;}
  this.reset();
  this.route.paramMap
  .pipe(map(() => window.history.state))
  .subscribe((res) => {
    if(res.CompId){
      debugger;
      this.competitionId=res.CompId
      this.descAr=res.CompdesAr;
      this.descEn=res.CompdesEn

    }else {
 this.descEn="Follow all social media accounts";
 this.descAr='متابعة جميع حسابات التواصل الاجتماعي';
      Swal.fire({
        icon:'info',
        title:this.checkLang?"Please Select Your Promotion From Promotion Tap First":" من فضلك حدد العرض الترويجي الخاص بك من خانة العرض الترويجي  أولاً"
      })
    }
  
  });
    
  window.scroll({
    behavior:'smooth',
    top:1
  })

  this.customerService.LoginSocailSucessSubject.subscribe({next:(res)=>{

    if(  this.LoginForm.controls!['isLogin']){
      this.LoginForm.controls!['isLogin'].setValue(true);
      if(    this.LoginForm.controls!['isLogin'].value && localStorage.getItem("token") ){
        debugger;

this.submit();
      }
      
    }
  
      }})
  this.userSub = this.customerService.user.subscribe((user) => {
 
    this.isAuthenticated = !!user;
    if(this.isAuthenticated || localStorage.getItem("token")){
      this.currentUser = user;
      if(  this.LoginForm.controls!){
        this.LoginForm.controls!['isLogin'].setValue(true);

      }
 
    }
    // else {
    //   this.LoginForm.controls!['isLogin'].setValue(false);
    // }

  });

  //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
  //Add 'implements OnInit' to the class.
 
}

OpenWebsite(url){
  window.open(url, '_blank').focus();
}
OnRunSignCompAfterSucess(event:IResponseTempSocialLogin){

if(event){
  debugger
  this.reset();
  this._competitionService._InvoiceCompetitionMaster.invoiceCompetitionTransactionsDetails.push({
    competitionsId:this.competitionId
        ,id:0,
        initialBookingAmount:0,
        invoiceCompetitionMasterId:0,
        quantity:1,
        totalPrice:0 ,
      
      });

      if(!this.competitionId||this.competitionId==0){
        // Swal.fire({
        //   icon:'info',
        //   title:this.checkLang?"Select Your Promotion From Promotion Tap First":"حدد العرض الترويجي الخاص بك من خانة العرض الترويجي  أولاً"
        // })
        return;
          }
          this.loader=true;
          
      this._competitionService.CompetitionSocialMedia( this._competitionService._InvoiceCompetitionMaster).subscribe({
        next:(res)=>{

          this.submitStatus=true;
          this.countSubmit=1;
      this.LoginForm.controls!['isLogin'].setValue(true);
          
          this.loader=false;
          this.myStepper.next();
          try{
            this.customerRegReturend=res.result.customer;

          }catch(ex){

          }
       
        },error:(err)=>{
          this.submitStatus=false;
          this.loader=false;
          Swal.fire({
            icon:"error",
            title:this.checkLang?'Something Bad Happen ! Please Try Later':'حدث خطأ ما '
          })
        }
      })
}
}

submit(){
  if(this.SocailForm.invalid){
    Swal.fire({
      icon:'info',
    titleText:this.checkLang?"Please Follow Up All Social Media To Continue":"من فضلك تابع كل ايميلات التواصل الاجتماعى للاستمرار",
      timer:3000
    })
    return;
  }
if(this.countSubmit==1){
return;
}
  if(!this.isAuthenticated){
    Swal.fire({
      icon:'info',
      title:this.checkLang?"Please SignIn To Subscribe":"قم بتسجيل الدخول حتى تتمكن من الاشتراك",
      timer:1000
    })
    return;
  }

  this.reset();
  debugger;
  this._competitionService._InvoiceCompetitionMaster.invoiceCompetitionTransactionsDetails.push({
    competitionsId:this.competitionId
        ,id:0,
        initialBookingAmount:0,
        invoiceCompetitionMasterId:0,
        quantity:1,
        totalPrice:0 ,
      
      });

      if(!this.competitionId||this.competitionId==0){
        // Swal.fire({
        //   icon:'info',
        //   title:this.checkLang?"Select Your Promotion From Promotion Tap First":"حدد العرض الترويجي الخاص بك من خانة العرض الترويجي  أولاً"
        // })
        return;
          }
          this.loader=true;
      this._competitionService.CompetitionSocialMedia( this._competitionService._InvoiceCompetitionMaster).subscribe({
        next:(res)=>{

          this.submitStatus=true;
          this.countSubmit=1;
          try{
            this.customerRegReturend=res.result.customer;

          }catch(ex){

          }
          this.loader=false;
          console.log(res)
        },error:(err)=>{
          this.submitStatus=false;
          this.loader=false;
          Swal.fire({
            icon:"error",
            title:this.checkLang?'Something Bad Happen ! Please Try Later':'حدث خطأ ما '
          })
        }
      })
}
reset(){
  this._competitionService._InvoiceCompetitionMaster={
    custId: '00000000-0000-0000-0000-000000000000',
 customerReference:'',
 invoiceCompetitionMasterId:0,
 invoiceCompetitionTransactionsDetails:[],
 invoiceId:0,
 invoiceTotalPrice:0,
 isDirectPayment:false,
 paymentURL:'',
 recurringId:'',
 userDefinedField:''
  }
}
}
