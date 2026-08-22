import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Review, ReviewSummary } from '../models/review';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private reviewsUrl = 'http://localhost:3000/api/reviews';
  private uploadsUrl = 'http://localhost:3000/api/uploads';

  constructor(private http: HttpClient) { }

  getReviews(productId: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.reviewsUrl}/${productId}`);
  }

  getSummaries(productIds: string[]): Observable<ReviewSummary[]> {
    if (!productIds.length) {
      return of([]);
    }
    return this.http.get<ReviewSummary[]>(`${this.reviewsUrl}/summary`, {
      params: { productIds: productIds.join(',') },
    });
  }

  uploadMedia(files: File[]): Observable<{ urls: string[] }> {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    return this.http.post<{ urls: string[] }>(this.uploadsUrl, formData);
  }

  submitReview(productId: string, data: { rating: number; comment: string; photos: string[]; videos: string[] }): Observable<Review> {
    return this.http.put<Review>(`${this.reviewsUrl}/${productId}`, data);
  }

  deleteReview(productId: string): Observable<any> {
    return this.http.delete<any>(`${this.reviewsUrl}/${productId}`);
  }
}
