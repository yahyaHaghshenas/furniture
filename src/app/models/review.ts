export interface Review {
  _id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  photos: string[];
  videos: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ReviewSummary {
  productId: string;
  avgRating: number;
  count: number;
}
