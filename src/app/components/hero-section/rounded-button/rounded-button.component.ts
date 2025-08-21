import { Component, Input } from '@angular/core';

@Component({
  selector: 'rounded-button',
  templateUrl: './rounded-button.component.html',
  styleUrl: './rounded-button.component.css',
})
export class RoundedButtonComponent { 

  @Input() highlight = false;
  @Input() src: string  = '' ;
  @Input() label: string  = '' ;

}
