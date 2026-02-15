export interface Document {
  id: number;
  name: string;
  fileSize?: number;
  fileType?: string;
  folderId?: number | null;
  createdAt: string;
}
