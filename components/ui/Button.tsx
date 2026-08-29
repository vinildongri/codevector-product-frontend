import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost" | "icon";
}

export default function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
    return (
        <button
            className={cn(
                "flex items-center justify-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-md disabled:opacity-50 disabled:cursor-not-allowed",
                {
                    "bg-amazon-orange-light hover:bg-amazon-orange-hover text-gray-900 border border-amazon-orange-light": variant === "primary",
                    "bg-white dark:bg-amazon-dark-bg border border-gray-300 dark:border-gray-700 text-amazon-text dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800": variant === "secondary",
                    "text-amazon-blue dark:text-amazon-blue-dark hover:text-amazon-orange-dark dark:hover:text-amazon-orange hover:bg-gray-50 dark:hover:bg-gray-800 rounded-none": variant === "ghost",
                    "p-1.5 rounded-sm px-2 py-2": variant === "icon",
                },
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}