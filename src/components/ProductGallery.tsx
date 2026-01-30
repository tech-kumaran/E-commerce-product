"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface ProductGalleryProps {
    images: string[];
    title: string;
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="grid gap-4">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-muted">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="h-full w-full"
                    >
                        <Image
                            src={images[activeIndex]}
                            alt={`${title} - image ${activeIndex + 1}`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-contain p-4"
                            priority
                        />
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {images.map((image, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={cn(
                            "relative h-24 w-24 flex-shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition-all",
                            activeIndex === index
                                ? "border-primary ring-2 ring-primary/20"
                                : "border-transparent opacity-60 hover:opacity-100"
                        )}
                    >
                        <Image
                            src={image}
                            alt={`${title} thumbnail ${index + 1}`}
                            fill
                            sizes="96px"
                            className="object-cover"
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}
