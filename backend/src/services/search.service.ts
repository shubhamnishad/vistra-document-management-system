import * as searchRepository from "../repositories/search.repository";

export const globalSearchService = async (query: string) => {
  if (!query) return { folders: [], documents: [] };

  const [folders, documents] = await Promise.all([
    searchRepository.searchFolders(query),
    searchRepository.searchDocuments(query),
  ]);

  return { folders, documents };
};
