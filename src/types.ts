export interface Game {
  id: string;
  title: string;
  thumbnail: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  platform: ('PC' | 'PS5' | 'Xbox' | 'Switch' | 'Mobile')[];
  rating: number;
  category: string;
}

export interface Clip {
  id: string;
  creatorName: string;
  creatorAvatar: string;
  videoUrl: string;
  likes: number;
  comments: number;
  description: string;
  gameTitle: string;
}

export interface Promo {
  id: string;
  gameTitle: string;
  discount: string;
  store: string;
  expiresAt: string;
  imageUrl: string;
}
