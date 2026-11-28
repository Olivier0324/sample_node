import { createUser } from "../controllers/users.controller.js";
import { Router } from "express";
const router = Router();
router.post("/", createUser);

export default router;