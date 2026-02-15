/*Generic Helpers */
export const isRequired = (
  value: string,
  message = "This field is required.",
): string | undefined => {
  if (!value.trim()) return message;
  return undefined;
};

export const minLength = (
  value: string,
  length: number,
  message?: string,
): string | undefined => {
  if (value.trim().length < length)
    return message || `Minimum ${length} characters required.`;
  return undefined;
};

export const isPositiveNumber = (
  value: string,
  message = "Value must be greater than 0.",
): string | undefined => {
  if (!value.trim()) return "This field is required.";
  if (Number(value) <= 0) return message;
  return undefined;
};

/* Folder Validators  */
export const validateFolderName = (value: string): string | undefined => {
  return (
    isRequired(value, "Folder name is required.") ||
    minLength(value, 2, "Folder name must be at least 2 characters.")
  );
};

/* Document Validators */
export const validateDocumentName = (value: string): string | undefined => {
  return (
    isRequired(value, "Document name is required.") ||
    minLength(value, 2, "Document name must be at least 2 characters.")
  );
};

export const validateFolderSelection = (
  value: number | "",
): string | undefined => {
  if (!value) return "Please select a folder.";
  return undefined;
};

export const validateDocumentFileSize = (value: string): string | undefined => {
  return isPositiveNumber(value, "File size must be greater than 0.");
};
