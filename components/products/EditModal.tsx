import { useState } from "react";
import Button from "@/components/ui/Button";
import { Product, ProductInput } from "@/types/product";

interface EditModalProps {
    product: Product;
    onClose: () => void;
    onSave: (id: string, data: Partial<ProductInput>) => Promise<void>;
}

export default function EditModal({ product, onClose, onSave }: EditModalProps) {
    // Removed 'stock' to match backend schema (name, category, price)
    const [formData, setFormData] = useState<Partial<ProductInput>>({
        name: product.name,
        category: product.category,
        price: product.price,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Fallback added: getProducts returns _id, but updateProduct returns id
        const productId = product._id || product.id as string;
        await onSave(productId, formData);
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-amazon-dark-bg rounded-md shadow-lg max-w-md w-full p-6">
                <h2 className="text-xl font-bold mb-4">Edit Product</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Name</label>
                        <input
                            type="text"
                            required
                            className="w-full border p-2 rounded-md dark:bg-gray-800 dark:border-gray-700 outline-none focus:border-amazon-orange"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Category</label>
                        <input
                            type="text"
                            required
                            className="w-full border p-2 rounded-md dark:bg-gray-800 dark:border-gray-700 outline-none focus:border-amazon-orange"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Price</label>
                        <input
                            type="number"
                            required
                            step="0.01" // Added step in case your DB price allows decimals
                            className="w-full border p-2 rounded-md dark:bg-gray-800 dark:border-gray-700 outline-none focus:border-amazon-orange"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                        />
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                        <Button className="cursor-pointer"type="button" variant="ghost" onClick={onClose}>Cancel</Button>
                        <Button className="cursor-pointer"type="submit" variant="primary">Save Changes</Button>
                    </div>
                </form>
            </div>
        </div>
    );
}