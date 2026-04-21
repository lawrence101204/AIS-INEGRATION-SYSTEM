import express from "express";
import * as AuthController from "../../adapter_layer/controllers/authController.js";

const router = express.Router();

// Backward-compatible aliases that still use the adapter flow.
router.post("/register", AuthController.register);
router.post("/login", AuthController.login);

export default router;
