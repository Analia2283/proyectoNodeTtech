//src/routes/products.router.js
import { Router } from "express";
import { validateProduct } from "../midlewares/validateProducts.js";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/products.controller.js";
import { authenticate } from "../midlewares/auth.middleware.js";

const router = Router();
// Prefijo: /api/products

router.get("/",authenticate, getProducts);
router.get("/:id", getProductById);
router.post("/", authenticate, validateProduct, createProduct);
router.put("/:id", authenticate, validateProduct, updateProduct);
//router.put("/:id", updateProduct);
router.delete("/:id", authenticate, deleteProduct);
//router.delete("/:id", deleteProduct);

export default router;
