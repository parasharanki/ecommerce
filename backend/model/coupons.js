import { Schema, model } from "mongoose";

const couponSchema = new Schema({
  code: { type: String, required: true, unique: true },
  discount: { type: Number, required: true },
  discountType: {
    type: String,
    enum: ["percentage", "INR"],
    default: "INR",
  },
  startDate: { type: Date, required: true, set: (val) => new Date(val) },
  expirationDate: { type: Date, required: true, set: (val) => new Date(val) },
  isActive: { type: Boolean, },
});
// Format a Date as dd-mm-yyyy in Indian time
function formatDate(date) {
  if (!date) return date;
  return new Date(date)
    .toLocaleDateString("en-GB", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
    .replace(/\//g, "-");
}

// Dates stay stored as real Dates; they are only formatted when sent as JSON
couponSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.startDate = formatDate(ret.startDate);
    ret.expirationDate = formatDate(ret.expirationDate);
    return ret;
  },
});
export default model("Coupon", couponSchema);
