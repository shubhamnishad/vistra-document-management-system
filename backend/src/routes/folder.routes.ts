import { Router } from "express";
import * as folderController from "../controllers/folder.controller";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.post("/", asyncHandler(folderController.createFolder));
router.get("/", asyncHandler(folderController.getFolders));
router.get("/:id", asyncHandler(folderController.getFolderById));

export default router;
