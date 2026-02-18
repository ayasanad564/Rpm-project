import { Component, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-login-register',
  templateUrl: './login-register.component.html',
  styleUrls: ['./login-register.component.scss']
})
export class LoginRegisterComponent implements OnInit{
@Input()isSocial=false;

  step:number=1; //1=login - 2=register
  ngOnInit(): void {
  }

constructor(){

}

  loginBox(){
    this.step=1
  }
  resgisterBox(){
this.step=2;
  }


}
