import { useState } from "react";
import Button from "@/components/ui/Button";
import { ProductInput } from "@/types/product";

interface ModalProps {
    onClose: () => void;
    onSave: (data: ProductInput) => Promise<void>;
}

export default function AddProductModal({ onClose, onSave }: ModalProps) {
    const [formData, setFormData] = useState<ProductInput>({
        name: "",
        category: "",
        price: 0,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-amazon-dark-bg rounded-md shadow-lg max-w-md w-full p-6">
                <h2 className="text-xl font-bold mb-4">Add New Product</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Name</label>
                        <input type="text" required className="w-full border p-2 rounded-md dark:bg-gray-800 dark:border-gray-700 outline-none focus:border-amazon-orange" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Category</label>
                        <input type="text" required className="w-full border p-2 rounded-md dark:bg-gray-800 dark:border-gray-700 outline-none focus:border-amazon-orange" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />
                    </div>

                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium mb-1">Price</label>
                            <input type="number" required className="w-full border p-2 rounded-md dark:bg-gray-800 dark:border-gray-700 outline-none focus:border-amazon-orange" value={formData.price} onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })} />
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                        <Button type="button" variant="ghost" onClick={onClose} className="cursor-pointer">
                            Cancel
                        </Button>
                        <Button type="submit" variant="primary" className="cursor-pointer">
                            Save Product
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}