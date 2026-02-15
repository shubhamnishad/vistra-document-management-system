import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";
import { Folder } from "@/types/folder.types";

export const useFolders = () => {
  return useQuery<Folder[]>({
    queryKey: ["folders"],
    queryFn: async () => {
      const res = await api.get<Folder[]>("/folders");
      return res.data;
    },
  });
};
