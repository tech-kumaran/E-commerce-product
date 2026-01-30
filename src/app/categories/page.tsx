import Link from "next/link";
import { ArrowRight } from "lucide-react";

async function getCategories() {
    const res = await fetch('https://dummyjson.com/products/category-list', {
        next: { revalidate: 86400 }
    });
    if (!res.ok) return [];
    return res.json() as Promise<string[]>;
}

export default async function CategoriesPage() {
    const categories = await getCategories();

    return (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                    Browse by Category
                </h1>
                <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                    Find exactly what you're looking for by exploring our wide range of categories.
                </p>
            </header>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {categories.map((category) => (
                    <Link
                        key={category}
                        href={`/?category=${category}`}
                        className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/50"
                    >
                        <span className="text-lg font-bold capitalize group-hover:text-primary transition-colors">
                            {category.replace('-', ' ')}
                        </span>
                        <div className="flex h-8 w-8 -translate-x-2 items-center justify-center rounded-full bg-primary/10 text-primary opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100">
                            <ArrowRight size={16} />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
