import React, { useCallback, useEffect, useState } from 'react'
import {
    Carousel,
    CarouselApi,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { Checkbox } from "@/components/ui/checkbox";
import { useSearchParams } from 'next/navigation';
import data from "@/app/data.json";
import type { exam } from '@/types';
type Answar = {
    id: number;
    answar: string;
};

export default function Questions(
    { api, setApi, setExam, setindex_item_item, Exam }: {
        api: CarouselApi | undefined;
        setApi: React.Dispatch<React.SetStateAction<CarouselApi | undefined>>;
        setExam: React.Dispatch<React.SetStateAction<exam | undefined>>;
        setindex_item_item: React.Dispatch<React.SetStateAction<number>>;
        Exam: exam | undefined;
    }) {
    const [answars, setAnswars] = useState<Answar[]>([]);
    const searchParams = useSearchParams();
    const popupParam = searchParams.get("exam");
    const encodedFile = searchParams.get("id");


    // 🔹 جلب المصفوفة من localStorage
    const getAnswar = useCallback((): Answar[] => {
        if (typeof window === "undefined") return [];
        const saved = localStorage.getItem("e" + Number(encodedFile));
        return saved ? JSON.parse(saved) : [];
    }, [encodedFile]);

    useEffect(() => {
        setExam(data.exams.find((item) => item.id === Number(encodedFile)));
        setAnswars(getAnswar);
    }, [popupParam, encodedFile, setExam, getAnswar]);



    React.useEffect(() => {
        if (!api) return;
        setindex_item_item(api.selectedScrollSnap());
        api.on("select", () => {
            setindex_item_item(api.selectedScrollSnap());
        });
    }, [api, setindex_item_item]);


    // 🔹 حفظ الاجابات
    function saveAnswar(items: Answar[]) {
        localStorage.setItem("e" + Number(encodedFile), JSON.stringify(items));
        setAnswars(getAnswar);
    }

    function addOrUpdateAnswar(id: number, answar: string) {
        const items = getAnswar();
        const index = items.findIndex((item) => item.id === id);

        if (index !== -1) {
            items[index].answar = answar;
        } else {
            items.push({ id, answar });
        }

        saveAnswar(items);
    }

    function hasAnswar(opt: string): boolean {
        return answars.some((item) => item.answar === opt);
    }

    return (
        <section className="relative w-full h-full   ">
            <Carousel
                className="h-full  flex  lg:py-2 "
                setApi={setApi}
                orientation="horizontal"
            >
                <CarouselContent className="min-h-full   ">
                    {Exam?.qu.map((item, index) => (
                        <CarouselItem
                            key={index}
                            className="basis-[95%] mx-auto -ml-4 min-h-full"
                        >
                            <div
                                className={`bg-white p-8 rounded-lg shadow-lg  min-h-full  ml-1`}
                            >
                                <span className="font-semibold text-lg">{index + 1}.</span>
                                <p className="font-semibold text-lg mb-4">
                                    {item?.question}
                                </p>
                                <div className="space-y-5 mt-5">
                                    {item?.options?.map((opt, i) => (
                                        <div
                                            onClick={() => addOrUpdateAnswar(index, opt)}
                                            key={i}
                                            className={`flex items-stretch justify-between cursor-pointer rounded-md overflow-hidden ${hasAnswar(opt) ? "bg-blue-500 text-white" : "group"
                                                }`}
                                        >
                                            <div className="border flex items-center justify-center shadow border-gray-200 p-4 group-hover:bg-gray-100">
                                                <Checkbox checked={hasAnswar(opt)} />
                                            </div>

                                            <span className="border flex-1 text-sm flex items-center shadow border-gray-200 p-4 group-hover:bg-gray-100">
                                                {opt}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </section>
    )
}
