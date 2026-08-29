"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "use-debounce";
import { Search, LayoutGrid, List } from "lucide-react";
import Button from "@/components/ui/Button";
import LimitSelector from "@/components/ui/LimitSelector";
import { cn } from "@/lib/utils";

interface ToolbarProps {
  view: "table" | "grid";
  setView: (v: "table" | "grid") => void;
}

export default function ProductToolbar({ view, setView }: ToolbarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Initialize from URL so sharing a link keeps the exact search/category
  const initialSearch = searchParams.get("search") || "";
  const currentCategory = searchParams.get("category") || "";

  const [searchInput, setSearchInput] = useState(initialSearch);
  const [debouncedSearch] = useDebounce(searchInput, 500);

  // Sync Debounced Search to URL
  useEffect(() => {
    const currentUrlSearch = searchParams.get("search") || "";
    
    if (debouncedSearch !== currentUrlSearch) {
      const params = new URLSearchParams(searchParams.toString());
      
      if (debouncedSearch) {
        params.set("search", debouncedSearch);
      } else {
        params.delete("search");
      }
      
      params.set("page", "1"); // Reset to first page on new search
      router.push(`?${params.toString()}`);
    }
  }, [debouncedSearch, router, searchParams]);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (e.target.value) {
      params.set("category", e.target.value);
    } else {
      params.delete("category");
    }
    
    params.set("page", "1"); // Reset to first page on category change
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="bg-white dark:bg-amazon-dark-bg p-3 rounded-sm shadow-sm flex flex-col md:flex-row gap-3 justify-between border border-gray-200 dark:border-gray-800">
      <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-1">
        
        {/* Search & Category Group */}
        <div className="relative w-full max-w-2xl flex">
          <select
            className="bg-gray-100 dark:bg-gray-800 border-y border-l border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-3 py-2 text-sm rounded-l-md outline-none focus:ring-2 focus:ring-amazon-orange z-10 cursor-pointer"
            value={currentCategory}
            onChange={handleCategoryChange}
          >
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Home & Kitchen">Home & Kitchen</option>
            <option value="Beauty">Beauty</option>
            <option value="Sports">Sports</option>
          </select>

          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-4 py-2 border-y border-gray-300 dark:border-gray-700 outline-none focus:ring-2 focus:ring-amazon-orange dark:bg-gray-900 dark:text-white"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />

          <button className="bg-amazon-orange hover:bg-amazon-orange-hover text-gray-900 px-4 py-2 rounded-r-md border-y border-r border-amazon-orange-light transition-colors flex items-center justify-center cursor-pointer">
            <Search size={20} />
          </button>
        </div>

        {/* Limit Selector Component */}
        <LimitSelector />
        
      </div>

      {/* View Toggles */}
      <div className="flex bg-gray-100 dark:bg-gray-800 p-0.5 rounded-md border border-gray-300 dark:border-gray-700 self-start sm:self-auto">
        <Button 
          variant="icon" 
          onClick={() => setView("table")} 
          className={cn(view === "table" ? "bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 bg-transparent border-none")}
        >
          <List size={18} />
        </Button>
        <Button 
          variant="icon" 
          onClick={() => setView("grid")} 
          className={cn(view === "grid" ? "bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 bg-transparent border-none")}
        >
          <LayoutGrid size={18} />
        </Button>
      </div>
    </div>
  );
}