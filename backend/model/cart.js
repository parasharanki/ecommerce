import { Schema, model, mongoose } from "mongoose";

const cartSchema = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Auth",
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
    },

    quantity: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  },
);

const Cart = model("cart", cartSchema);
export default Cart;
