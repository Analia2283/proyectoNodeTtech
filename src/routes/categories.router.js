//src/routes/categories.router.js
import { Router } from "express";
import { validateCategory } from "../midlewares/validateCategory.js";
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/categories.controller.js";

const router = Router();

router.post("/", validateCategory, createCategory);
router.put("/:id", validateCategory, updateCategory);

router.get("/", getCategories);
router.get("/:id", getCategoryById);
router.delete("/:id", deleteCategory);

export default router;
