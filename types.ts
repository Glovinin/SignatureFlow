import React from 'react';

export type SignatureTemplate =
  | 'professional_card'
  | 'executive_horizontal'
  | 'creative_vertical'
  | 'modern_edge'
  | 'classic_corporate'
  | 'canva_custom';

export interface SignatureData {
  name: string;
  role: string;
  company: string;
  phone: string;
  email: string;
  website: string;
  websiteSecondary?: string;
  address: string;
  logoUrl: string;
  primaryColor: string; // Usada como Accent Color
  textColor: string;
  backgroundColor: string;
  socialLinks: {
    linkedin?: string;
    instagram?: string;
    youtube?: string;
    twitter?: string;
  };
}

export type CanvasItemType = 'text' | 'image' | 'shape';

export interface CanvasElement {
  id: string;
  type: CanvasItemType;
  content: string; // The text content or image URL. For dynamic fields, use keys like {{name}}
  x: number;
  y: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
  field?: keyof SignatureData; // If mapped to a data field
}

export interface AppState {
  data: SignatureData;
  template: SignatureTemplate;
  canvasElements?: CanvasElement[];
}
