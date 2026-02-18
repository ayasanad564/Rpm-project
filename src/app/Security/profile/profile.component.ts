import { formatDate } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, LOCALE_ID } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SearchCountryField, CountryISO } from 'ngx-intl-tel-input';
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
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})

export class ProfileComponent {
  formFile:string='';
  editInfo: boolean = false;
  changePass: boolean = false;
  userSub:Subscription;
  customDate:CustomDate
  currentUser:ITokenObj;
  checkLang=true;
  title = "";
  SearchCountryField = SearchCountryField;
  CountryISO = CountryISO;
  EditInformationForm: FormGroup;
  isrtl: boolean = false;
  constructor(
      public globals: GServices,
    private spinner: NgxSpinnerService,
    public customerService: CustomerService,
    private fb: FormBuilder,
    private cd: ChangeDetectorRef,
    @Inject(LOCALE_ID) public locale: string,

    ){

  }
  get f() {
    return this.EditInformationForm.controls;
  }

  ngOnInit(): void {
    if (localStorage.getItem('Lang') == 'en') {
      this.checkLang=true;
      }
      else { this.checkLang=false;}
    this.reset();
    this.userSub=this.customerService.user.subscribe(
      user=>{
        if(user){
          this.currentUser=user;
          this.customerService.vCustomer.loginName=this.currentUser.loginName;
          this.customerService.vCustomer.mobile=this.currentUser.mobile;
          this.customerService.vCustomer.customerName=this.currentUser.customerName;
          this.customerService.vCustomer.customerId=this.currentUser.customerId;
          this.customerService.vCustomer.email=this.currentUser.email;

          this.customDate=new CustomDate(0,0,0);
        this.customDate= this.customDate.setDate(new Date(this.currentUser.birthDay));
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
      Day:[null],
      Month:[null],
      Year:[null]
    },
    );
    // this.cd.detectChanges();
    // this.cd.markForCheck();  // this.EditInformationForm.controls.mobile.setValue();
  }

  onEditInfo(){
   this.spinner.show()
    this.customerService.vCustomer.birthDay=this.customDate.GetDate(this.customDate.Day,this.customDate.Month-1,this.customDate.Year);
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

  logout() {
    if (this.isrtl == true) {
      Swal.fire({
        title: 'Are You Sure You Wanna Log Out ?',
        text: "You Will Log Out From Website",
        imageUrl: '/assets/profile/log-out.png',
        imageWidth: 100,
        imageHeight: 100,
        customClass: {
          icon: 'no-border',
        },
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Log Out',
        cancelButtonText: 'Cancel'
      }).then((result) => {
        if (result.isConfirmed) {
          this.customerService.logOut();
            Swal.fire(
              'Loged Out Successfully ',
              'PRM',
              'success'
            )
        }
      })
    }
    else {
      Swal.fire({
        title: 'Are you sure you want to logout?',
        text: "You will be logged out of the system!",
        imageUrl: '/assets/profile/log-out.png',
        imageWidth: 100,
        imageHeight: 100,
        customClass: {
          icon: 'no-border',
        },
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Logout'
      }).then((result) => {
        if (result.isConfirmed) {
          this.customerService.logOut();
        }
      })
    }
  }

  reset() {
    this.customerService.vCustomer = {
      birthDay:new Date(),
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
      imageUrl:''
    };

  }

  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
this.userSub.unsubscribe();
  }

//old
  ResetPassword(){
    Swal.fire({
      title: 'Are You Sure You Want Reset Password',
      text: "We Will Send You Message With New Password through Whatsapp",
      imageUrl: '/assets/home/RPM-LOGO-GREY.webp',
      imageWidth: 100,
      imageHeight: 100,
      customClass: {
        icon: 'no-border',
      },
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Ok'
    }).then((result) => {
      if (result.isConfirmed) {
   this.customerService.resetPassWithWhats(this.currentUser.mobile).subscribe(
    res=>{}
   );
      }
    })
  }

DevolpmentMessage(){

    Swal.fire({
      iconHtml:'<img src="/assets/home/RPM-LOGO-GREY.webp" width=100 height=100>',
      title:'This Feature Will Coming Soon 😊',
      customClass: {
        icon: 'border-0',
      }
    })

}

fileClickButton(img_btn: any) {
  // img_btn.click();
}

onFileChanged(event: any) {
  const file = event.target.files[0];
  const reader = new FileReader();
  if (!file) {
    return;
  }
  var extn = file.type.split('/')[1];
  var size = file.size / 1024 ** 2;
  var valid = ['gif', 'png', 'jpg', 'jpeg','webp'];

  if (size > 10) {
    alert('Image size should not exceed 10MB');
    event.target.value = null;
    return;
  }
  if (!valid.includes(extn)) {
    alert('You must choose the correct extension for images');
    event.target.value = null;
    return;
  }
  this.spinner.show();
  reader.onload = (e: any) => {
    this.customerService.vCustomer.imageUrl=''
    this.formFile= e.target.result.split('base64,')[1]
    this.customerService.updateCustImage(e.target.result.split('base64,')[1]).subscribe(
  {
    next:(res)=>{
      if(res.success){
        Swal.fire({
          icon:'success',
          title:'Image Changed Successfully'
        })
localStorage.setItem('customerImagePath',res.result);
// this.customerService.vCustomer.imageUrl=res.result + '?random+\=' + Math.random();
this.customerService.vCustomer.imageUrl=res.result;

}else {
        Swal.fire({
          icon:'error',title:'Something Bad Happen While Uploading The Image'
        })
      }
      this.spinner.hide();
      event.target.value =''
    },error:(err)=>{
      Swal.fire({
        icon:'error',title:'Something Bad Happen While Uploading The Image'
      })
      this.spinner.hide();
      event.target.value=''
    }
  }
    )
    this.cd.detectChanges();
    event.target.value='';
  };
  reader.readAsDataURL(file);
  this.cd.detectChanges();
}


ngAfterContentChecked(): void {
var user=JSON.parse(localStorage.getItem('userData'))
// this.customerService.vCustomer.imageUrl=user.imageUrl +'?random+\=' + Math.random();;
//  this.customerService.vCustomer.imageUrl=user.imageUrl;


}

}
