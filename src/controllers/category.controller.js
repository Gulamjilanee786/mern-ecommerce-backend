import CustomError from "../middlewares/errorHandler.middleware.js";
import Category from "../models/category.model.js";

//? GET: All categories
export const getAll = async (req, res, next) => {
  try {
    const categories = await Category.find({});

    //* success response
    res.status(200).json({
      message: "all categories fetched successfully",
      data: categories,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//? GET: Category by ID
export const getById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const category = await Category.findOne({ _id: id });

    if (!category) {
      throw new CustomError(`category:${id} not found`, 404);
    }

    //* success response
    res.status(200).json({
      message: `category by id: ${id} fetched successfully`,
      data: category,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//? POST: Create category
export const create = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const file = req.file;

    if (!name) throw new CustomError("name is required", 400);
    if (!description) throw new CustomError("description is required", 400);
    if (!file) throw new CustomError("image is required", 400);

    const category = new Category({
      name,
      description,
    });

    //todo: upload image
    category.image = file.path;

    //* save  category
    await category.save();

    //* success response
    res.status(201).json({
      message: "category created",
      data: category,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//? PUT: Update category
export const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const file = req.file;

    const category = await Category.findOne({
      _id: id,
    });

    if (!category) {
      throw new CustomError(`category:${id} not found`, 404);
    }

    if (name) category.name = name;
    if (description) category.description = description;
    if (file) {
      category.image = file.path;
    }

    //todo: update image

    //* save  category
    await category.save();

    //* success response
    res.status(201).json({
      message: `category:${id} updated`,
      data: category,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//? DELETE: All categories
export const remove = async (req, res, next) => {
  try {
    const { id } = req.params;

    const category = await Category.findOne({ _id: id });

    if (!category) {
      throw new CustomError(`category:${id} not found`, 404);
    }

    //todo: delete category image

    //* delete
    await category.deleteOne();

    //* success response
    res.status(200).json({
      message: `category:${id} fetched`,
      data: category,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};
