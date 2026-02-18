import { Directive, ElementRef, Input } from '@angular/core';
import FlipDown from "../../../assets/Global/Js/flipdown.js";

@Directive({
  selector: '[appCounterElement]',
  standalone: true
})
export class CounterElementDirective {
@Input()appCounterElement;
@Input()EndDate;
checkLang=true;
flip:FlipDown;
  constructor(el: ElementRef) { }
ngOnInit(): void {
  if (localStorage.getItem('Lang') == 'en') {
    this.checkLang=true;
    }
    else { this.checkLang=false;}
}
  ngAfterContentInit(){
   
    var twoDaysFromNow = (new Date(this.EndDate).getTime() / 1000);
    let headings =this.checkLang? ["Days", "Hours", "Minutes", "Seconds"]:["أيام", "ساعات", "دقائق", "ثوانى"];

  
  this.flip=     new FlipDown(twoDaysFromNow, "registerBy"+this.appCounterElement.toString(),
  {
    headings:headings,

  }).start()
  }
ngOnDestroy(): void {
  //Called once, before the instance is destroyed.
  //Add 'implements OnDestroy' to the class.
  this.flip.Stop();
}
}
