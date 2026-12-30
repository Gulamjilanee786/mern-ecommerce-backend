import Brand from "../models/brand.model.js";

//? GET: All brands
export const getAll = async (req, res, next) => {
  try {
    const brands = await Brand.find({});

    //* success response
    res.status(200).json({
      message: "all brands fetched successfully",
      data: brands,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//? GET: Brand by ID
export const getById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const brand = await Brand.findById({ _id: id });

    if (!brand) {
      throw new CustomError(`brand:${id} not found`, 404);
    }
    //* success response
    res.status(200).json({
      message: `brand by id: ${id} fetched successfully`,
      data: brand,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//? POST: Create brand
export const create = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    if (!name) throw new CustomError("name is required", 400);
    if (!description) throw new CustomError("description is required", 400);

    const category = new Brand({ name, description });

    //* save  brand
    await Brand.save();

    res.status(201).json({
      message: "brand created successfully",
      data: Brand,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//? PUT: Update brand
export const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const brand = await Brand.findByOne({ _id: id });

    if (!brand) {
      throw new CustomError(`brand:${id} not found`, 404);
    }
    if (name) brand.name = name;
    if (description) brand.description = description;

    //* save  category
    await Brand.save();

    //* success response
    res.status(200).json({
      message: `brand id: ${id} updated successfully`,
      data: brand,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

//? DELETE: All brands
export const remove = async (req, res, next) => {
  try {
    const { id } = req.params;

    const category = await Category.findOne({ _id: id });

    if (!category) {
      throw new CustomError(`category:${id} not found`, 404);
    }

    //todo: delete category image

    //* delete
    await Brand.deleteOne();

    //* success response
    res.status(200).json({
      message: `brand:${id} fetched`,
      data: Brand,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};
