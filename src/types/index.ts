export type Gender = "men" | "women" | "children";

export type ClothingCategory =
  | "shirt"
  | "pant"
  | "suit"
  | "kurta"
  | "dress"
  | "blouse"
  | "salwar-kameez"
  | "lehenga"
  | "jacket"
  | "kids-shirt"
  | "kids-frock"
  | "kids-pant"
  | "kids-kurta";

export interface Design {
  id: string;
  name: string;
  category: ClothingCategory;
  gender: Gender;
  image: string;
  description: string;
  fabric: string[];
  price: number;
  popular?: boolean;
}

export interface Measurements {
  // General
  height: string;
  weight: string;

  // Upper body
  chest: string;
  bust: string;
  waist: string;
  hip: string;
  shoulder: string;
  sleeveLength: string;
  armhole: string;
  bicep: string;
  wrist: string;
  neck: string;
  neckDepth: string;

  // Lower body
  inseam: string;
  outseam: string;
  thigh: string;
  knee: string;
  ankle: string;
  crotch: string;

  // Additional
  backLength: string;
  frontLength: string;
  shirtLength: string;

  // Fit preference
  fitPreference: "slim" | "regular" | "loose";
  unit: "cm" | "inches";
}

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
}

export interface OrderDetails {
  design: Design;
  measurements: Partial<Measurements>;
  fabric: string;
  color: string;
  quantity: number;
  specialInstructions: string;
  customer: CustomerDetails;
  deliveryDate?: string;
  totalPrice: number;
}

export interface AIEstimationInput {
  height: string;
  weight: string;
  gender: Gender;
  age: string;
  bodyType: "slim" | "athletic" | "average" | "heavy";
  fitPreference: "slim" | "regular" | "loose";
}

export type AppStep = "home" | "category" | "design" | "measurements" | "order" | "confirmation";
