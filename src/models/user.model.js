import mongoose from "mongoose";

// full_name, email, password, role: enum, profile_image, phone

//* user schema
const userSchema = new mongoose.Schema(
  {
    //* full_name
    full_name: {
      type: String,
      required: [true, "full name is required"],
      minLength: 3,
      trim: true,
    },

    //* email
    email: {
      type: String,
      required: [true, "email is required"],
      unique: [true, "user already exists"],
      lowercase: true,
      trim: true,
      match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "invalid email format",
      ],
    },

    // * password
    password: {
      type: String,
      required: [true, "password is required"],
    },

    //* role
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },

    //* profile image
    profile_image: {
      type: String,
      default: null,
    },

    //* phone
    phone: {
      type: String,
      required: true,
      unique: true,
    },
  },
  { timestamps: true },
);

//* user model
const user = mongoose.model("user", userSchema);
export default user;
