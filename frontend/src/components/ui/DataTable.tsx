"use client";

import { ReactNode } from "react";

interface Props {
  header: ReactNode;
  children: ReactNode;
}

export default function DataTable({ header, children }: Props) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden mt-2">
      {header}
      <div className="divide-y divide-gray-200">{children}</div>
    </div>
  );
}
