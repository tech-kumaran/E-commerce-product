import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface BadgeProps {
    children: ReactNode;
    className?: string;
    variant?: 'default' | 'outline' | 'secondary' | 'destructive' | 'success';
}

export function Badge({ children, className, variant = 'default' }: BadgeProps) {
    const variants = {
        default: 'bg-primary text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
        outline: 'border border-border text-foreground',
        destructive: 'bg-destructive text-destructive-foreground',
        success: 'bg-emerald-500 text-white',
    };

    return (
        <span className={cn(
            "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
            variants[variant],
            className
        )}>
            {children}
        </span>
    );
}
