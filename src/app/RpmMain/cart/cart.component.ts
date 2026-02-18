import { DecimalPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output, TemplateRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { IInvoiceCompetitionMaster } from 'src/app/interface/Competition/IinvoiceCompetitionMaster';
import { CompetitionService } from 'src/app/service/competition/competition.service';
import { GServices } from 'src/app/service/global/GServices.service';
import { LoaderService } from 'src/app/service/global/LoaderService.service';
import { SharedModule } from 'src/app/shared/shared.module';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [SharedModule,DecimalPipe],
  providers:[SharedModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
@Output()  closingEventEmitter= new EventEmitter();
checkLang=true;
modalRef: BsModalRef;
@ViewChild('PaymentMethod') template2: TemplateRef<any>;
  constructor(public _competitionService:CompetitionService,    
     public spinner: LoaderService,
    public gService:GServices,
    private modalService: BsModalService,
    ){}
  @Input()ItemsNumber=0;
  @Input() set check(value){
    debugger;
  console.log(value);
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    if (localStorage.getItem('Lang') == 'en') {
      this.checkLang=true;
      }
      else { this.checkLang=false;}
  }

  @Input()  invoiceCompetitionMaster:IInvoiceCompetitionMaster ={
    custId:'',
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

  
  
  findByItemCode(itemcode){
  
  }
  
  RemoveItemCart(item){
    let deletedItem=this.invoiceCompetitionMaster.invoiceCompetitionTransactionsDetails.findIndex(a=>a.competitionsId==item.competitionsId);
    this.invoiceCompetitionMaster.invoiceCompetitionTransactionsDetails.splice(deletedItem,1)
    this.ItemsNumber=this.invoiceCompetitionMaster.invoiceCompetitionTransactionsDetails.length;
    this.invoiceCompetitionMaster.invoiceTotalPrice=this._competitionService.calacAllTotalPrice(this._competitionService._InvoiceCompetitionMaster.invoiceCompetitionTransactionsDetails)
  }
 
  Onclosing(){
    this.closingEventEmitter.next(0);
  }
  
  save(){
    if( this.invoiceCompetitionMaster.invoiceCompetitionTransactionsDetails.length==0 ) {
      Swal.fire({
        icon:'error',
        title:this.checkLang?'There are no products in the cart.':"لا توجد منتجات بالسلة"
      })
      return;
     }
    
  // this.modalRef=this.modalService.show(this.template2)
  

  //  if(this.invoiceCompetitionMaster.custId=='' || !this.invoiceCompetitionMaster.custId ) {
  //   Swal.fire({
  //     icon:'error',
  //     title:"قم بتسجيل الدخول اولا"
  //   })
  //   return;
  //  }
  
  
    this.spinner.show();
    console.log(this.invoiceCompetitionMaster);
this.spinner.hide()
     
    this._competitionService.CustomerCompetitionSaveInvoice(this.invoiceCompetitionMaster).subscribe({
      next:(res)=>{
        if(res.success){
          window.open(res.result.paymentURL,"_blank")
          Swal.fire({
            icon:'success',title:this.checkLang?'You will now be redirected to pay the value of the vouchers.'
            :"سيتم الان تحويلك لدفع قيمة القسائم"
          })
    this.spinner.hide();
          this.reset();
        }
      },error:(err)=>{
    this.spinner.hide();
        Swal.fire({
          icon:'error',title:this.checkLang?'Something went wrong. Please contact customer service for more details.':' حدث خطأ ما يرجى التواصل مع خدمة عملاء لمزيد من التفاصيل  ' 
        })
      }
    })
    }
  
    reset(){
  
      this.ItemsNumber=0;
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
