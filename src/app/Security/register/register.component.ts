import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CountryISO, SearchCountryField } from 'ngx-intl-tel-input';
import { Subscription } from 'rxjs';
import Swal from 'sweetalert2';
import { ConfirmPasswordValidator } from './confirm-password.validator';
import { CustomerService } from 'src/app/service/customer/customer.service';
import { CustomValidator } from './customVaildators';
import { Genders } from 'src/app/interface/customer/gender.enum';
import { LoaderService } from 'src/app/service/global/LoaderService.service';
import { IResponseTempSocialLogin } from 'src/app/interface/Car-Interface/iVCustomerTemp';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  @Input()isSocial=false;
  @Output() RunSignCompAfterSucess=new EventEmitter<IResponseTempSocialLogin>();
socailSaveRes:IResponseTempSocialLogin={
  msgAr:'',
  msgArEn:'',
  status:0,
  token:''
}
  RegisterForm: FormGroup;
  PhoneCssClass;
  hasError: boolean;
  selectedCountry="UnitedArabEmirates";
  isLoading$ = false;
  cityArray: any;
  checkLang=true;
  countryArrray: any;
  userAgreement = false;
  userAgreementText='';

  private unsubscribe: Subscription[] = []; // Read more: => https://brianflove.com/2016/12/11/anguar-2-unsubscribe-observables/
  constructor(
    public cd: ChangeDetectorRef,
    private fb: FormBuilder,
    private router: Router,
    public customerService: CustomerService,
    private spinner:LoaderService

  ) {

  }

  SearchCountryField = SearchCountryField;

  CountryISO = CountryISO;
  preferredCountries: CountryISO[] = [CountryISO.Qatar];


  ngAfterViewInit() {
  }
  getControls(name: string) {
    return (this.RegisterForm.get(name) as FormArray).controls;
  }
  ngOnInit() {
    if (localStorage.getItem('Lang') == 'en') {
      this.checkLang=true;
      }
      else { this.checkLang=false;}

    this.initForm()
    this.reset();
    this.resetTemp();

  }
  get f() {
    return this.RegisterForm.controls;
  }
  initForm() {
    let passwordValidators: ValidatorFn[] = [Validators.compose([
      Validators.required,
      // 2. check whether the entered password has a number
      CustomValidator.patternValidator(/\d/, { hasNumber: true }),
      // 3. check whether the entered password has upper case letter
      CustomValidator.patternValidator(/[A-Z]/, { hasCapitalCase: true }),
      // 4. check whether the entered password has a lower-case letter
      CustomValidator.patternValidator(/[a-z]/, { hasSmallCase: true }),
      // 5. check whether the entered password has a special character
      CustomValidator.patternValidator(/[*@!#%&()^~{}]+/, { hasSpecialCharacters: true }),
      // 6. Has a minimum length of 8 characters
      Validators.minLength(8)]),
    Validators.maxLength(100),

    ]
    this.RegisterForm = this.fb.group(
      {
        id: [0],
        name: [
          '',
          Validators.compose([
            Validators.required,
            Validators.minLength(3),
            Validators.maxLength(100),
          ]),
        ],

        email: [
          undefined,
          Validators.compose([
            Validators.required,
            Validators.email,
            Validators.minLength(3),
            Validators.maxLength(320), // https://stackoverflow.com/questions/386294/what-is-the-maximum-length-of-a-valid-email-address
          ]),
        ],
        gender: [null],
        country: [
          null
        ],
        city: [null],
        mobile: [null, Validators.compose([Validators.required])],
        birthDay: [null, Validators.compose([Validators.required, Validators.pattern(/^\d{4}\-(0[1-9]|1[012])\-(0[1-9]|[12][0-9]|3[01])$/)]),
        ],
        userName: [null, Validators.required],
        uploadImage: [null],
        address: [''],
        userAgreement: [false],
         password: [
          '',
          passwordValidators
        ],
        cPassword: [
          '',
          passwordValidators
        ],
      },

      {
        validator: ConfirmPasswordValidator.MatchPassword,
      }
    );

  }
  OnSubmit() {
    this.hasError = false;
    var isInvalid = this.RegisterForm.invalid;
    if (isInvalid) {
      Swal.fire({
        icon: 'error',
        title: "Please Enter Vaild Information",
        text: '',
      });
      return;
    }
this.spinner.show();
    this.customerService.vCustomer.mobile = this.f['mobile'].value.e164Number;
    //error while Choose From Gender Enums
    this.customerService.vCustomer.gender=null;
debugger;
    this.customerService.save().subscribe( {
      next:(res)=>{
        if (res.success) {
          Swal.fire({
            icon: 'success',
            title: `Added Successfully!
           `,
            template: res.message,
            showConfirmButton: true,
            timer: 2000
          }

          );
          this.spinner.hide();
          this.RegisterForm.markAsPristine();
          this.RegisterForm.reset();
          this.RegisterForm.markAsUntouched();
          this.RegisterForm.updateValueAndValidity();
          this.cd.detectChanges();

        }
        else {
          this.spinner.hide();
          if(res.message=='0'||res.message=='-1'){
            Swal.fire({
              icon: 'error',
              title: "This User  Already Existent!",
              text: '',
            });
          }


        }
      },error:(err)=>{
        this.spinner.hide();
          Swal.fire({
            icon: 'error',
            title: "Something Error !",
            text: '',
          })
      }
  });

  }

  fileClickButton(img_btn: any) {
    img_btn.click();
  }
  // onFileChanged(event: any) {
  //   const file = event.target.files[0];
  //   const reader = new FileReader();
  //   if (!file) { return; }
  //   var extn = file.type.split('/')[1];
  //   var size = file.size / 1024 ** 2;;
  //   var valid = ["gif", "png", "jpg", "jpeg"];

  //   if (size > 2) {
  //     alert("Image size should not exceed 2MB")
  //     event.target.value = null;
  //     return;
  //   }
  //   if (!valid.includes(extn)) {
  //     alert("You must choose the correct extension for images")
  //     event.target.value = null;
  //     return
  //   }

  //   reader.onload = (e: any) => {
  //     this.customerService.vCustomer!. =
  //       e.target.result.split('base64,')[1];
  //     this.cd.detectChanges();
  //   };
  //   reader.readAsDataURL(file);
  //   this.cd.detectChanges();
  // }
  onChangeCountry(event) {
    if (this.countryArrray) {
      var selectedCountry = this.countryArrray.find(country => country.countryCode == event);
      if(selectedCountry){
        var withoutSpace= selectedCountry.countryName as string;
        this.selectedCountry = withoutSpace.split(" ").join("")
      }
    }


  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
  reset() {
    this.customerService.vCustomer = {
      birthDay: null,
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
  form(){
  }

  SaveTempSocial(){
    if( this.f['mobile'].invalid ||  !this.f['mobile'] ){
      Swal.fire({
        icon:'warning',
        title:this.checkLang ? 'Enter Valid Mobile':'ادخل رقم  هاتف صحيح'
      })
      return
    }
    if( this.f['name'].invalid ){
      Swal.fire({
        icon:'warning',
        title:this.checkLang ? 'Enter Valid Name':'ادخل رقم اسم '
      })
      return
    }
    this.customerService.VCustomerTemp.mobile = this.f['mobile'].value.e164Number;
    this.customerService.VCustomerTemp.customerName=this.f['name'].value;
    this.customerService.SavCustomerSocial().subscribe({
      next:(res)=>{
      this.socailSaveRes=res.result;
      if(this.socailSaveRes.token=="" ||   this.socailSaveRes.status ==400){
      Swal.fire({
        icon:'error',
        title:this.checkLang?this.socailSaveRes.msgArEn :   this.socailSaveRes.msgAr
      })
      } else{
        // Swal.fire({
        //   icon:'success',
        //   title:this.checkLang?this.socailSaveRes.msgArEn : this.socailSaveRes.msgArEn
        // })
        localStorage.setItem('token', this.socailSaveRes.token);
        // this.customerService.LoginSocailSucessSubject.next(true);
        this.RunSignCompAfterSucess.emit(res.result)
      }

      }
    })
   

  }


  resetTemp(){
    this.customerService.VCustomerTemp={
      customerName:'',
      mobile:''
    }
  }
}
