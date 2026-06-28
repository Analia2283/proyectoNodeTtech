// src/routes/users.router.js
import { Router } from "express";
import { authenticate } from "../midlewares/auth.middleware.js";
import { validateUser } from "../midlewares/validateUser.js";
import { getUsers, getUserById, createUser, deleteUser } from "../controllers/user.controller.js";

const router = Router();

// Ahora puedes usar las funciones directamente sin el prefijo "UserController."
router.get("/", authenticate, getUsers);
router.get("/:id", authenticate, getUserById);
router.post("/", validateUser, createUser);
router.delete("/:id", authenticate, deleteUser);

export default router;
