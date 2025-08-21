import { Component } from '@angular/core';
import { CardComponent } from "./card/card.component";

@Component({
  selector: 'service-section',
  imports: [CardComponent],
  templateUrl: './service-section.component.html',
  styleUrl: './service-section.component.css',
})
export class ServiceSectionComponent { }
