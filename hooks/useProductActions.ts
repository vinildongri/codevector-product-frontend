// hooks/useProductActions.ts
import toast from "react-hot-toast";

export const useProductActions = (refetch: () => void) => {

    const createProduct = async (data: any) => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/products/create`, { // Note: use /api/v1/products
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error("Failed to create");

            toast.success("Product created!");
            refetch(); // Automatically refresh the list
        } catch (error) {
            toast.error("Error creating product");
        }
    };

    const deleteProduct = async (id: string) => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/products/${id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error("Failed to delete");

            toast.success("Product deleted");
            refetch(); // Refresh the list
        } catch (error) {
            toast.error("Error deleting product");
        }
    };

    const updateProduct = async (id: string, data: any) => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/products/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error("Failed to update");

            toast.success("Product updated");
            refetch(); // Refresh the list
        } catch (error) {
            toast.error("Error updating product");
        }
    };

    return { createProduct, deleteProduct, updateProduct };
};