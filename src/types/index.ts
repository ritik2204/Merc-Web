// Product Types
export type ProductType = "jersey" | "hoodie" | "tshirt" | "shorts" | "shoes" | "cap" | "jacket" | "tracksuit";

export interface Product {
  id: string;
  name: string;
  type: ProductType;
  basePrice: number;
  description: string;
  modelUrl: string;
  previewImage: string;
}

// Customization Types
export interface ColorCustomization {
  base: string;
  accent: string;
  gradient?: {
    enabled: boolean;
    angle: number;
    color2: string;
  };
  metallic: number;
  glossy: number;
}

export interface GraphicLayer {
  id: string;
  imageUrl: string;
  position: { x: number; y: number };
  scale: number;
  rotation: number;
  opacity: number;
  flipH: boolean;
  flipV: boolean;
  locked: boolean;
}

export interface TextElement {
  id: string;
  content: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: "thin" | "light" | "normal" | "bold" | "black";
  letterSpacing: number;
  lineHeight: number;
  color: string;
  position: { x: number; y: number };
  rotation: number;
  scale: number;
  stroke?: {
    width: number;
    color: string;
  };
  shadow?: {
    offsetX: number;
    offsetY: number;
    blur: number;
    color: string;
  };
  depth?: number;
  curved?: number;
}

export interface PatternLayer {
  id: string;
  type: "stripes" | "camo" | "geometric" | "gradient" | "club";
  scale: number;
  rotation: number;
  opacity: number;
  tint: {
    color1: string;
    color2: string;
  };
  blendMode: "normal" | "multiply" | "overlay" | "screen";
}

export interface Design {
  id: string;
  userId: string;
  productId: string;
  productType: ProductType;
  colors: ColorCustomization;
  graphics: GraphicLayer[];
  text: TextElement[];
  patterns: PatternLayer[];
  createdAt: Date;
  updatedAt: Date;
  name: string;
  thumbnail?: string;
  isPublic: boolean;
}

// Cart Types
export interface CartItem {
  id: string;
  designId: string;
  design: Design;
  product: Product;
  quantity: number;
  size: string;
  price: number;
  addedAt: Date;
}

export interface Cart {
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
}

// Body Measurement Types
export interface BodyMeasurements {
  height: number;
  chest: number;
  waist: number;
  hips: number;
  shoulders: number;
  arms: number;
  inseam: number;
  neck: number;
  unit: "cm" | "in";
}

export interface SizeRecommendation {
  productType: ProductType;
  recommendedSize: string;
  confidence: number;
  alternatives: string[];
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  measurements?: BodyMeasurements;
  preferences?: {
    favoriteColors: string[];
    favoritePatterns: string[];
    defaultSize: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Order Types
export enum OrderStatus {
  PENDING = "pending",
  PROCESSING = "processing",
  SHIPPED = "shipped",
  DELIVERED = "delivered",
  CANCELLED = "cancelled",
}

export interface OrderItem {
  id: string;
  designId: string;
  productId: string;
  quantity: number;
  size: string;
  price: number;
  customization: Design;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalPrice: number;
  status: OrderStatus;
  shippingAddress: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentMethod: string;
  paymentId: string;
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
  estimatedDelivery?: Date;
}

// 3D Viewer Types
export interface Camera3D {
  position: [number, number, number];
  target: [number, number, number];
  zoom: number;
}

export interface Material3D {
  name: string;
  color: string;
  metallic?: number;
  roughness?: number;
  emissive?: string;
  emissiveIntensity?: number;
}

export interface Light3D {
  type: "directional" | "point" | "ambient";
  position: [number, number, number];
  intensity: number;
  color?: string;
}
