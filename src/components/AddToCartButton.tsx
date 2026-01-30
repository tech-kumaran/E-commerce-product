"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/types/product";
import { ShoppingCart } from "lucide-react";

interface AddToCartButtonProps {
    product: Product;
    large?: boolean;
}

export function AddToCartButton({ product, large = false }: AddToCartButtonProps) {
    const { addToCart, isLoading } = useCart();

    const handleAddToCart = async () => {
        if (isLoading) return;
        try {
            await addToCart(product.id, 1);
            alert(`Added ${product.title} to cart!`);
        } catch (e) {
            console.error(e);
        }
    };

    if (large) {
        return (
            <button
                onClick={handleAddToCart}
                disabled={isLoading}
                className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-8 py-4 text-lg font-bold text-white shadow-xl transition-transform active:scale-95 dark:bg-white dark:text-black cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <ShoppingCart size={22} />
                {isLoading ? "Adding..." : "Add to Cart"}
            </button>
        );
    }

    return (
        <button
            onClick={handleAddToCart}
            disabled={isLoading}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black hover:bg-primary hover:text-white transition-colors cursor-pointer disabled:opacity-50"
        >
            <ShoppingCart size={18} />
        </button>
    );
}
