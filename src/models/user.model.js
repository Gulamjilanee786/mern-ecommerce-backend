import mongoose from "mongoose";

// full_name, email , password, role:enum, profile_image, phone

//* user schema
const userSchema = new mongoose.Schema(
    {
        //
    },
    { timestamps: true},
);

//* model

const user = mongoose.model("user", userSchema);
export default user;