import { formatDate } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, LOCALE_ID } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CountryISO, SearchCountryField } from 'ngx-intl-tel-input';
import { NgxSpinnerService } from 'ngx-spinner';
import { Subscription } from 'rxjs';
import { ITokenObj } from 'src/app/interface/customer/tokenObj';
import { CustomerService } from 'src/app/service/customer/customer.service';
import { GServices } from 'src/app/service/global/GServices.service';
import Swal from 'sweetalert2';
class CustomDate{
  Day:number
  Month:number
  Year:number
  constructor(day:number,month:number,year:number,){
  this.Day=day;
  this.Month=month;
  this.Year=year
  }

  GetDate(day:number,month:number,year:number){
    if(day&&month&&year){
      var date=new Date();
      date.setFullYear(year,month,day);
      return date;
    }
  }

  setDate(date:Date){
  if(date){
   var fd = date.toLocaleDateString("en-GB", { // you can use undefined as first argument
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })

  return new CustomDate(+date.getDate().toString().padStart(2, "0"),+(date.getMonth() + 1).toString().padStart(2, "0"),date.getFullYear());

  }
  }
}
@Component({
  selector: 'app-personal-details',
  templateUrl: './personal-details.component.html',
  styleUrls: ['./personal-details.component.scss']
})
export class PersonalDetailsComponent {
  editInfo: boolean = false;
  changePass: boolean = false;
  userSub:Subscription;
  customDate:CustomDate
  currentUser:ITokenObj;
  title = "";
  SearchCountryField = SearchCountryField;
  CountryISO = CountryISO;
  EditInformationForm: FormGroup;
  checkLang=true;
  isrtl: boolean = false;
constructor(  public globals: GServices,
  private spinner: NgxSpinnerService,
  public customerService: CustomerService,
  private fb: FormBuilder,
  private cd: ChangeDetectorRef,
  @Inject(LOCALE_ID) public locale: string,) {
}

ngOnInit(): void {
  this.reset();
  if (localStorage.getItem('Lang') == 'en') {
    this.checkLang=true;
    }
    else { this.checkLang=false;}
  this.userSub=this.customerService.user.subscribe(
    user=>{
      if(user){
  
        this.currentUser=user;
        this.customerService.vCustomer.loginName=this.currentUser.loginName;
        this.customerService.vCustomer.mobile=this.currentUser.mobile;
        this.customerService.vCustomer.customerName=this.currentUser.customerName;
        this.customerService.vCustomer.customerId=this.currentUser.customerId;
        this.customerService.vCustomer.email=this.currentUser.email;
        this.customerService.vCustomer.imageUrl=localStorage.getItem("customerImagePath");
        var  DateForm=formatDate(this.currentUser.birthDay,'MM/dd/YYYY',this.locale);
        this.customerService.vCustomer.birthDay=new Date(DateForm);
        console.log(this.customerService.vCustomer.birthDay)
        
        // console.log(formatDate(this.currentUser.birthDay,'MM/dd/YYYY',this.locale))
      //   this.customDate=new CustomDate(0,0,0);
      // this.customDate= this.customDate.setDate(new Date(this.currentUser.birthDay));
      }


    }
  )

  // this.customerService.vCustomer = {
  //   : JSON.parse(localStorage.getItem("user")),
  //   password: '',
  //   image: ''
  // };

  this.EditInformationForm = this.fb.group({
    name: [
     this.currentUser.customerName,
      Validators.compose([
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100),
      ]),
    ],
    mobile: [{value :this.customerService.vCustomer.mobile,disabled:true}, Validators.required],
    userName: [{value:this.currentUser.loginName,disabled:true}, Validators.required],
    email:[{value:this.currentUser.email,disabled:true},Validators.compose([Validators.email])],
    birthDay:[ this.customerService.vCustomer.birthDay,Validators.compose([Validators.required])],
    Day:[null],
    Month:[null],
    Year:[null]
  },
  );
  // this.cd.detectChanges();
  // this.cd.markForCheck();  // this.EditInformationForm.controls.mobile.setValue();
}
reset() {
  this.customerService.vCustomer = {
    birthDay:null,
    customerId:'',
    address: '',
    customerName: '',
    email: '',
    gender:null,
    keycust: '',
    loginName: '',
    mobile: '',
    mobile1: '',
    notActive: false,
    password: '',
  };
}

onEditInfo(){
  this.spinner.show()
  //  this.customerService.vCustomer.birthDay=this.customDate.GetDate(this.customDate.Day,this.customDate.Month-1,this.customDate.Year);
   this.customerService.update().subscribe((res) => {
     if(res.success){

       Swal.fire({
         title: 'Success!',
         text: 'Your account information has been updated.',
         icon: 'success',
         confirmButtonText: 'Ok'
       })

       this.spinner.hide();
       this.editInfo = false;
 res.result.keycust=localStorage.getItem('token')
       localStorage.setItem("userData", JSON.stringify(res.result));
       this.customerService.user.next(res.result);
       this.cd.detectChanges();
     }else {
       Swal.fire({
         icon:'error',
         title:'Something error'
       })
       this.spinner.hide();
     }

   });

 }
 onMobileChange(data) {
  this.customerService.vCustomer.mobile = this.f['mobile'].value.e164Number;
}
get f() {
  return this.EditInformationForm.controls;
}

}
