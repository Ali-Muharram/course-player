import React from "react";

export function HeadingPrimary({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <h1 className={`text-3xl md:text-4xl font-bold tracking-tight text-foreground ${className}`}>
            {children}
        </h1>
    );
}
