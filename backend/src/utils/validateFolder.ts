import prisma from "../config/prisma";
import { AppError } from "./appError";

export const validateFolderExists = async (folderId: number) => {
  const folder = await prisma.folder.findUnique({
    where: { id: folderId },
  });

  if (!folder) {
    throw new AppError("Folder does not exist", 404);
  }
};
