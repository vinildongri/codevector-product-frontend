"use client";

import { Plus } from "lucide-react";
import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";

interface HeaderProps {
    onAddProduct: () => void;
}

export default function Header({ onAddProduct }: HeaderProps) {
    return (
        <header className="bg-white dark:bg-amazon-dark-bg border-b border-gray-200 dark:border-gray-800 py-4 transition-colors duration-200">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-8">
                <a 
                href="/"
                className="text-xl font-bold text-gray-900 dark:text-white cursor-pointer">Code<span className="dark:text-amazon-orange-light text-amazon-orange">Vector</span>
                </a>

                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <Button onClick={onAddProduct} className="cursor-pointer">
                        <Plus size={18} />
                        Add Product
                    </Button>
                </div>
            </div>
        </header>
    );
}