import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";
import { Folder } from "@/types/folder.types";
import { Document } from "@/types/document.types";

interface DocumentsResponse {
  folders: Folder[];
  documents: Document[];
}

export const useDocumentsData = (search: string) => {
  return useQuery<DocumentsResponse>({
    queryKey: ["documentsData", search],
    queryFn: async () => {
      if (search) {
        const res = await api.get<DocumentsResponse>("/search", {
          params: { q: search },
        });
        return res.data;
      }

      const [foldersRes, documentsRes] = await Promise.all([
        api.get<Folder[]>("/folders"),
        api.get<Document[]>("/documents"),
      ]);

      return {
        folders: foldersRes.data,
        documents: documentsRes.data,
      };
    },
    placeholderData: (previousData) => previousData,
  });
};
