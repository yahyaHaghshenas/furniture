import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.component.html',
  styleUrl: './star-rating.component.css'
})
export class StarRatingComponent {
  @Input() rating = 0;
  @Input() count?: number;
  @Input() readonly = true;
  @Output() ratingChange = new EventEmitter<number>();

  stars = [1, 2, 3, 4, 5];

  get fillPercent(): number {
    return Math.max(0, Math.min(5, this.rating)) / 5 * 100;
  }

  setRating(value: number): void {
    if (this.readonly) {
      return;
    }
    this.rating = value;
    this.ratingChange.emit(value);
  }
}
