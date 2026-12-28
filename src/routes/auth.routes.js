import express from "express";
import { getProfile, login, register } from "../controllers/auth.controller.js";

const router = express.Router();

//* register
router.post("/register", register);

//* login
router.post("/login", login);

//* get profile
router.get("/profile/:id", getProfile);

export default router;