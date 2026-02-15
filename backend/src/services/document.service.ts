import * as documentRepository from "../repositories/document.repository";
import { CreateDocumentDTO } from "../types/document.types";
import { validateFolderExists } from "../utils/validateFolder";

export const createDocumentService = async (data: CreateDocumentDTO) => {
  const { name, folderId, fileSize, fileType } = data;

  if (!name) {
    throw new Error("Document name is required");
  }

  if (folderId) {
    await validateFolderExists(folderId);
  }

  return documentRepository.createDocument({
    name,
    folderId: folderId ?? null,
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
