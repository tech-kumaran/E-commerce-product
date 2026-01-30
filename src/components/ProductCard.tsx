"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { Badge } from "./ui/Badge";
import { StarRating } from "./ui/StarRating";
import { ShoppingCart, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart, isLoading } = useCart();
    const discountPrice = product.price * (1 - product.discountPercentage / 100);

    const handleAddToCart = async (e: React.MouseEvent) => {
        e.preventDefault();
        // Prevent multiple clicks while loading logic is generally good, global isLoading might block all cards effectively
        // but for this demo it's acceptable.
        if (isLoading) return;

        await addToCart(product.id, 1);
        alert(`Added ${product.title} to cart!`);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-xl dark:bg-slate-900/50"
        >
            <div className="relative h-64 overflow-hidden">
                <Link href={`/product/${product.id}`} className="relative block h-full w-full">
                    <Image
                        src={product.thumbnail}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </Link>
                <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
                    {product.discountPercentage > 0 && (
                        <Badge variant="destructive">-{Math.round(product.discountPercentage)}% Off</Badge>
                    )}
                    {product.stock < 10 && product.stock > 0 && (
                        <Badge variant="secondary" className="bg-orange-500/10 text-orange-500 border-orange-500/20">
                            Low Stock
                        </Badge>
                    )}
                </div>

                {/* Overlay buttons */}
                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto">
                    <button
                        onClick={handleAddToCart}
                        disabled={isLoading}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black hover:bg-primary hover:text-white transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ShoppingCart size={18} />
                    </button>
                    <Link href={`/product/${product.id}`} className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black hover:bg-primary hover:text-white transition-colors">
                        <Eye size={18} />
                    </Link>
                </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {product.category}
                    </span>
                    <StarRating rating={product.rating} />
                </div>

                <Link href={`/product/${product.id}`}>
                    <h3 className="mb-1 text-lg font-bold leading-tight line-clamp-1 group-hover:text-primary transition-colors">
                        {product.title}
                    </h3>
                </Link>

                <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                    {product.description}
                </p>

                <div className="mt-auto flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-2xl font-bold">${discountPrice.toFixed(2)}</span>
                        {product.discountPercentage > 0 && (
                            <span className="text-sm text-muted-foreground line-through">
                                ${product.price.toFixed(2)}
                            </span>
                        )}
                    </div>
                    <button
                        onClick={handleAddToCart}
                        disabled={isLoading}
                        className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
                    >
                        {isLoading ? "Adding..." : "Add To Cart"}
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
