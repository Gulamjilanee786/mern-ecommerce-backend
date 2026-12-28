import mongoose from "mongoose";

// name , description , image

//* category schema
const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        description: {
            types: String,
            default: null,

        },

        image: {
            type: String,
            default: null,
        },

    },
    { timestamps: true }
);

//* category model
const category = mongoose.model("category", categorySchema);

export default Category;

