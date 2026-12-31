import express from "express";

import {
  getAll,
  getById,
  create,
  update,
  remove,
} from "../controllers/category.controller.js";
import multerUploader from "../middlewares/multer.middleware.js";

const router = express.Router();
const upload = multerUploader();
//* get all
router.get("/", getAll);

//* get by id
router.get("/:id", getById);

//* create
router.post("/", upload.single("image"), create);

//* update
router.put("/:id", upload.single("image"), update);

//* delete
router.delete("/", remove);

export default router;
