export interface Product {
    _id: string;
    id?: string; 
    name: string;
    category: string;
    price: number;
    description?: string;
    imageUrl?: string;
    createdAt?: string;
    updatedAt?: string;
}

// Used when creating a new product (omits database-generated fields)
export type ProductInput = Omit<Product, '_id' | 'createdAt' | 'updatedAt'>;

// Used to type the backend paginated response
export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        currentPage: number;
        totalPages: number;
        totalItems: number;
        limit: number;
    };
}