import prisma from "../config/prisma";

export const createDocument = async (data: {
  name: string;
  fileSize?: number;
  fileType?: string;
  folderId?: number | null;
}) => {
  return prisma.document.create({
    data,
  });
};

export const getAllDocuments = async (folderId?: number) => {
  return prisma.document.findMany({
    where: folderId ? { folderId } : {},
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getDocumentById = async (id: number) => {
  return prisma.document.findUnique({
    where: { id },
  });
};
