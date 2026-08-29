"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";

import { useProducts } from "@/hooks/useProducts";
import { Product, ProductInput } from "@/types/product";
import { useProductActions } from "@/hooks/useProductActions";

import CustomPagination from "@/components/ui/CustomPagination";
import AddProductModal from "@/components/products/AddProductModal";
import EditModal from "@/components/products/EditModal";
import Header from "@/components/layout/Header";
import TableView from "@/components/products/TableView";
import GridView from "@/components/products/GridView";
import ProductToolbar from "@/components/products/ProductToolbar";

type ViewMode = "table" | "grid";

function DashboardContent() {
  const searchParams = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 20;
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";

  // 1. UNCOMMENTED: State must live here so the page knows which view to render
  const [view, setView] = useState<ViewMode>("table");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const { data, refetch, isLoading, isError } = useProducts(page, limit, search, category);
  const { createProduct, deleteProduct, updateProduct } = useProductActions(refetch);

  const handleSave = async (data: ProductInput) => {
    const success = await createProduct(data);
    if (success) setIsAddModalOpen(false);
  };

  const handleUpdateAndClose = async (id: string, data: Partial<ProductInput>) => {
    await updateProduct(id, data);
    setEditingProduct(null); 
  };

  useEffect(() => {
    if (isError) toast.error("Failed to load products. Check server connection.");
  }, [isError]);

  return (
    <>
      <div className="min-h-screen bg-amazon-bg dark:bg-[#0f1111] font-sans text-gray-900 dark:text-gray-100 transition-colors duration-200 pb-12">
        <Toaster position="top-right" />

        {/* Keep your Modals here */}

        <Header onAddProduct={() => setIsAddModalOpen(true)} />

        <main className="max-w-7xl mx-auto space-y-4 mt-6 px-4 sm:px-8">

          <ProductToolbar view={view} setView={setView} />

          <div className="flex justify-between items-end px-1 pb-1">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-400">
              {isLoading ? "Searching..." : `Showing ${data?.data?.length || 0} results`}
            </span>
          </div>

          {/* This is the container that controls the Table's background safely */}
          <div className="bg-white dark:bg-amazon-dark-bg rounded-sm shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden min-h-[500px]">
            {view === "table" ? (
              <TableView products={data?.data || []} onDelete={deleteProduct} onUpdate={setEditingProduct} />
            ) : (
              <GridView products={data?.data || []} onDelete={deleteProduct} onUpdate={setEditingProduct} />
            )}
          </div>

          {data && <CustomPagination totalPages={data.pagination.totalPages} />}
        </main>
      </div>

      {isAddModalOpen && (
        <AddProductModal
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleSave}
        />
      )}

      {/* Edit Modal Component */}

      {editingProduct && (
        <EditModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleUpdateAndClose}
        />
      )}

    </>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-amazon-bg dark:bg-gray-950 flex flex-col items-center justify-center text-amazon-text dark:text-white">
        <div className="w-8 h-8 border-4 border-amazon-orange border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="font-medium">Loading Dashboard...</p>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}