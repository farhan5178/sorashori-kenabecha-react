import { Router } from 'express';
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsBySubcategoryID,
  getProductsByCategoryID,
  searchProducts
} from "../controllers/productController.js";

const router = Router();

router.post("/", createProduct);
router.get("/", getAllProducts);
router.get("/search", searchProducts);
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);
router.get("/subcategory/:subcategoryId", getProductsBySubcategoryID);
router.get("/category/:categoryId", getProductsByCategoryID);

export default router;