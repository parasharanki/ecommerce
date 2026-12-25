import { Schema, model } from "mongoose";

const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: { type: String, required: true },
  description: { type: String },
  address: {
    type: String,
  },
  image: {
    type: String,
  },
});

const User = model("user", userSchema);
export default User;
