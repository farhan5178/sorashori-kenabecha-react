import { Router } from 'express';

import {
  createVariable,
  getVariables,
  getVariable,
  updateVariable,
  deleteVariable
} from "../controllers/ProductVariableController.js";

const router = Router();

router.post("/", createVariable);
router.get("/", getVariables);
router.get("/:id", getVariable);
router.put("/:id", updateVariable);
router.delete("/:id", deleteVariable);

export default router;
