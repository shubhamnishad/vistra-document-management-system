export interface Folder {
  id: number;
  name: string;
  parentFolderId?: number | null;
  createdAt: string;
  folderSize: number;
}
