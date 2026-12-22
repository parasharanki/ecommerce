import { model } from "mongoose";
import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(

  {

    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    isActive: { type: Boolean, default: true },
    
  },
  {timestamps: true}

)

  const Category = model("category", categorySchema);
  export default Category;
  