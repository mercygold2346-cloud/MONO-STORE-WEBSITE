import { Schema, model, models } from "mongoose";
import { ProductCategory } from "@/models/Product";

export type UserRole = "customer" | "admin";

export interface IUser {
  name: string;
  email: string;
  password?: string;
  ageGroup: ProductCategory;
  phone?: string;
  address?: string;
  role: UserRole;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, default: "" },
    ageGroup: {
      type: String,
      enum: ["adults", "kids", "teenagers", "youth"],
      default: "adults",
      required: true,
    },
    phone: { type: String },
    address: { type: String },
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
  },
  { timestamps: true },
);

export const User = models.User || model<IUser>("User", UserSchema);
