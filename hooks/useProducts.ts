import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchProducts } from "../lib/api";

export const useProducts = (cursor: string | null, search: string, category: string, limit: number) => {
    return useQuery({
        queryKey: ["products", cursor, search, category, limit],
        queryFn: () => fetchProducts(cursor, search, category, limit),
        staleTime: 5000,
        // CRITICAL FIX: This prevents the data from becoming 'undefined' when changing categories
        placeholderData: keepPreviousData,
    });
};