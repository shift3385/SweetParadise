import { Component, Input } from '@angular/core';

@Component({
  selector: 'star-rating',
  templateUrl: './star-rating.component.html',
  styleUrl: './star-rating.component.css',
})
export class StarRatingComponent {
  @Input() rating: number = 0; // Valor promedio (ej: 3.5)
  @Input() maxStars: number = 5; // Total de estrellas (por defecto 5)

  getStarsArray(): number[] {
    return Array.from({ length: this.maxStars }, (_, i) => i + 1);
  }
}