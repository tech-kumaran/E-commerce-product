"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export default function CartPage() {
    const { cart, isLoading, updateQuantity, removeFromCart } = useCart();

    if (isLoading && !cart) {
        return (
            <div className="flex h-[60vh] items-center justify-center">
                <div className="animate-pulse flex flex-col items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-muted"></div>
                    <div className="h-4 w-32 rounded bg-muted"></div>
                </div>
            </div>
        );
    }

    if (!cart || cart.products.length === 0) {
        return (
            <div className="flex h-[60vh] flex-col items-center justify-center gap-6 text-center px-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-muted/50 text-muted-foreground">
                    <ShoppingBag size={48} />
                </div>
                <div>
                    <h1 className="text-2xl font-bold">Your cart is empty</h1>
                    <p className="text-muted-foreground mt-2">Looks like you haven't added anything yet.</p>
                </div>
                <Link href="/" className="premium-gradient px-8 py-3 rounded-xl text-white font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart ({cart.totalQuantity} items)</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    {cart.products.map((product) => (
                        <div key={product.id} className="group relative flex flex-col sm:flex-row gap-6 p-6 rounded-3xl border border-border bg-card hover:shadow-md transition-shadow">
                            <Link href={`/product/${product.id}`} className="relative h-32 w-32 flex-shrink-0 overflow-hidden rounded-xl bg-muted">
                                <Image
                                    src={product.thumbnail}
                                    alt={product.title}
                                    fill
                                    className="object-cover"
                                />
                            </Link>

                            <div className="flex flex-1 flex-col justify-between">
                                <div className="flex justify-between items-start gap-4">
                                    <div>
                                        <Link href={`/product/${product.id}`} className="font-bold text-lg hover:text-primary transition-colors line-clamp-1">
                                            {product.title}
                                        </Link>
                                        <p className="text-sm text-muted-foreground mt-1 text-green-600 font-medium">In Stock</p>
                                    </div>
                                    <p className="font-bold text-xl">${product.price.toFixed(2)}</p>
                                </div>

                                <div className="flex items-end justify-between mt-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center rounded-xl border border-border bg-muted/30">
                                            <button
                                                onClick={() => updateQuantity(product.id, product.quantity - 1)}
                                                disabled={isLoading || product.quantity <= 1}
                                                className="p-2 hover:text-primary transition-colors disabled:opacity-50"
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span className="w-8 text-center font-medium text-sm">{product.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(product.id, product.quantity + 1)}
                                                disabled={isLoading}
                                                className="p-2 hover:text-primary transition-colors disabled:opacity-50"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(product.id)}
                                            className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-lg hover:bg-destructive/10"
                                            title="Remove item"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-lg">${product.total.toFixed(2)}</p>
                                        {product.discountedTotal < product.total && (
                                            <Badge variant="destructive" className="ml-auto text-xs">- {product.discountPercentage}%</Badge>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 rounded-3xl border border-border bg-card p-8 shadow-sm">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                        <div className="flex flex-col gap-4 mb-6">
                            <div className="flex justify-between text-muted-foreground">
                                <span>Subtotal</span>
                                <span>${cart.total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-muted-foreground">
                                <span>Discount</span>
                                <span className="text-green-600">-${(cart.total - cart.discountedTotal).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-muted-foreground">
                                <span>Shipping</span>
                                <span className="text-green-600">Free</span>
                            </div>
                        </div>

                        <div className="border-t border-border pt-4 mb-8">
                            <div className="flex justify-between items-end">
                                <span className="font-bold text-lg">Total</span>
                                <div className="text-right">
                                    <span className="block text-3xl font-extrabold">${cart.discountedTotal.toFixed(2)}</span>
                                    <span className="text-xs text-muted-foreground">Inclusive of all taxes</span>
                                </div>
                            </div>
                        </div>

                        <button className="w-full premium-gradient py-4 rounded-xl text-white font-bold text-lg shadow-xl shadow-primary/25 hover:scale-[1.02] transition-transform active:scale-[0.98] flex items-center justify-center gap-2">
                            Checkout <ArrowRight size={20} />
                        </button>

                        <div className="mt-6 flex flex-col gap-3">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center">
                                <ShieldCheckIcon /> Secure Payment
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ShieldCheckIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
            <path d="m9 12 2 2 4-4" />
        </svg>
    );
}
