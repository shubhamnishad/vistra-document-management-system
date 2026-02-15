import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/services/api";

interface CreateFolderPayload {
  name: string;
  parentFolderId?: number | null;
}

export const useCreateFolder = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateFolderPayload) => {
      const res = await api.post("/folders", payload);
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
