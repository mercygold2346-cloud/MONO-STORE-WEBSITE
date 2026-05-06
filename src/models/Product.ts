import { Schema, model, models } from "mongoose";

export type ProductCategory = "adults" | "kids" | "teenagers" | "youth";

export interface IProduct {
  name: string;
  price: number;
  images: string[];
  category: ProductCategory;
  description: string;
  isFeatured: boolean;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    images: {
      type: [String],
      required: true,
      validate: {
        validator: (images: string[]) => Array.isArray(images) && images.length >= 2,
        message: "Each product must include at least 2 images.",
      },
    },
    category: {
      type: String,
      required: true,
      enum: ["adults", "kids", "teenagers", "youth"],
      index: true,
    },
    description: { type: String, required: true },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const Product = models.Product || model<IProduct>("Product", ProductSchema);
