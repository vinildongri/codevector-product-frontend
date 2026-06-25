import { Product } from "../../types/product";
import { Edit, Trash2 } from "lucide-react";

export default function TableView({
    products,
    onDelete,
    onUpdate
}: {
    products: Product[],
    onDelete: (id: string) => void,
    onUpdate: (product: Product) => void // Changed signature
}) {
    if (products.length === 0) {
        return <div className="p-8 text-center text-gray-500 dark:text-gray-400 font-medium">No products found.</div>;
    }

    return (
        <div className="overflow-x-auto bg-white dark:bg-[#191919]">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b-2 border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400 bg-gray-50/50 dark:bg-[#232f3e]/20">
                        <th className="p-4 font-bold">Product Name</th>
                        <th className="p-4 font-bold">Category</th>
                        <th className="p-4 font-bold">Price</th>
                        <th className="p-4 font-bold">Date Added</th>
                        <th className="p-4 font-bold text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {products.map((product) => (
                        <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-[#2c2c2c]/50 transition-colors">
                            <td className="p-4 font-medium text-[#007185] dark:text-[#5eb6c7]">{product.name}</td>
                            <td className="p-4 text-sm text-gray-600 dark:text-gray-300 font-medium">{product.category}</td>
                            <td className="p-4 text-lg font-bold text-[#0f1111] dark:text-white">
                                <span className="text-xs font-normal align-top leading-tight mr-0.5">$</span>
                                {parseFloat(product.price).toFixed(2)}
                            </td>
                            <td className="p-4 text-sm text-gray-500 dark:text-gray-400">
                                {new Date(product.created_at).toLocaleDateString()}
                            </td>
                            <td className="p-4 flex justify-end gap-2">
                                <button
                                    // Pass the whole product object here
                                    onClick={() => onUpdate(product)}
                                    className="flex cursor-pointer items-center gap-1 px-3 py-1.5 text-sm font-medium bg-white border dark:bg-[#2c2c2c] dark:text-gray-400 border-gray-300 rounded-sm hover:bg-gray-50 transition-colors"
                                >
                                    <Edit size={14} /> Edit
                                </button>
                                <button
                                    onClick={() => onDelete(product.id)}
                                    className="flex cursor-pointer items-center gap-1 px-3 py-1.5 text-sm font-medium bg-white dark:bg-[#2c2c2c] border border-gray-300 dark:border-gray-600 text-[#0f1111] dark:text-gray-200 hover:text-red-600 dark:hover:text-red-400 rounded-sm shadow-sm transition-colors"
                                >
                                    <Trash2 size={14} /> Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}