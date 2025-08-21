import { Component } from '@angular/core';
import { BestsellerCardComponent } from "./bestseller-card/bestseller-card.component";

@Component({
  selector: 'best-seller',
  imports: [BestsellerCardComponent],
  templateUrl: './best-seller.component.html',
  styleUrl: './best-seller.component.css',
})
export class BestSellerComponent { }
