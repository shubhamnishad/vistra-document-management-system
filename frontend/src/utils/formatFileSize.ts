export function formatFileSize(size?: number) {
  if (!size) return "-";

  if (size < 1024) return `${size} KB`;

  return `${(size / 1024).toFixed(2)} MB`;
}
