import Brand from "../models/brand.model.js";

//? GET: All brands
export const getAll = async (req, res) => {
  try {
    const brands = await Brand.find({});

    res.status(200).json({
      message: "all brands fetched successfully",
      data: brands,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? GET: Brand by ID
export const getById = async (req, res) => {
  try {
    const { id } = req.params;

    const brand = await Brand.findById(id);

    if (!brand) {
      return res.status(404).json({
        message: "brand not found",
        data: null,
      });
    }

    res.status(200).json({
      message: `brand by id: ${id} fetched successfully`,
      data: brand,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? POST: Create brand
export const create = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "brand name is required",
        data: null,
      });
    }

    const brand = await Brand.create({
      name: name.trim(),
    });

    res.status(201).json({
      message: "brand created successfully",
      data: brand,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? PUT: Update brand
export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const brand = await Brand.findByIdAndUpdate(
      id,
      { name },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!brand) {
      return res.status(404).json({
        message: "brand not found",
        data: null,
      });
    }

    res.status(200).json({
      message: `brand id: ${id} updated successfully`,
      data: brand,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? DELETE: All brands
export const remove = async (req, res) => {
  try {
    const result = await Brand.deleteMany({});

    res.status(200).json({
      message: "all brands deleted successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};

//? DELETE: Brand by ID
export const deleteById = async (req, res) => {
  try {
    const { id } = req.params;

    const brand = await Brand.findByIdAndDelete(id);

    if (!brand) {
      return res.status(404).json({
        message: "brand not found",
        data: null,
      });
    }

    res.status(200).json({
      message: `brand id: ${id} deleted successfully`,
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      message: error?.message ?? "something went wrong",
      data: null,
    });
  }
};