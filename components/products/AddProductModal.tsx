import { useState } from "react";

export default function AddProductModal({ onClose, onSave }: any) {
    const [name, setName] = useState("");
    const [category, setCategory] = useState("Electronics");
    const [price, setPrice] = useState("");

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-[#191919] p-6 rounded shadow-lg w-96 border dark:border-gray-700">
                <h2 className="text-xl font-bold mb-4 dark:text-white">Add Product</h2>
                <input placeholder="Name" onChange={(e) => setName(e.target.value)} className="w-full border p-2 mb-3 bg-white dark:bg-gray-800 dark:text-white" />
                <input placeholder="Category" onChange={(e) => setCategory(e.target.value)} className="w-full border p-2 mb-3 bg-white dark:bg-gray-800 dark:text-white" />
                <input type="number" placeholder="Price" onChange={(e) => setPrice(e.target.value)} className="w-full border p-2 mb-6 bg-white dark:bg-gray-800 dark:text-white" />

                <div className="flex justify-end gap-2">
                    <button onClick={onClose} className="px-4 py-2 border dark:text-white">Cancel</button>
                    <button onClick={() => onSave({ name, category, price })} className="px-4 py-2 bg-[#ffd814] font-bold">Add Product</button>
                </div>
            </div>
        </div>
    );
}