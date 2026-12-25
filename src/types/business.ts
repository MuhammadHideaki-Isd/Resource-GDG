export interface Business {
  id: string;
  name: string;
  businessType: string;
  address: string;
  city: string;
  phone: string;
  rating: number;
  avatarInitials?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
  defaultAlternativePrice: number;
  description: string;
  potentialUses: string[];
}
