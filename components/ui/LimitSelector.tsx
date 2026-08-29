"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function LimitSelector() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Default to 20 if no limit is in the URL
    const currentLimit = searchParams.get("limit") || "20";

    const handleLimitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("limit", e.target.value);
        params.set("page", "1"); // Safety reset
        router.push(`?${params.toString()}`);
    };

    return (
        <select
            value={currentLimit}
            onChange={handleLimitChange}
            className="border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 text-sm shadow-sm outline-none focus:ring-2 focus:ring-amazon-orange dark:bg-amazon-dark-bg dark:text-white cursor-pointer"
        >
            <option value="10">10 per page</option>
            <option value="20">20 per page</option>
            <option value="50">50 per page</option>
            <option value="100">100 per page</option>
        </select>
    );
}