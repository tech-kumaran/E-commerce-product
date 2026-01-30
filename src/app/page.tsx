import { ProductCard } from "@/components/ProductCard";
import { ProductResponse } from "@/types/product";
import { Badge } from "@/components/ui/Badge";
import { SearchInput } from "@/components/SearchInput";
import { Menu } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

async function getProducts(query?: string, category?: string) {
  let url = "https://dummyjson.com/products";

  if (query) {
    url = `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=100`;
  } else if (category) {
    url = `https://dummyjson.com/products/category/${encodeURIComponent(category)}?limit=100`;
  } else {
    url = "https://dummyjson.com/products?limit=100";
  }

  const res = await fetch(url, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json() as Promise<ProductResponse>;
}

async function getCategories() {
  const res = await fetch("https://dummyjson.com/products/category-list", {
    next: { revalidate: 86400 }, // Cache for 24h
  });
  if (!res.ok) return [];
  return res.json() as Promise<string[]>;
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q, category } = await searchParams;
  const { products } = await getProducts(q, category);
  const categories = await getCategories();

  const isFiltered = !!q || !!category;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero Section - Only show when not searching/filtering */}
      {!isFiltered && (
        <section className="relative mb-16 overflow-hidden rounded-[2.5rem] bg-slate-950 px-8 py-20 text-white lg:px-16 lg:py-32">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80')] opacity-20 bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />

          <div className="relative max-w-2xl">
            <Badge className="mb-6 bg-primary/20 text-primary border-primary/30 backdrop-blur-md">
              New Collection 2026
            </Badge>
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl mb-6">
              Elevate Your <br />
              <span className="text-primary italic">Lifestyle</span>
            </h1>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-xl">
              Experience the pinnacle of design and technology with our curated
              selection of premium essentials.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="premium-gradient px-8 py-4 rounded-2xl font-bold shadow-xl shadow-primary/30 hover:scale-105 transition-transform cursor-pointer">
                Shop Now
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Controls: Search & Categories */}
      <div className="mb-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {q
                ? `Search results for "${q}"`
                : category
                  ? `${category.charAt(0).toUpperCase() + category.slice(1)}`
                  : "Our Collection"}
            </h2>
            <p className="text-muted-foreground mt-1">
              Found {products.length} {products.length === 1 ? "item" : "items"}
            </p>
          </div>

          <div className="flex w-full md:w-auto items-center gap-4">
            <SearchInput />
            <button className="h-12 w-12 flex items-center justify-center rounded-xl border border-border bg-card hover:bg-muted transition-colors cursor-pointer">
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Categories Pills */}
        <div className="flex flex-wrap gap-2 pb-2">
          <Link
            href="/"
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors border",
              !category
                ? "bg-foreground text-background border-foreground"
                : "bg-card hover:bg-muted border-border",
            )}
          >
            All
          </Link>
          {categories.slice(0, 20).map((cat) => (
            <Link
              key={cat}
              href={`/?category=${cat}`}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors border capitalize",
                category === cat
                  ? "bg-foreground text-background border-foreground"
                  : "bg-card hover:bg-muted border-border",
              )}
            >
              {cat.replace("-", " ")}
            </Link>
          ))}
          {categories.length > 20 && (
            <Link
              href="/categories"
              className="px-4 py-2 rounded-full text-sm font-medium transition-colors border bg-card hover:bg-muted border-border"
            >
              + More
            </Link>
          )}
        </div>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h3 className="text-xl font-semibold mb-2">No products found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search or category filter.
          </p>
        </div>
      )}

      {!isFiltered && products.length > 0 && (
        <div className="mt-16 text-center">
          <button className="premium-gradient px-8 py-3 rounded-2xl text-white font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform active:scale-95 cursor-pointer">
            Load More Products
          </button>
        </div>
      )}
    </div>
  );
}
