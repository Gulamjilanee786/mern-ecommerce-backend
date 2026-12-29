import mongoose from "mongoose";

// name , description , image

//* brand schema

const brandSchema = new mongoose.Schema(
  {
    //* name
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      default: null,
    },

    image: {
      type: String,
      default: null,
    },
  },
  { timestamps: true },
);

//* brand model
const Brand = mongoose.model("brand", brandSchema);

export default Brand;
