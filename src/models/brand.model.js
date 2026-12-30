import mongoose from "mongoose";

// name , description , image

//* brand schema

const brandSchema = new mongoose.Schema(
  {
    //* name
    name: {
      type: String,
     required: [true,"name is required"],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true,"description is required"],
      default: null,
    },

    logo: {
      type: String,
      required: [true,"logo is required"],
      default: null,
    },
  },
  { timestamps: true },
);

//* brand model
const Brand = mongoose.model("brand", brandSchema);

export default Brand;
