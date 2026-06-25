import { Product } from "../../types/product";
import { Edit, Trash2 } from "lucide-react";

export default function GridView({
    products,
    onDelete,
    onUpdate
}: {
    products: Product[],
    onDelete: (id: string) => void,
    onUpdate: (product: Product) => void
}) {
    if (products.length === 0) {
        return <div className="p-8 text-center text-gray-500 dark:text-gray-400">No products found.</div>;
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4 bg-transparent">
            {products.map((product) => (
                <div key={product.id} className="bg-white dark:bg-[#191919] border border-gray-200 dark:border-gray-700 rounded-sm p-4 flex flex-col h-full transition-colors hover:border-gray-300 dark:hover:border-gray-600">

                    <div className="flex flex-col flex-grow">
                        {/* Title - Classic Amazon Blue Link Styling */}
                        <h3 className="text-base font-medium text-[#007185] dark:text-[#5eb6c7] hover:text-[#c45500] dark:hover:text-[#e77600] hover:underline cursor-pointer line-clamp-2 mb-1">
                            {product.name}
                        </h3>

                        {/* Category - Subtle gray text instead of a bright pill */}
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-medium">
                            {product.category}
                        </p>

                        {/* Price - Bold, dark text with superscript-style dollar sign */}
                        <div className="text-xl font-bold text-[#0f1111] dark:text-white mb-2">
                            <span className="text-xs font-normal align-top leading-tight mr-0.5">$</span>
                            {parseFloat(product.price).toFixed(2)}
                        </div>

                        {/* Date Added */}
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-auto pt-2">
                            Added {new Date(product.created_at).toLocaleDateString()}
                        </p>
                    </div>

                    {/* Action buttons - Permanently visible, styled as Amazon secondary buttons */}
                    <div className="flex gap-2 pt-3 mt-3 border-t border-gray-100 dark:border-gray-800">
                        <button
                            onClick={() => onUpdate(product)}
                            className="flex-1 flex items-center justify-center gap-1 py-1.5 text-sm font-medium bg-white dark:bg-[#2c2c2c] border border-gray-300 dark:border-gray-600 rounded-md shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                            <Edit size={14} /> Edit
                        </button>
                        <button
                            onClick={() => onDelete(product.id)}
                            className="flex-1 flex items-center justify-center gap-1 py-1.5 text-sm font-medium bg-white dark:bg-[#2c2c2c] border border-gray-300 dark:border-gray-600 hover:text-red-600 dark:hover:text-red-400 rounded-md shadow-sm transition-colors"
                        >
                            <Trash2 size={14} /> Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}