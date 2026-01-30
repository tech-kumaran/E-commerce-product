"use client";

import { Search, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition, useEffect } from "react";
import { cn } from "@/lib/utils";

import { useDebounce } from "@/hooks/use-debounce";

export function SearchInput({ className }: { className?: string }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [query, setQuery] = useState(searchParams.get("q") || "");
    const debouncedQuery = useDebounce(query, 500);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        const currentQ = searchParams.get("q") || "";
        const targetQ = debouncedQuery || "";

        if (targetQ === currentQ) return;

        startTransition(() => {
            if (targetQ.trim()) {
                router.push(`/?q=${encodeURIComponent(targetQ)}`);
            } else {
                router.push("/");
            }
        });
    }, [debouncedQuery, router, searchParams]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault(); // Prevent enter key form submission reload
    };

    const clearSearch = () => {
        setQuery("");
        router.push("/");
    };

    return (
        <form onSubmit={handleSearch} className={cn("relative flex-1 md:w-80", className)}>
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-muted-foreground">
                <Search size={18} />
            </div>
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full h-12 pl-11 pr-10 rounded-xl border border-border bg-card focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
            />
            {query && (
                <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute inset-y-0 right-3 flex items-center text-muted-foreground hover:text-foreground cursor-pointer"
                >
                    <X size={16} />
                </button>
            )}
        </form>
    );
}
