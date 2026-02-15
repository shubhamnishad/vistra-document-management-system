import prisma from "../config/prisma";

export const createFolder = async (name: string, parentFolderId?: number) => {
  return prisma.folder.create({
    data: {
      name,
      parentFolderId,
    },
  });
};

export const getAllFolders = async () => {
  return prisma.folder.findMany({
    include: {
      documents: {
        select: {
          fileSize: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getFolderById = async (id: number) => {
  return prisma.folder.findUnique({
    where: { id },
  });
};
