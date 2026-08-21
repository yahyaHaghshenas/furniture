export interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    category?: string;
    sortOrder?: number;
  }

  // size: string;
    // material: string;