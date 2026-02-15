import * as folderRepository from "../repositories/folder.repository";
import { AppError } from "../utils/appError";

export const createFolderService = async (
  name: string,
  parentFolderId?: number,
) => {
  if (!name) {
    throw new AppError("Folder name is required", 400);
  }

  return folderRepository.createFolder(name, parentFolderId);
};

export const getFoldersService = async () => {
  const folders = await folderRepository.getAllFolders();

  return folders.map((folder) => {
    const folderSize = folder.documents.reduce(
      (total, doc) => total + (doc.fileSize || 0),
      0,
    );

    return {
      id: folder.id,
      name: folder.name,
      createdAt: folder.createdAt,
      folderSize,
    };
  });
};

export const getFolderByIdService = async (id: number) => {
  return folderRepository.getFolderById(id);
};
