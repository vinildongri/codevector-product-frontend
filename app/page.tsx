"use client";

import { useDebounce } from "use-debounce";
import { useProducts } from "../hooks/useProducts";
import { Search, LayoutGrid, List, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { useState, useEffect } from "react";
import TableView from "@/components/products/TableView";
import GridView from "@/components/products/GridView";
import ThemeToggle from "../components/ui/ThemeToggle";
import { useProductActions } from "@/hooks/useProductActions";
import EditModal from "@/components/products/EditModal";
import { Product } from "@/types/product";
import Header from "@/components/layout/Header"; // 1. Import it
import AddProductModal from "@/components/products/AddProductModal";
// Remove this: import { useDebounce } from "use-debounce";

type ViewMode = "table" | "grid";

export default function Dashboard() {
  const [view, setView] = useState<ViewMode>("table");
  const [searchInput, setSearchInput] = useState("");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState<number>(20);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [cursorHistory, setCursorHistory] = useState<(string | null)[]>([null]);
  const currentCursor = cursorHistory[cursorHistory.length - 1];

  const [debouncedSearch] = useDebounce(searchInput, 500);

  useEffect(() => {
    setCursorHistory([null]);
  }, [debouncedSearch]);

  // Destructure isFetching alongside your other query states
  const { data, refetch, isLoading, isError, isFetching } = useProducts(currentCursor, debouncedSearch, category, limit);
  const { createProduct, deleteProduct, updateProduct } = useProductActions(refetch);

  const handleNextPage = () => {
    if (data?.pagination.nextCursor) {
      setCursorHistory([...cursorHistory, data.pagination.nextCursor]);
    }
  };

  const handlePrevPage = () => {
    if (cursorHistory.length > 1) {
      const newHistory = [...cursorHistory];
      newHistory.pop();
      setCursorHistory(newHistory);
    }
  };

  useEffect(() => {
    if (isError) {
      toast.error("Failed to load products. Check server connection.");
    }
  }, [isError]);

  return (
    // Amazon's classic light gray background (#eaeded)
    <div className="min-h-screen bg-[#eaeded] dark:bg-gray-950 font-sans text-[#0f1111] dark:text-gray-100 transition-colors duration-200 pb-12">
      <Toaster position="top-right" />

      {/* Modal logic */}
      {editingProduct && (
        <EditModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={async (id: string, updatedData: any) => {
            await updateProduct(id, updatedData);
            setEditingProduct(null); // This closes the modal
          }}
        />
      )}

      {/* AMAZON HEADER BAR */}
      <Header onAddProduct={() => setIsAddModalOpen(true)} />
      {/* 3. Render the Modal */}
      {isAddModalOpen && (
        <AddProductModal
          onClose={() => setIsAddModalOpen(false)}
          onSave={async (data: any) => {
            await createProduct(data); // Using your action from useProductActions
            setIsAddModalOpen(false);
          }}
        />
      )}

      <div className="max-w-7xl mx-auto space-y-4 mt-6 px-4 sm:px-8">

        {/* AMAZON SEARCH & FILTER BAR */}
        <div className="bg-white dark:bg-[#191919] p-3 rounded-sm shadow-sm flex flex-col md:flex-row gap-3 justify-between border border-gray-200 dark:border-gray-800 transition-colors">
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-1">

            {/* Search Input (Amazon Style) */}
            <div className="relative w-full max-w-2xl flex">
              {/* Search Category Dropdown attached to input like Amazon */}
              <select
                className="bg-gray-100 dark:bg-gray-800 border-y border-l border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-3 py-2 text-sm rounded-l-md outline-none focus:ring-2 focus:ring-[#e77600] z-10"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setCursorHistory([null]);
                }}
              >
                <option value="">All 	Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Clothing">Clothing</option>
                <option value="Home & Kitchen">Home & Kitchen</option>
                <option value="Beauty">Beauty</option>
                <option value="Sports">Sports</option>
                <option value="Books">Books</option>
                <option value="Automotive">Automotive</option>
              </select>

              <input
                type="text"
                placeholder="Search products"
                className="w-full px-4 py-2 border-y border-gray-300 dark:border-gray-700 outline-none focus:ring-2 focus:ring-[#e77600] focus:border-transparent dark:bg-gray-900 dark:text-white"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />

              <button className="bg-[#febd69] hover:bg-[#f3a847] text-gray-900 px-4 py-2 rounded-r-md border-y border-r border-[#febd69] transition-colors flex items-center justify-center">
                <Search size={20} />
              </button>
            </div>

            {/* Limit Filter */}
            <select
              className="border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 text-sm shadow-sm outline-none focus:ring-2 focus:ring-[#e77600] dark:bg-gray-800 dark:text-white"
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setCursorHistory([null]);
              }}
            >
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
              <option value={50}>50 per page</option>
              <option value={100}>100 per page</option>
            </select>
          </div>

          {/* View Toggles */}
          <div className="flex bg-gray-100 dark:bg-gray-800 p-0.5 rounded-md border border-gray-300 dark:border-gray-700 self-start sm:self-auto">
            <button
              onClick={() => setView("table")}
              className={`p-1.5 rounded-sm ${view === "table" ? "bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400"}`}
              title="List View"
            >
              <List size={18} />
            </button>
            <button
              onClick={() => setView("grid")}
              className={`p-1.5 rounded-sm ${view === "grid" ? "bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400"}`}
              title="Grid View"
            >
              <LayoutGrid size={18} />
            </button>
          </div>
        </div>

        {/* RESULTS HEADER */}
        <div className="flex justify-between items-end px-1 pb-1">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {isLoading ? "Searching..." : `Results`}
          </span>
        </div>

        {/* CONTENT AREA */}
        {!data ? (
          // ONLY show this spinner on the very first boot of the application
          <div className="flex justify-center py-20 text-gray-500 bg-white dark:bg-[#191919] border border-gray-200 dark:border-gray-800 rounded-sm">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-[#e77600] border-t-transparent rounded-full animate-spin"></div>
              Loading data...
            </div>
          </div>
        ) : (
          // The table will no longer flash, disappear, or dim. It will swap instantly.
          <div className="bg-white dark:bg-[#191919] rounded-sm shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden min-h-[500px]">
            {view === "table" ? (
              <TableView
                products={data?.data || []}
                onDelete={deleteProduct}
                // Correctly set the state with the product object
                onUpdate={(product) => setEditingProduct(product)}
              />
            ) : (
              <GridView
                products={data?.data || []}
              onDelete={deleteProduct}
              onUpdate={(product) => setEditingProduct(product)}
              />
            )}
          </div>
        )}

        {/* CURSOR PAGINATION CONTROLS (Amazon Style) */}
        <div className="flex justify-center pt-8 pb-12">
          <div className="inline-flex items-stretch bg-white dark:bg-[#191919] border border-gray-300 dark:border-gray-700 rounded shadow-sm overflow-hidden">

            {/* PREVIOUS BUTTON */}
            <button
              onClick={handlePrevPage}
              disabled={cursorHistory.length === 1}
              className="flex items-center cursor-pointer gap-1 px-4 py-2 text-sm font-medium text-[#0f1111] dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-[#2c2c2c] disabled:text-gray-400 dark:disabled:text-gray-600 disabled:bg-gray-50 dark:disabled:bg-[#191919] disabled:cursor-not-allowed transition-colors border-r border-gray-300 dark:border-gray-700"
            >
              <ChevronLeft size={16} strokeWidth={2} />
              Previous
            </button>

            {/* PAGE NUMBERS (SLIDING WINDOW IN BOXES) */}

            {/* Always show Page 1 */}
            <button
              onClick={() => {
                if (cursorHistory.length > 1) setCursorHistory(cursorHistory.slice(0, 1));
              }}
              className={`px-4 py-2 text-sm cursor-pointer transition-colors border-r border-gray-300 dark:border-gray-700 ${cursorHistory.length === 1
                ? "font-bold text-[#0f1111] dark:text-white cursor-default bg-white dark:bg-[#191919]"
                : "font-medium text-[#007185] dark:text-[#5eb6c7] hover:text-[#c45500] dark:hover:text-[#e77600] hover:bg-gray-50 dark:hover:bg-[#2c2c2c]"
                }`}
            >
              1
            </button>

            {/* First Ellipsis (...) */}
            {cursorHistory.length > 3 && (
              <span className="px-3 py-2 text-sm font-normal text-gray-500 bg-white dark:bg-[#191919] border-r border-gray-300 dark:border-gray-700 flex items-center justify-center">
                ...
              </span>
            )}

            {/* Previous Page */}
            {cursorHistory.length > 2 && (
              <button
                onClick={() => setCursorHistory(cursorHistory.slice(0, cursorHistory.length - 1))}
                className="px-4 cursor-pointer py-2 text-sm font-medium text-[#007185] dark:text-[#5eb6c7] hover:text-[#c45500] dark:hover:text-[#e77600] hover:bg-gray-50 dark:hover:bg-[#2c2c2c] transition-colors border-r border-gray-300 dark:border-gray-700"
              >
                {cursorHistory.length - 1}
              </button>
            )}

            {/* Current Page (if NOT on page 1) */}
            {cursorHistory.length > 1 && (
              <button
                disabled
                className="px-4 py-2 cursor-pointer text-sm font-bold text-[#0f1111] dark:text-white bg-white dark:bg-[#191919] cursor-default border-r border-gray-300 dark:border-gray-700"
              >
                {cursorHistory.length}
              </button>
            )}

            {/* Next Page Preview */}
            {data?.pagination.hasNextPage && (
              <button
                onClick={handleNextPage}
                className="px-4 py-2 cursor-pointer text-sm font-medium text-[#007185] dark:text-[#5eb6c7] hover:text-[#c45500] dark:hover:text-[#e77600] hover:bg-gray-50 dark:hover:bg-[#2c2c2c] transition-colors border-r border-gray-300 dark:border-gray-700"
              >
                {cursorHistory.length + 1}
              </button>
            )}

            {/* Second Ellipsis (...) */}
            {data?.pagination.hasNextPage && (
              <span className="px-3 py-2 text-sm font-normal text-gray-500 bg-white dark:bg-[#191919] border-r border-gray-300 dark:border-gray-700 flex items-center justify-center">
                ...
              </span>
            )}

            {/* NEXT BUTTON */}
            <button
              onClick={handleNextPage}
              disabled={!data?.pagination.hasNextPage}
              // Explicitly using the Amazon Orange from your screenshot for the Next button
              className="flex items-center cursor-pointer gap-1 px-4 py-2 text-sm font-medium text-[#c45500] dark:text-[#e77600] hover:bg-gray-50 dark:hover:bg-[#2c2c2c] disabled:text-gray-400 dark:disabled:text-gray-600 disabled:bg-gray-50 dark:disabled:bg-[#191919] disabled:cursor-not-allowed transition-colors"
            >
              Next
              <ChevronRight size={16} strokeWidth={2} />
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}