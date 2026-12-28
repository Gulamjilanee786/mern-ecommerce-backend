import express from "express";

import {
  getAll,
  getById,
  getActive,
  create,
  update,
  remove,
  deleteById,
} from "../controllers/category.controller.js";

const router = express.Router();

// GET
router.get("/", getAll);
router.get("/active", getActive);
router.get("/:id", getById);

// POST
router.post("/", create);

// PUT
router.put("/:id", update);

// DELETE
router.delete("/", remove);
router.delete("/:id", deleteById);

export default router;