import { Product } from "@/types/product";
import Button from "@/components/ui/Button";
import { Edit, Trash2 } from "lucide-react";

interface GridProps {
  products: Product[];
  onDelete: (id: string) => void;
  onUpdate: (product: Product) => void;
}

export default function GridView({ products, onDelete, onUpdate }: GridProps) {
  if (products.length === 0) {
    return <div className="p-8 text-center text-gray-500">No products found.</div>;
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {products.map((p: any) => (
        <div
          key={p._id}
          className="bg-white dark:bg-amazon-dark-bg border border-gray-200 dark:border-gray-700 rounded-md p-4 flex flex-col hover:shadow-md transition-shadow"
        >
          <h3
            className="font-bold text-lg text-amazon-blue dark:text-amazon-blue-dark truncate"
            title={p.name}
          >
            {p.name}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{p.category}</p>

          <div className="mb-1">
            <span className="text-sm align-top text-gray-500 dark:text-gray-400">$</span>
            <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {Number(p.price).toFixed(2)}
            </span>
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">
            Added {formatDate(p.created_at || p.createdAt)}
          </p>

          <div className="mt-auto flex gap-2 pt-2 border-t border-gray-100 dark:border-gray-800 ">
            <Button
              variant="secondary"
              onClick={() => onUpdate(p)}
              className="flex-1 flex items-center justify-center px-3 py-1.5 text-xs bg-white dark:bg-transparent border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 cursor-pointer"
            >
              <Edit size={14} className="mr-1" /> Edit
            </Button>
            <Button
              variant="secondary"
              onClick={() => onDelete(p._id)}
              className="flex-1 flex items-center justify-center px-3 py-1.5 text-xs bg-white dark:bg-transparent border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-red-500 hover:border-red-500 cursor-pointer"
            >
              <Trash2 size={14} className="mr-1" /> Delete
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}