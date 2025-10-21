"use client";

import { useEffect, useRef, useState } from "react";

interface ProgressProps {
    progress: number;
}

export default function ProgressBar({ progress }: ProgressProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const numberRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect(); // مرة واحدة فقط
                }
            },
            { threshold: 0.3 } // يظهر لو 30% من العنصر مرئي
        );

        observer.observe(el);

        return () => observer.disconnect();
    }, []);


    useEffect(() => {
        if (!visible) return;

        let start = 0;
        const duration = 800; // المدة بالمللي ثانية
        const stepTime = 10; // كل 10ms
        const step = (progress / duration) * stepTime;

        const interval = setInterval(() => {
            start += step;
            if (start >= progress) {
                start = progress;
                clearInterval(interval);
            }
            // if (numberRef.current) numberRef.current.style.marginLeft = `calc(${start}% - 25px)`;
            if (numberRef.current) numberRef.current.textContent = `${Math.round(start)}%`;

        }, stepTime);

        return () => clearInterval(interval);
    }, [visible, progress]);

    return (
        <div ref={ref} className="w-full max-w-xl mx-auto mt-12">
            {/* الشريط */}
            <div className="relative h-1.5 bg-gray-300 rounded-full">
                {/* الشريط الأخضر */}
                <div
                    className="h-1.5 bg-green-500 rounded-full transition-all duration-1000 ease-in-out "
                    style={{ width: visible ? `${progress}%` : "0%" }}
                ></div>

                <section
                    style={{ left: visible ? `calc(${progress}% - 17px)` : "-17px" }}
                    className="absolute -top-11 flex flex-col transition-all duration-1000 ease-in-out "
                >
                    <div className="w-7 h-7 flex items-center justify-center bg-white border-3 border-gray-300 rounded-full text-blue-700 font-semibold text-[10px]">
                        You
                    </div>
                    <div className="w-0 h-0 border-l-[4px] mx-auto mt-1 border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-gray-300"></div>
                </section>
            </div>

            {/* النسبة المئوية */}
            <div
                ref={numberRef}
                style={{ marginLeft: visible ? `calc(${progress}% - 25px)` : "-25px" }}
                className="text-center mt-2 text-xs font-semibold text-blue-700 w-[50px] transition-all duration-1000 ease-in-out"
            >
                0%
            </div>
        </div>
    );
}
