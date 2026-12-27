import mongoose from "mongoose";

export const connectDatabase = (DB_URI) => {
  mongoose
    .connect(DB_URI)
    .then(() => {
      console.log("database connected");
    })
    .catch((error) => {
      console.log("database connection error");
      console.log(error);
    });
};