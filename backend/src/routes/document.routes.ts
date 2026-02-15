import { Router } from "express";
import * as documentController from "../controllers/document.controller";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.post("/", asyncHandler(documentController.createDocument));
router.get("/", asyncHandler(documentController.getDocuments));
router.get("/:id", asyncHandler(documentController.getDocumentById));

export default router;
