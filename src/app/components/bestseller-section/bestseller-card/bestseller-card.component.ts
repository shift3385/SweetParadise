import { Component, Input } from '@angular/core';
import { StarRatingComponent } from "./star-rating/star-rating.component";

@Component({
  selector: 'bestseller-card',
  imports: [StarRatingComponent],
  templateUrl: './bestseller-card.component.html',
  styleUrl: './bestseller-card.component.css',
})
export class BestsellerCardComponent { 
    @Input() rating: number = 0; 
}
