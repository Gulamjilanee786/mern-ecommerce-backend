import express from "express";

import {
  getAll,
  getById,
  create,
  update,
  remove,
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

export default router;
