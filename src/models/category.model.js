import mongoose from "mongoose";

// name , description , image

//* category schema
const categorySchema = new mongoose.Schema(
    {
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

        image: {
            type: String,
            required: [true,"image is required"],
            default: null,
        },

    },
    { timestamps: true }
);

//* category model
const Category = mongoose.model("category", categorySchema);

export default Category;

