import express from "express";
import { getProfile, login, register } from "../controllers/auth.controller.js";
import multerUploader from "../middlewares/multer.middleware.js";

const router = express.Router();
const upload = multerUploader();

//* register
router.post("/register", upload.single("profile_image"),register);

//* login
router.post("/login", login);

//* get profile
router.get("/profile/:id", getProfile);

export default router;