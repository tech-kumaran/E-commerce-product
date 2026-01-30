"use client";

import Link from "next/link";
import { ShoppingCart, Menu, User, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { cart } = useCart();
  const { user } = useAuth();

  const totalItems =
    cart?.products.reduce((acc, item) => acc + item.quantity, 0) || 0;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => pathname === path;

  return (
    <nav
      className={cn(
        "sticky top-0 z-[1] bg-white transition-all duration-300 px-4 py-4",
        isScrolled ? "py-2 " : "py-4",
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-7xl rounded-2xl border transition-all duration-300 flex items-center justify-between px-6 py-3",
          isScrolled
            ? "glass border-white/20 shadow-lg"
            : "bg-white border-transparent",
        )}
      >
        <Link href="/" className="flex items-center gap-2">
          <div className="premium-gradient p-2 rounded-lg text-white">
            <ShoppingBag size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">
            LUXE<span className="text-primary">STORE</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {[
            { name: "Home", path: "/" },
            { name: "Categories", path: "/categories" },
            { name: "About", path: "/about" },
          ].map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={cn(
                "text-sm font-medium transition-colors relative",
                isActive(link.path)
                  ? "text-primary font-bold"
                  : "text-muted-foreground hover:text-primary",
              )}
            >
              {link.name}
              {isActive(link.path) && (
                <motion.span
                  layoutId="navbar-indicator"
                  className="absolute -bottom-4 left-0 right-0 h-1 rounded-t-full bg-primary"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/cart">
            <button className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors relative cursor-pointer group">
              <ShoppingCart
                size={20}
                className="group-hover:text-primary transition-colors"
              />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-white animate-in zoom-in">
                  {totalItems}
                </span>
              )}
            </button>
          </Link>
          {!user ? (
            <Link href="/login">
              <button className="h-10 px-4 flex items-center justify-center rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity cursor-pointer text-sm">
                Log In
              </button>
            </Link>
          ) : (
            <Link href="/profile">
              <button className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors cursor-pointer group overflow-hidden border border-border">
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.username}
                    width={40}
                    height={40}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <User
                    size={20}
                    className="group-hover:text-primary transition-colors"
                  />
                )}
              </button>
            </Link>
          )}
          <button className="md:hidden h-10 w-10 flex items-center justify-center rounded-full hover:bg-muted transition-colors cursor-pointer">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
}
