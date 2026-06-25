import { useState } from "react";

export default function EditModal({ product, onClose, onSave }: any) {
    const [name, setName] = useState(product.name);
    const [category, setCategory] = useState(product.category);
    const [price, setPrice] = useState(product.price);

    return (
        // Add dark:bg-black/70 for better contrast
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            {/* Added dark:bg-[#191919] and dark:border-gray-700 */}
            <div className="bg-white dark:bg-[#191919] p-6 rounded-sm shadow-xl w-96 border border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Edit Product</h2>

                {/* Inputs with Dark Mode styles */}
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-gray-300 dark:border-gray-700 p-2 mb-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-sm outline-none focus:ring-2 focus:ring-[#e77600]"
                />
                <input
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-gray-300 dark:border-gray-700 p-2 mb-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-sm outline-none focus:ring-2 focus:ring-[#e77600]"
                />
                <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full border border-gray-300 dark:border-gray-700 p-2 mb-6 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-sm outline-none focus:ring-2 focus:ring-[#e77600]"
                />

                <div className="flex justify-end gap-2">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-sm hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => onSave(product.id, { name, category, price })}
                        className="px-4 py-2 bg-[#febd69] hover:bg-[#f3a847] text-black font-medium rounded-sm"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}