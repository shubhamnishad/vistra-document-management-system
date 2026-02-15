"use client";

import { useState } from "react";
import Modal from "../ui/Modal";
import Button from "@/components/ui/Button";
import FormInput from "@/components/ui/FormInput";
import { useCreateFolder } from "@/hooks/useCreateFolder";
import { useFormValidation } from "@/hooks/useFormValidation";
import { validateFolderName } from "@/utils/validators";

interface Props {
  onClose: () => void;
}

export default function AddFolderModal({ onClose }: Props) {
  const [name, setName] = useState("");

  const { mutate, isPending } = useCreateFolder(onClose);

  const { errors, validateField, validateForm, hasErrors } = useFormValidation({
    name: validateFolderName,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isPending) return;

    const validationErrors = validateForm({ name });

    if (hasErrors(validationErrors)) return;

    mutate({
      name: name.trim(),
      parentFolderId: null,
    });
  };

  return (
    <Modal title="Add Folder" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          label="Folder Name"
          type="text"
          value={name}
          error={errors.name}
          onChange={(e) => {
            const value = e.target.value;
            setName(value);
            validateField("name", value);
          }}
          placeholder="Enter folder name"
          autoFocus
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="bg-gray-400 hover:bg-gray-500"
          >
            Cancel
          </Button>

          <Button type="submit" disabled={isPending}>
            {isPending ? "Creating..." : "Create"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
