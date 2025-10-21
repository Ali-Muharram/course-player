import React from 'react'
import { exam } from '@/types';
import { CarouselApi } from '../ui/carousel';

export default function Counter_questions({ Exam, index_item, api }: {
    Exam: exam | undefined;
    index_item: number;
    api: CarouselApi;
}) {
    return (
        <section className="w-full px-5 pt-18 pb-10  flex justify-center gap-3 items-center ">
            {Exam?.qu.map((item, index) => (
                <div
                    onClick={() => api?.scrollTo(index)}
                    key={index}
                    className={`
                            ${index === index_item ? "bg-white text-black" : "text-white"}
                            cursor-pointer transition-colors duration-300 
                            text-center border rounded-full
                            w-12 h-12 flex items-center justify-center
                        `}
                >
                    {index + 1}
                </div>
            ))}
        </section>
    )
}
