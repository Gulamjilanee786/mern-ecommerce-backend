import { model, Schema } from "mongoose";
// name , description , image

const categorySchema = new Schema(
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
    image: {
      type: String,
      required: [true, "image is required"],
    },
  },
  { timestamps: true },
);

//*  category model
const Category = new model("category", categorySchema);
export default Category;
