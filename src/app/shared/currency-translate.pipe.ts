import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Currency } from '../interface/global/ICurrency.enum';

@Pipe({
  name: 'currencyTranslate',
})
export class CurrencyTranslatePipe implements PipeTransform {
constructor(public translateService:TranslateService){}
  transform(value: unknown, ...args: unknown[]): unknown {

let currencyName=Currency[localStorage.getItem("currency")] ;
if(!currencyName) currencyName="AED";
value=this.translateService.instant("Currency."+currencyName);
return value;
  }

} 
