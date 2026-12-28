import User from "../models/user.model.js";

//* register
export const register = async (req, res, next) => {
  try {
    const { full_name, email, password, phone } = req.body;

    if (!full_name) {
      const error = new Error("full name is required");
      error.statusCode = 400;
      error.status = "fail";
      throw error;
    }
    if (!email) {
      const error = new Error("email is required");
      error.statusCode = 400;
      error.status = "fail";
      throw error;
    }

    if (!password) {
      const error = new Error("password is required");
      error.statusCode = 400;
      error.status = "fail";
      throw error;
    }
    //* create user instance
    const user = new User({ full_name, email, phone });

    //todo hash password
    user.password = password;

    //todo upload profile image

    //* save user
    await user.save();

    //* send success response
    res.status(201).json({
      message: "account created",
      data: user,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//* login

//* compare password
const is 


//* get profile

//* change password

//* forgot password