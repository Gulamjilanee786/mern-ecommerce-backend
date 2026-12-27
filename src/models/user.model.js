import mongoose from "mongoose";

// full_name, email, password, role: enum, profile_image, phone

//* user schema
const userSchema = new mongoose.Schema(
  {
    full_name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    profile_image: {
      type: String,
      default: null,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },
  },
  { timestamps: true }
);

//* user model
const user = mongoose.model("user", userSchema);

export default user;