export interface PropertyFeature {
  icon: string;
  label: string;
  value: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
  role: 'user' | 'admin';
  token?: string;
  isVerified?: boolean;
  verificationStatus?: 'Pending' | 'Approved' | 'Rejected';
}

export interface Agent {
  name: string;
  phone: string;
  email: string;
  avatar: string;
  isVerified?: boolean;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  currency: string;
  location: {
    address: string;
    city: string;
    country: string;
    lat: number;
    lng: number;
  };
  specs: {
    bedrooms: number;
    bathrooms: number;
    area: number; // in sqft or sqm
  };
  features: PropertyFeature[];
  images: string[];
  description: string;
  agent: {
    name: string;
    phone: string;
    email: string;
    avatar: string;
  };
  isFeatured: boolean;
  status: 'Available' | 'Sold' | 'Pending';
  userId?: string | null;
}
