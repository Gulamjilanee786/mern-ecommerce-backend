import Category from "../models/category.model.js";

//? GET: All categories
export const getAll = async (req, res) => {
  try {
    const categories = await Category.find({});

    res.status(200).json({
      message: "all categories fetched successfully",
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? GET: Category by ID
export const getById = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        message: "category not found",
        data: null,
      });
    }

    res.status(200).json({
      message: `category by id: ${id} fetched successfully`,
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? GET: Active categories
export const getActive = async (req, res) => {
  try {
    const categories = await Category.find({
      isActive: true,
    });

    res.status(200).json({
      message: "all active categories fetched successfully",
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? POST: Create category
export const create = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "category name is required",
        data: null,
      });
    }

    const category = await Category.create({
      name: name.trim(),
    });

    res.status(201).json({
      message: "category created successfully",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? PUT: Update category
export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const category = await Category.findByIdAndUpdate(
      id,
      { name },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!category) {
      return res.status(404).json({
        message: "category not found",
        data: null,
      });
    }

    res.status(200).json({
      message: `category id: ${id} updated successfully`,
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? DELETE: All categories
export const remove = async (req, res) => {
  try {
    const result = await Category.deleteMany({});

    res.status(200).json({
      message: "all categories deleted successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? DELETE: Category by ID
export const deleteById = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findByIdAndDelete(id);

    if (!category) {
      return res.status(404).json({
        message: "category not found",
        data: null,
      });
    }

    res.status(200).json({
      message: `category id: ${id} deleted successfully`,
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};