import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ICustomerAddress } from 'src/app/interface/customer/icustomer-address';
import { CustomerService } from 'src/app/service/customer/customer.service';
import { LoaderService } from 'src/app/service/global/LoaderService.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-location',
  templateUrl: './location.component.html',
  styleUrls: ['./location.component.scss']
})
export class LocationComponent  {
  customerAddressArray:ICustomerAddress[]=[];
  checkLang=true;
constructor(public custService:CustomerService,    public ngx: LoaderService,) {
}
ngOnInit(): void {
  if (localStorage.getItem('Lang') == 'en') {
    this.checkLang=true;
    }
    else { this.checkLang=false;}
  this.reset();
  this.GetAllAdress();
}

reset(){
  this.custService.iCustomerAddress={
    customerId:'00000000-0000-0000-0000-000000000000',
    serial:0,
    address:'',
    addressGPS:''

  }
}


  onSubmit(form){
    var isInvalid = form.invalid;
    if (isInvalid) {
      Swal.fire({
        icon:'error',
        title:'Please Enter Vaild Data'
      })
        return;
      }
var regex = /^https?\:\/\/(www\.)?google\.[a-z]+\/maps\b/g
var IsValid=regex.test(this.custService.iCustomerAddress.addressGPS); // outputs true
if(!IsValid){
Swal.fire({
  icon:'warning',
  title:'please enter vaild location link'
})
return;
}

      this.ngx.show();
this.custService.ADDnewAddress().subscribe(
  {
    next:(res)=>{
      if(res.success){
        Swal.fire({
          icon:'success',
          title:'New Address Added Sucessfully'
        })
        this.GetAllAdress();
        form.resetForm();
        this.reset();

      }else{
        Swal.fire({
          icon:'error',
          title:'Error While Adding New Address'
        })
      }
      this.ngx.hide();
    },error:(err)=>{
      this.ngx.hide();
      Swal.fire({
        icon:'error',
        title:'Error While Adding New Address'
      })
    }
  }
)
  }
  onDeleteAdress(address){
    this.ngx.show();
this.custService.RemoveCustAddress(address.serial).subscribe( {
  next:(res)=>{
    if(res.success){
      Swal.fire({
        icon:'success',
        title:' Address Deleted Sucessfully'
      })
this.GetAllAdress();
    }else{
      Swal.fire({
        icon:'error',
        title:'Error While Deleting New Address'
      })
    }
    this.ngx.hide();
  },error:(err)=>{
    this.ngx.hide();
    Swal.fire({
      icon:'error',
      title:'Error While Deleting New Address'
    })
  }
})
  }

  GetAllAdress(){
    this.ngx.show()
    this.custService.GetAllAdress().subscribe({
      next:(res)=>{
if(res.success){
this.customerAddressArray=res.result;
this.ngx.hide()

}
      },error:(res)=>{
    this.ngx.hide()

      }
    })
  }
}
