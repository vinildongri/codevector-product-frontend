// components/layout/Header.tsx
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
import ThemeToggle from "../ui/ThemeToggle";

interface HeaderProps {
    onAddProduct: () => void;
}

export default function Header({ onAddProduct }: HeaderProps) {
    return (
        <div className="bg-[#131921] dark:bg-[#0f141a] text-white py-4 px-8 shadow-sm">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
                <h1 className="text-2xl font-bold tracking-tight">CodeVector Catalog</h1>
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <button
                        onClick={onAddProduct}
                        className="flex items-center gap-1 bg-[#ffd814] text-[#0f1111] px-4 py-2 rounded-full hover:bg-[#f7ca00] active:bg-[#f0b800] transition shadow-sm font-medium text-sm"
                    >
                        <Plus size={18} strokeWidth={2.5} /> Add Product
                    </button>
                </div>
            </div>
        </div>
    );
}