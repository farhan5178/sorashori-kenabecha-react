
import { Router } from 'express';
import {
    createCategory,
    createSubCategory,
    updateCategory,
    updateSubCategory,
    deleteCategory,
    deleteSubCategory,
    getSubCategories,
    fetchSubCategories,
    getCategoryById,
    toggleCategoryStatus,
    toggleSubCategoryStatus,
    getSubCategoryById,
    getAllCategory
} from '../controllers/categoryController.js';
import uploader from '../middleware/uploader.js';


const router = Router();

// router.post('/categories', createCategory);
router.post("/", uploader.single("image"), createCategory);
router.post('/subcategories',uploader.single('image'), createSubCategory);
router.get('/', getAllCategory);
router.get('/subcategories', getSubCategories);
router.get('/:id', getCategoryById);
router.get('/subcategories/find/:id', getSubCategoryById);
router.get('/subcategories/:categoryId', fetchSubCategories);
router.put('/categories/:id', updateCategory);
router.put('/subcategories/:id', updateSubCategory);
router.delete('/categories/:id', deleteCategory);
router.delete('/subcategories/:id', deleteSubCategory);
router.patch('/categories/:id/status', toggleCategoryStatus);
router.patch('/subcategories/:id/status', toggleSubCategoryStatus);

export default router;
