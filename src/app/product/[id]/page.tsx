import { Product } from "@/types/product";
import { ProductGallery } from "@/components/ProductGallery";
import { StarRating } from "@/components/ui/StarRating";
import { Badge } from "@/components/ui/Badge";
import { ShoppingCart, Zap, ShieldCheck, Truck, RefreshCcw, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { AddToCartButton } from "@/components/AddToCartButton";

async function getProduct(id: string) {
    const res = await fetch(`https://dummyjson.com/products/${id}`, {
        next: { revalidate: 3600 }
    });
    if (!res.ok) return null;
    return res.json() as Promise<Product>;
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        return (
            <div className="flex h-[60vh] flex-col items-center justify-center">
                <h1 className="text-2xl font-bold">Product not found</h1>
                <p className="text-muted-foreground">The product you are looking for does not exist.</p>
            </div>
        );
    }

    const discountPrice = product.price * (1 - product.discountPercentage / 100);

    return (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                {/* Gallery */}
                <ProductGallery images={product.images} title={product.title} />

                {/* Info */}
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
                                {product.brand || product.category}
                            </span>
                            <Badge variant={product.stock > 0 ? "success" : "destructive"}>
                                {product.availabilityStatus}
                            </Badge>
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                            {product.title}
                        </h1>
                        <div className="flex items-center gap-4 mt-2">
                            <StarRating rating={product.rating} showText />
                            <span className="text-sm text-muted-foreground">|</span>
                            <span className="text-sm text-muted-foreground">{product.reviews.length} Verified Reviews</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-1 border-y border-border py-6">
                        <div className="flex items-center gap-3">
                            <span className="text-4xl font-bold">${discountPrice.toFixed(2)}</span>
                            {product.discountPercentage > 0 && (
                                <div className="flex items-center gap-2">
                                    <span className="text-xl text-muted-foreground line-through">${product.price.toFixed(2)}</span>
                                    <Badge variant="destructive" className="px-2 py-1">Save {Math.round(product.discountPercentage)}%</Badge>
                                </div>
                            )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                            Inclusive of all taxes. Free shipping on orders over $50.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="font-semibold text-lg">Description</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            {product.description}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 rounded-2xl border border-border p-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Truck size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-semibold text-muted-foreground uppercase">Shipping</p>
                                <p className="text-sm font-medium">{product.shippingInformation}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 rounded-2xl border border-border p-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <ShieldCheck size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-semibold text-muted-foreground uppercase">Warranty</p>
                                <p className="text-sm font-medium">{product.warrantyInformation}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 rounded-2xl border border-border p-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <RefreshCcw size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-semibold text-muted-foreground uppercase">Returns</p>
                                <p className="text-sm font-medium">{product.returnPolicy}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 rounded-2xl border border-border p-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Zap size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-semibold text-muted-foreground uppercase">Availability</p>
                                <p className="text-sm font-medium">{product.stock} units left</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 mt-4">
                        <AddToCartButton product={product} large={true} />
                        <button className="flex-1 flex items-center justify-center gap-2 rounded-2xl premium-gradient px-8 py-4 text-lg font-bold text-white shadow-xl shadow-primary/20 transition-transform active:scale-95 cursor-pointer">
                            <Zap size={22} />
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="mt-20">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold">Customer Reviews</h2>
                    <button className="text-primary font-semibold hover:underline border border-primary/20 bg-primary/5 px-4 py-2 rounded-xl transition-colors cursor-pointer">Write a Review</button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Summary */}
                    <div className="flex flex-col gap-6 lg:col-span-1">
                        <div className="p-8 rounded-3xl bg-muted/30 border border-border">
                            <div className="flex flex-col items-center text-center gap-4">
                                <span className="text-6xl font-extrabold">{product.rating.toFixed(1)}</span>
                                <StarRating rating={product.rating} className="scale-125" />
                                <p className="text-muted-foreground">Based on {product.reviews.length} reviews</p>
                            </div>

                            <div className="mt-8 flex flex-col gap-4">
                                {[5, 4, 3, 2, 1].map((star) => (
                                    <div key={star} className="flex items-center gap-4">
                                        <span className="text-sm font-medium w-4">{star}</span>
                                        <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                                            <div
                                                className="h-full bg-yellow-500 rounded-full"
                                                style={{ width: star === 5 ? '70%' : star === 4 ? '15%' : star === 3 ? '10%' : '5%' }}
                                            />
                                        </div>
                                        <span className="text-sm text-muted-foreground w-10 text-right">
                                            {star === 5 ? '70%' : star === 4 ? '15%' : star === 3 ? '10%' : '5%'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Review List */}
                    <div className="lg:col-span-2 flex flex-col gap-8">
                        {product.reviews.map((review, index) => (
                            <div key={index} className="flex flex-col gap-4 p-6 rounded-3xl border border-border hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                                            {review.reviewerName.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold">{review.reviewerName}</p>
                                            <p className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 text-yellow-500">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-muted-foreground"} />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-muted-foreground italic">"{review.comment}"</p>
                                <div className="flex items-center gap-2">
                                    <Badge variant="outline" className="text-[10px] uppercase">Verified Purchase</Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
