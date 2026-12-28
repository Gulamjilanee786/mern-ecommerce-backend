import CustomError from "../middlewares/errorHandler.middleware.js";
import User from "../models/user.model.js";
import { comparePassword, hashPassword } from "../utils/bcrypt.util.js";

//* register
export const register = async (req, res, next) => {
  try {
    const { full_name, email, password, phone } = req.body;

    if (!full_name) {
      //   const error = new Error("full name is required");
      //   error.statusCode = 400;
      //   error.status = "fail";
      //   throw error;
      throw new CustomError("full name is required", 400);
    }
    if (!email) {
      throw new CustomError("email is required", 400);
    }

    if (!password) {
      throw new CustomError("password is required", 400);
    }

    //* create user instance
    const user = new User({ full_name, email, phone });

    //* hash password
    const hash = await hashPassword(password);
    user.password = hash;

    //todo upload profile image

    //* save user
    await user.save();

    const { password: _, ...rest } = user.toObject();

    //* send success response
    res.status(201).json({
      message: "account created",
      data: rest,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//* login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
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

    const user = await User.findOne({ email: email });

    if (!user) {
      const error = new Error("invalid email or password");
      error.statusCode = 400;
      error.status = "fail";
      throw error;
    }

    //* compare password
    const isPassMatch = await comparePassword(password, user.password);

    if (!isPassMatch) {
      const error = new Error("invalid email or password");
      error.statusCode = 400;
      error.status = "fail";
      throw error;
    }

    //todo: generate jwt token

    const { password: _, ...rest } = user.toObject();

    //* send success response
    res.status(201).json({
      message: "login successful",
      data: rest,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//* get profile
export const getProfile = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findOne({ _id: id });
    if (!user) {
      const error = new Error("profile not found");
      error.statusCode = 404;
      error.status = "fail";
      throw error;
    }

    const { password, ...rest } = user.toObject();

    res.status(200).json({
      message: "profile fetched",
      data: rest,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//* change password

//* forgot password