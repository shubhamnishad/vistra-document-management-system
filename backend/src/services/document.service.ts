import * as documentRepository from "../repositories/document.repository";
import { CreateDocumentDTO } from "../types/document.types";
import { AppError } from "../utils/appError";
import { validateFolderExists } from "../utils/validateFolder";

export const createDocumentService = async (data: CreateDocumentDTO) => {
  const { name, folderId, fileSize, fileType } = data;

  if (!name || !folderId) {
    throw new AppError("Document name and folderId are required", 400);
  }

  await validateFolderExists(folderId);

  return documentRepository.createDocument({
    name,
    folderId,
    fileSize,
    fileType,
  });
};

export const getDocumentsService = async (folderId?: number) => {
  return documentRepository.getAllDocuments(folderId);
};

export const getDocumentByIdService = async (id: number) => {
  return documentRepository.getDocumentById(id);
};
