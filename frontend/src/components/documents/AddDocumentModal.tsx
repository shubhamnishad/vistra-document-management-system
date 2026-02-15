"use client";

import { useState } from "react";
import Modal from "../ui/Modal";
import FormInput from "@/components/ui/FormInput";
import FormSelect from "@/components/ui/FormSelect";
import Button from "@/components/ui/Button";

import { useCreateDocument } from "@/hooks/useCreateDocument";
import { useFolders } from "@/hooks/useFolders";
import { useFormValidation } from "@/hooks/useFormValidation";

import { Folder } from "@/types/folder.types";

import {
  validateDocumentName,
  validateFolderSelection,
  validateDocumentFileSize,
} from "@/utils/validators";

interface Props {
  onClose: () => void;
}

export default function AddDocumentModal({ onClose }: Props) {
  const [name, setName] = useState("");
  const [folderId, setFolderId] = useState<number | "">("");
  const [fileType, setFileType] = useState("");
  const [fileSize, setFileSize] = useState("");

  const { data: folders } = useFolders();
  const { mutate, isPending } = useCreateDocument(onClose);

  const { errors, validateField, validateForm, hasErrors } = useFormValidation({
    name: validateDocumentName,
    folderId: validateFolderSelection,
    fileSize: validateDocumentFileSize,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isPending) return;

    const validationErrors = validateForm({
      name,
      folderId,
      fileSize,
    });

    if (hasErrors(validationErrors)) return;

    mutate({
      name: name.trim(),
      folderId: Number(folderId),
      fileType: fileType.trim() || undefined,
      fileSize: Number(fileSize),
    });
  };

  return (
    <Modal title="Upload Document" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          label="Document Name"
          type="text"
          value={name}
          error={errors.name}
          onChange={(e) => {
            const value = e.target.value;
            setName(value);
            validateField("name", value);
          }}
          placeholder="Enter document name"
          autoFocus
        />

        <FormSelect
          label="Select Folder"
          value={folderId}
          error={errors.folderId}
          onChange={(e) => {
            const value = e.target.value ? Number(e.target.value) : "";
            setFolderId(value);
            validateField("folderId", value);
          }}
        >
          <option value="">Select Folder</option>
          {folders?.map((folder: Folder) => (
            <option key={folder.id} value={folder.id}>
              {folder.name}
            </option>
          ))}
        </FormSelect>

        <FormInput
          label="File Type (optional)"
          type="text"
          value={fileType}
          onChange={(e) => setFileType(e.target.value)}
          placeholder="e.g. pdf"
        />

        <FormInput
          label="File Size (KB)"
          type="number"
          value={fileSize}
          error={errors.fileSize}
          onChange={(e) => {
            const value = e.target.value;
            setFileSize(value);
            validateField("fileSize", value);
          }}
          placeholder="Enter file size"
        />

        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="bg-gray-400 hover:bg-gray-500"
          >
            Cancel
          </Button>

          <Button type="submit" disabled={isPending}>
            {isPending ? "Uploading..." : "Upload"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
