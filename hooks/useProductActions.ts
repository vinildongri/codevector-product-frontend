import { productApi } from "@/lib/api";
import { ProductInput } from "@/types/product";
import toast from "react-hot-toast";

export const useProductActions = (refetch: () => void) => {

    // useProductActions.ts
    const createProduct = async (data: ProductInput): Promise<boolean> => {
        try {
            await productApi.createProduct(data);
            toast.success("Product created successfully!");
            refetch();
            return true;
        } catch (error: any) {
            toast.error(error.message || "Failed to create product");
            return false;
        }
    };

    const updateProduct = async (id: string, data: Partial<ProductInput>) => {
        try {
            await productApi.updateProduct(id, data);
            toast.success("Product updated!");
            refetch();
        } catch (error: any) {
            toast.error(error.message || "Failed to update product");
        }
    };

    const deleteProduct = async (id: string) => {
        try {
            await productApi.deleteProduct(id);
            toast.success("Product deleted!");
            refetch();
        } catch (error: any) {
            toast.error(error.message || "Failed to delete product");
        }
    };

    return { createProduct, updateProduct, deleteProduct };
};