import { Schema, model } from "mongoose";

const authSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: { type: String, required: true },
  // newpassword: { type: String ,required:true},
  role: { type: String, enum: ["user", "admin"], default: "user" },
  description: { type: String },
  address: {
    type: String,
  },
  image: {
    type: String,
  },
});

const Auth = model("auth", authSchema);
export default Auth;
