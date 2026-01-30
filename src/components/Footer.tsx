import { ShoppingBag, Facebook, Twitter, Instagram, Linkedin, Heart } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-border bg-muted/30 pt-16 pb-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
                    <div className="flex flex-col gap-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                                <ShoppingBag size={18} />
                            </div>
                            <span className="text-xl font-bold tracking-tight">LUXE<span className="text-primary">STORE</span></span>
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Your one-stop destination for premium products. We believe in quality, style, and exceptional customer service.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Shop</h3>
                        <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
                            <li><Link href="/" className="hover:text-primary transition-colors">All Products</Link></li>
                            <li><Link href="/categories" className="hover:text-primary transition-colors">Categories</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Featured</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">New Arrivals</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Support</h3>
                        <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
                            <li><Link href="#" className="hover:text-primary transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Shipping & Returns</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">FAQ</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Stay Connected</h3>
                        <div className="flex items-center gap-4">
                            <Link href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-card border border-border hover:bg-primary hover:text-white transition-all">
                                <Facebook size={18} />
                            </Link>
                            <Link href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-card border border-border hover:bg-primary hover:text-white transition-all">
                                <Twitter size={18} />
                            </Link>
                            <Link href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-card border border-border hover:bg-primary hover:text-white transition-all">
                                <Instagram size={18} />
                            </Link>
                            <Link href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-card border border-border hover:bg-primary hover:text-white transition-all">
                                <Linkedin size={18} />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mt-16 border-t border-border pt-8 text-center">
                    <p className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                        © 2026 LuxeStore. Made with <Heart size={14} className="text-red-500 fill-red-500" /> by Antigravity.
                    </p>
                </div>
            </div>
        </footer>
    );
}
