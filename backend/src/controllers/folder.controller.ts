import { Request, Response } from "express";
import * as folderService from "../services/folder.service";
import { AppError } from "../utils/appError";

export const createFolder = async (req: Request, res: Response) => {
  try {
    const { name, parentFolderId } = req.body;

    const folder = await folderService.createFolderService(
      name,
      parentFolderId,
    );

    return res.status(201).json(folder);
  } catch (error: unknown) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        message: error.message,
      });
    }

    if (error instanceof Error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    return res.status(400).json({
      message: "Failed to create folder",
    });
  }
};

export const getFolders = async (_req: Request, res: Response) => {
  try {
    const folders = await folderService.getFoldersService();

    return res.json(folders);
  } catch (error: unknown) {
    if (error instanceof Error) {
      return res.status(500).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: "Failed to fetch folders",
    });
  }
};

export const getFolderById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const folder = await folderService.getFolderByIdService(id);

    if (!folder) {
      throw new AppError("Folder not found", 404);
    }

    return res.json(folder);
  } catch (error: unknown) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        message: error.message,
      });
    }

    if (error instanceof Error) {
      return res.status(500).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: "Error retrieving folder",
    });
  }
};
