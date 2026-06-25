export interface Product {
    id: string;
    name: string;
    category: string;
    price: string;
    created_at: string;
    updated_at: string;
}

export interface ProductResponse {
    success: boolean;
    data: Product[];
    pagination: {
        nextCursor: string | null;
        hasNextPage: boolean;
    };
}