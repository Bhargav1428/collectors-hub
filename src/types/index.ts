export type Category =
  | "Coins"
  | "Stamps"
  | "Minerals"
  | "Comics"
  | "Cards"
  | "Toys";

export type Condition = "Mint" | "Excellent" | "Good" | "Fair";

export type CollectionType = "Owned" | "Wishlist" | "Selling";

export interface Product {
  id: number;
  title: string;
  category: Category;
  condition: Condition;
  price: number;
  seller: string;
  location: string;
  image: string;
  createdAt: string;
  description: string;
  estimatedValue: number;
}

export interface CommunityPost {
  id: number;
  userName: string;
  userAvatar: string;
  productTitle: string;
  category: Category;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  createdAt: string;
}

export interface CollectionItem extends Product {
  dateAdded: string;
  collection: CollectionType;
}