import { Schema, model, models, Types } from "mongoose";
import { ProductCategory } from "@/models/Product";

interface CartItem {
  productId: string;
  productSnapshot: {
    name: string;
    price: number;
    image: string;
    category: ProductCategory;
  };
  quantity: number;
}

export interface ICart {
  user: Types.ObjectId;
  items: CartItem[];
}

const CartSchema = new Schema<ICart>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    items: [
      {
        productId: { type: String, required: true },
        productSnapshot: {
          name: { type: String, required: true },
          price: { type: Number, required: true },
          image: { type: String, required: true },
          category: {
            type: String,
            enum: ["adults", "kids", "teenagers", "youth"],
            required: true,
          },
        },
        quantity: { type: Number, required: true, min: 1, default: 1 },
      },
    ],
  },
  { timestamps: true },
);

export const Cart = models.Cart || model<ICart>("Cart", CartSchema);
