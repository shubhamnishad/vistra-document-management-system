"use client";

import { SelectHTMLAttributes } from "react";

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
}

export default function FormSelect({
  label,
  error,
  children,
  className = "",
  ...rest
}: Props) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>

      <select
        {...rest}
        className={`w-full border rounded px-3 py-2 text-sm ${
          error ? "border-red-500" : ""
        } ${className}`}
      >
        {children}
      </select>

      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
