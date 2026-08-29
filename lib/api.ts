

import { Product, ProductInput, PaginatedResponse } from "@/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// console.log("API_URL:", API_URL);

async function fetchAPI(endpoint: string, options: RequestInit = {}) {
    const res = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || `API Error: ${res.status}`);
    }

    return res.json();
}

export const productApi = {
    // Using Offset Pagination parameters
    getProducts: async (page: number = 1, limit: number = 20, search?: string, category?: string): Promise<PaginatedResponse<Product>> => {
        const params = new URLSearchParams({
            page: page.toString(),
            limit: limit.toString(),
        });

        if (search) params.append("search", search);
        if (category) params.append("category", category);

        return fetchAPI(`/products?${params.toString()}`);
    },

    getProductById: async (id: string): Promise<Product> => {
        return fetchAPI(`/products/${id}`);
    },

    createProduct: async (data: ProductInput): Promise<Product> => {
        return fetchAPI("/products/create", {
            method: "POST",
            body: JSON.stringify(data),
        });
    },

    updateProduct: async (id: string, data: Partial<ProductInput>): Promise<Product> => {
        return fetchAPI(`/products/${id}`, {
            method: "PATCH",
            body: JSON.stringify(data),
        });
    },

    deleteProduct: async (id: string): Promise<{ message: string }> => {
        return fetchAPI(`/products/${id}`, {
            method: "DELETE",
        });
    },
};