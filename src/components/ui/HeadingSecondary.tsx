import React from "react";

export function HeadingSecondary({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <h2 className={`text-xl md:text-3xl font-semibold tracking-tight text-foreground/90 ${className}`}>
            {children}
        </h2>
    );
}
