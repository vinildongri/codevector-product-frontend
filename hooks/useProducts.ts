import { useState, useEffect, useCallback } from "react";
import { productApi } from "@/lib/api";
import { PaginatedResponse, Product } from "@/types/product";

export function useProducts(page: number, limit: number, search: string, category: string) {
    const [data, setData] = useState<PaginatedResponse<Product> | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isError, setIsError] = useState<boolean>(false);

    const fetchProducts = useCallback(async () => {
        setIsLoading(true);
        setIsError(false);
        try {
            const response = await productApi.getProducts(page, limit, search, category);
            setData(response);
        } catch (error) {
            console.error("Failed to fetch products:", error);
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    }, [page, limit, search, category]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    return { data, isLoading, isError, refetch: fetchProducts };
}