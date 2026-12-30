import { Schema, model } from "mongoose";

const productSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
  },
  category: {
    type: String,
  },
  description: {
    type: String,
  },
  actualPrice: {
    type: Number,
  },
  discountedPrice: {
    type: Number,
    validate: {
      // Must use a regular `function` (not an arrow function) so `this` refers to the document
      validator: function (value) {
        return value < this.actualPrice;
      },
      message: 'Discount ({VALUE}) cant be greater than the actual price'
    }
  },
  image: {
    type: String,
  },
});

const Product = model("product", productSchema);
export default Product;
