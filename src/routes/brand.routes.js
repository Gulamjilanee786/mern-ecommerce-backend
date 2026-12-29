import express from "express";

import {
  getAll,
  getById,
  create,
  update,
  remove,
  deleteById,
} from "../controllers/brand.controller.js";

const router = express.Router();

// GET
router.get("/", getAll);
router.get("/:id", getById);

// POST
router.post("/", create);

// PUT
router.put("/:id", update);

// DELETE
router.delete("/", remove);
router.delete("/:id", deleteById);

export default router;