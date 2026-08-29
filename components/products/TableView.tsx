import { Product } from "@/types/product";
import Button from "@/components/ui/Button";
import { Edit, Trash2 } from "lucide-react";

interface TableProps {
  products: Product[];
  onDelete: (id: string) => void;
  onUpdate: (product: Product) => void;
}

export default function TableView({ products, onDelete, onUpdate }: TableProps) {
  if (products.length === 0) {
    return <div className="p-8 text-center text-gray-500">No products found.</div>;
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-800 text-sm bg-gray-50 dark:bg-gray-900">
            <th className="p-4 font-bold text-gray-800 dark:text-gray-200">Product Name</th>
            <th className="p-4 font-bold text-gray-800 dark:text-gray-200">Category</th>
            <th className="p-4 font-bold text-gray-800 dark:text-gray-200">Price</th>
            <th className="p-4 font-bold text-gray-800 dark:text-gray-200">Date Added</th>
            <th className="p-4 font-bold text-gray-800 dark:text-gray-200 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p: any) => (
            <tr key={p._id} className="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <td className="p-4 font-medium text-amazon-blue dark:text-amazon-blue-dark">{p.name}</td>
              <td className="p-4 text-gray-600 dark:text-gray-400">{p.category}</td>
              <td className="p-4 text-gray-900 dark:text-gray-100 font-bold">${Number(p.price).toFixed(2)}</td>
              <td className="p-4 text-gray-600 dark:text-gray-400">{formatDate(p.created_at || p.createdAt)}</td>
              <td className="p-4 flex gap-2 justify-end">
                <Button variant="secondary" onClick={() => onUpdate(p)} className="px-3 py-1.5 text-xs bg-white dark:bg-transparent border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 cursor-pointer">
                  <Edit size={14} className="mr-1 " /> Edit
                </Button>
                <Button variant="secondary" onClick={() => onDelete(p._id)} className="px-3 py-1.5 text-xs bg-white dark:bg-transparent border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-red-500 hover:border-red-500 cursor-pointer">
                  <Trash2 size={14} className="mr-1" /> Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}