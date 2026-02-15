import { Request, Response } from "express";
import * as documentService from "../services/document.service";
import { AppError } from "../utils/appError";

export const createDocument = async (req: Request, res: Response) => {
  try {
    const { name, folderId, fileSize, fileType } = req.body;

    const document = await documentService.createDocumentService({
      name,
      folderId: Number(folderId),
      fileSize,
      fileType,
    });

    return res.status(201).json(document);
  } catch (error: unknown) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({ message: error.message });
    }

    if (error instanceof Error) {
      return res.status(400).json({ message: error.message });
    }

    return res.status(400).json({ message: "Failed to create document" });
  }
};

export const getDocuments = async (req: Request, res: Response) => {
  try {
    const folderId = req.query.folderId
      ? Number(req.query.folderId)
      : undefined;

    const documents = await documentService.getDocumentsService(folderId);

    return res.json(documents);
  } catch (error: unknown) {
    if (error instanceof Error) {
      return res.status(500).json({ message: error.message });
    }

    return res.status(500).json({ message: "Failed to fetch documents" });
  }
};

export const getDocumentById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const document = await documentService.getDocumentByIdService(id);

    if (!document) {
      throw new AppError("Document not found", 404);
    }

    return res.json(document);
  } catch (error: unknown) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({ message: error.message });
    }

    if (error instanceof Error) {
      return res.status(500).json({ message: error.message });
    }

    return res.status(500).json({ message: "Error retrieving document" });
  }
};
