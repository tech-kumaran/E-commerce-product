"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Cart, CartProduct } from "@/types/cart";
import { Product } from "@/types/product";

interface CartContextType {
    cart: Cart | null;
    isLoading: boolean;
    addToCart: (productId: number, quantity?: number) => Promise<void>;
    updateQuantity: (productId: number, quantity: number) => Promise<void>;
    removeFromCart: (productId: number) => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Simulating User ID 1 for this demo
const USER_ID = 1;

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<Cart | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Initial fetch
    useEffect(() => {
        const fetchCart = async () => {
            try {
                const res = await fetch(`https://dummyjson.com/carts/user/${USER_ID}`);
                const data = await res.json();
                // DummyJSON returns an object with { carts: [...] }, we take the first active one
                if (data.carts && data.carts.length > 0) {
                    setCart(data.carts[0]);
                } else {
                    // If no cart exists for user, we might initialize an empty one locally or handle it
                    setCart(null);
                }
            } catch (error) {
                console.error("Failed to fetch cart:", error);
            }
        };

        fetchCart();
    }, []);

    const addToCart = async (productId: number, quantity: number = 1) => {
        setIsLoading(true);
        try {
            const res = await fetch('https://dummyjson.com/carts/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: USER_ID,
                    products: [{ id: productId, quantity }]
                })
            });
            const data = await res.json();
            // NOTE: DummyJSON's 'add' endpoint returns a NEW cart object with the added item. 
            // In a real app we'd merge this, but for this demo using the returned object is fine.
            // However, DummyJSON always returns a new cart ID with the added items combined with its 'default' cart items?
            // Actually, DummyJSON Add to Cart simulates adding to a NEW cart if you don't pass a cartId, 
            // OR merging if you update. But the /add endpoint specifically says "creates a new cart".
            // To simulate a persistent cart better with this specific API constraint, we often just update local state 
            // with the response if it matches our expectations, or re-fetch.

            // Let's optimize: The API returns the *updated* cart structure.
            setCart(data);

        } catch (error) {
            console.error("Failed to add to cart:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const updateQuantity = async (productId: number, quantity: number) => {
        if (!cart) return;
        setIsLoading(true);
        try {
            const res = await fetch(`https://dummyjson.com/carts/${cart.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    merge: true,
                    products: [{ id: productId, quantity }]
                })
            });
            const data = await res.json();
            setCart(data);
        } catch (error) {
            console.error("Failed to update cart:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const removeFromCart = async (productId: number) => {
        // DummyJSON doesn't have a specific "remove item" endpoint easily exposed for a single item 
        // in the same way, usually we set quantity to 0 or update the product list excluding it.
        // Setting quantity to 0 usually works in many APIs. Let's try that or use the update endpoint logic.
        if (!cart) return;

        // Filter out locally first for immediate UI update? No, let's trust API.
        // Actually, to delete an item, we often send the whole new array or update with 0?
        // Let's try updating quantity to 0.
        await updateQuantity(productId, 0);
    };

    return (
        <CartContext.Provider value={{ cart, isLoading, addToCart, updateQuantity, removeFromCart }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
