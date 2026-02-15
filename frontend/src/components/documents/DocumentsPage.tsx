"use client";

import { useState, useEffect, useMemo } from "react";
import AddFolderModal from "@/components/documents/AddFolderModal";
import AddDocumentModal from "@/components/documents/AddDocumentModal";

import { Folder } from "@/types/folder.types";
import { Document } from "@/types/document.types";

import {
  FolderIcon,
  DocumentIcon,
  ArrowsUpDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

import { formatFileSize } from "@/utils/formatFileSize";
import { formatDate } from "@/utils/formatDate";

import SearchBar from "@/components/ui/SearchBar";
import DataTable from "@/components/ui/DataTable";
import { useDocumentsData } from "@/hooks/useDocumentsData";

type CombinedItem =
  | (Folder & { type: "folder" })
  | (Document & { type: "document" });

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [showFolderModal, setShowFolderModal] = useState<boolean>(false);
  const [showDocumentModal, setShowDocumentModal] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data, isLoading } = useDocumentsData(debouncedSearch);

  const combinedItems = useMemo<CombinedItem[]>(() => {
    return [
      ...(data?.folders || []).map((folder) => ({
        ...folder,
        type: "folder" as const,
      })),
      ...(data?.documents || []).map((doc) => ({
        ...doc,
        type: "document" as const,
      })),
    ];
  }, [data]);

  const totalPages = Math.ceil(combinedItems.length / pageSize);

  const paginatedItems = useMemo(() => {
    return combinedItems.slice((page - 1) * pageSize, page * pageSize);
  }, [combinedItems, page, pageSize]);

  const isEmpty = !isLoading && combinedItems.length === 0;

  return (
    <div className="min-h-screen bg-gray-50 px-6 md:px-12 py-10">
      {/*  Header  */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
        <h1 className="text-2xl font-semibold">Documents</h1>

        <div className="flex gap-3">
          <button
            onClick={() => setShowDocumentModal(true)}
            className="px-4 py-2 border rounded text-sm hover:bg-gray-100"
          >
            + Upload files
          </button>

          <button
            onClick={() => setShowFolderModal(true)}
            className="px-4 py-2 bg-blue-700 text-white rounded text-sm hover:bg-blue-800"
          >
            + Add new folder
          </button>
        </div>
      </div>

      <div className="mt-4 mb-8 max-w-md">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
      </div>

      <DataTable
        header={
          <div className="hidden md:grid md:grid-cols-[40px_2fr_1fr_1fr_1fr_40px] bg-blue-900 text-white text-sm font-medium px-4 py-3">
            <div>
              <input type="checkbox" />
            </div>

            <div className="flex items-center gap-1">
              Name
              <ArrowsUpDownIcon className="w-4 h-4 text-gray-300" />
            </div>

            <div>Created by</div>

            <div className="flex items-center gap-1">
              Date
              <ArrowsUpDownIcon className="w-4 h-4 text-gray-300" />
            </div>

            <div>File size</div>
            <div></div>
          </div>
        }
      >
        {isLoading && !data ? (
          <div className="p-6 text-sm text-gray-500">Loading...</div>
        ) : isEmpty ? (
          <div className="p-12 text-center text-gray-400 text-sm">
            No folders or documents found
          </div>
        ) : (
          paginatedItems.map((item: CombinedItem) => (
            <div
              key={`${item.type}-${item.id}`}
              className="px-4 py-4 md:grid md:grid-cols-[40px_2fr_1fr_1fr_1fr_40px] md:items-center hover:bg-gray-50 transition"
            >
              {/* Mobile Card Layout */}
              <div className="flex flex-col gap-2 md:contents">
                <div className="hidden md:block">
                  <input type="checkbox" />
                </div>

                <div className="flex items-center gap-2 text-gray-800">
                  {item.type === "folder" ? (
                    <>
                      <FolderIcon className="w-5 h-5 text-yellow-500" />
                      <span className="font-medium">{item.name}</span>
                    </>
                  ) : (
                    <>
                      <DocumentIcon className="w-5 h-5 text-gray-500" />
                      <span>{item.name}</span>
                    </>
                  )}
                </div>

                {/* (Mobile Only) */}
                <div className="text-xs text-gray-500 md:hidden">
                  John Green •{" "}
                  {item.createdAt ? formatDate(item.createdAt) : "-"} •{" "}
                  {item.type === "folder"
                    ? formatFileSize(item.folderSize)
                    : formatFileSize(item.fileSize)}
                </div>

                {/* Desktop Columns */}
                <div className="hidden md:block text-gray-500">John Green</div>

                <div className="hidden md:block text-gray-500">
                  {item.createdAt ? formatDate(item.createdAt) : "-"}
                </div>

                <div className="hidden md:block text-gray-500">
                  {item.type === "folder"
                    ? formatFileSize(item.folderSize)
                    : formatFileSize(item.fileSize)}
                </div>

                <div className="text-gray-400 cursor-pointer self-end md:self-auto">
                  ⋯
                </div>
              </div>
            </div>
          ))
        )}
      </DataTable>

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mt-8 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <span>Show</span>

          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className="border rounded px-2 py-1 bg-white"
          >
            {[5, 10, 20].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>

          <span>rows per page</span>
        </div>

        {/* Page Controls */}
        <div className="flex items-center gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="p-1 disabled:opacity-30"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 rounded ${
                page === i + 1 ? "bg-blue-700 text-white" : "hover:bg-gray-200"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="p-1 disabled:opacity-30"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showFolderModal && (
        <AddFolderModal onClose={() => setShowFolderModal(false)} />
      )}

      {showDocumentModal && (
        <AddDocumentModal onClose={() => setShowDocumentModal(false)} />
      )}
    </div>
  );
}
