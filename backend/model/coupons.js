import { Schema, model } from "mongoose";

const couponSchema = new Schema({
  code: { type: String, required: true, unique: true },
  discount: { type: Number, required: true },
  minOrderValue: { type: Number,  },
  MaxDiscountValue: { type: Number,},
  startDate: { type: Date, required: true },
  expirationDate: { type: Date, required: true },
  discountType : {type:String },
  isActive: { type: Boolean, default: true },
});

const Coupon = model("Coupon", couponSchema);
  export default Coupon;
