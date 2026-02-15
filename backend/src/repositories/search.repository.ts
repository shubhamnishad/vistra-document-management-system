import prisma from "../config/prisma";

export const searchFolders = async (query: string) => {
  return prisma.folder.findMany({
    where: {
      name: {
        contains: query,
      },
    },
  });
};

export const searchDocuments = async (query: string) => {
  return prisma.document.findMany({
    where: {
      name: {
        contains: query,
      },
    },
  });
};
