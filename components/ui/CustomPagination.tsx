"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import Button from "./Button";

interface PaginationProps {
    totalPages: number;
}

export default function CustomPagination({ totalPages }: PaginationProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams.get("page")) || 1;

    const handlePageChange = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", pageNumber.toString());
        router.push(`?${params.toString()}`);
    };

    // Hide pagination if there is only 1 page
    if (totalPages <= 1) return null;

    return (
        <div className="flex justify-center pt-8 pb-12">
            <div className="inline-flex items-stretch bg-white dark:bg-amazon-dark-bg border border-gray-300 dark:border-gray-700 rounded shadow-sm overflow-hidden cursor-pointer" >

                <Button variant="ghost" onClick={() => handlePageChange(1)} disabled={currentPage === 1} className="border-r border-gray-300 dark:border-gray-700 cursor-pointer">
                    <ChevronsLeft size={16} strokeWidth={2} /> First
                </Button>

                <Button variant="ghost" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="border-r border-gray-300 dark:border-gray-700 cursor-pointer">
                    <ChevronLeft size={16} strokeWidth={2} /> Prev
                </Button>

                <span className="px-4 py-2 text-sm font-bold text-amazon-text dark:text-white bg-gray-50 dark:bg-gray-800 border-r border-gray-300 dark:border-gray-700 flex items-center">
                    Page {currentPage} of {totalPages}
                </span>

                <Button variant="ghost" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="border-r border-gray-300 dark:border-gray-700 cursor-pointer">
                    Next <ChevronRight size={16} strokeWidth={2} />
                </Button>

                <Button variant="ghost" onClick={() => handlePageChange(totalPages)} disabled={currentPage === totalPages} className="cursor-pointer">
                    Last <ChevronsRight size={16} strokeWidth={2} />
                </Button>

            </div>
        </div>
    );
}