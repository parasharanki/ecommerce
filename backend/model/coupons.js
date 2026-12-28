import { Schema, model } from "mongoose";

const couponSchema = new Schema({
  code: { type: String, required: true, unique: true },
  discount: { type: Number, required: true },
  startDate: { type: Date, required: true },
  expirationDate: { type: Date, required: true },
  minOrderValue:{type: Number, required:true},
  maxDiscountAmount:{type: Number,required:true},
  isActive: { type: Boolean , default:true},
});

const Coupon = model("Coupon", couponSchema);
  export default Coupon;
