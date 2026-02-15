import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/services/api";

interface CreateDocumentPayload {
  name: string;
  folderId?: number;
  fileType?: string;
  fileSize?: number;
}

export const useCreateDocument = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateDocumentPayload) => {
      const res = await api.post("/documents", payload);
      return res.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["documentsData"],
      });

      onSuccess?.();
    },
  });
};
