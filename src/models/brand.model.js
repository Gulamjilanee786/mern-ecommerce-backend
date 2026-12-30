import { model, Schema } from "mongoose";
// name , description , logo

const brandsSchema = new Schema(
  {
    //name
    name: {
      type: String,
      required: [true, "name is required"],
      minLength: 2,
      trim: true,
    },

    // description
    description: {
      type: String,
      required: [true, "description is required"],
      minLength: 25,
      trim: true,
    },

    // image
    logo: {
      type: String,
      required: [true, "logo is required"],
    },
  },
  { timestamps: true },
);

//*  brand model
const Brands = new model("brand", brandsSchema);
export default Brands;