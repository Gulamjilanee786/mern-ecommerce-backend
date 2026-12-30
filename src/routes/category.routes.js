import express from "express";

import {
  getAll,
  getById,
  create,
  update,
  remove,
} from "../controllers/category.controller.js";

const router = express.Router();

//* get all
router.get("/", getAll);

//* get by id
router.get("/:id", getById);

//* create
router.post("/", create);

//* update
router.put("/:id", update);

//* delete
router.delete("/", remove);

export default router;
