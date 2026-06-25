import { ProductResponse } from "../types/product";

export const fetchProducts = async (
    cursor?: string | null,
    search?: string,
    category?: string,
    limit: number = 20 // Default to 20, but now it's dynamic
): Promise<ProductResponse> => {
    // Pass the dynamic limit instead of hardcoding "20"
    const params = new URLSearchParams({ limit: limit.toString() });

    if (cursor) params.append("cursor", cursor);
    if (search) params.append("search", search);
    if (category) params.append("category", category);

    const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/products?${params.toString()}`);

    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
};