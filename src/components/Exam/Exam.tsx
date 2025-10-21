"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";


import React from "react";

import CountdownTimer from "../Timer";
import { ChevronLeft} from "lucide-react";
import { CarouselApi } from "../ui/carousel";
import Questions from "./Questions";
import Counter_questions from "./Counter_questions";
import { exam } from "@/types";


export default function Exam() {
    const [api, setApi] = useState<CarouselApi>();
    const [Exam, setExam] = useState<exam | undefined>({
        id: 0,
        name: "",
        qu: [],
    });
    const [index_item, setindex_item_item] = useState<number>(0);
    const searchParams = useSearchParams();
    const popupParam = searchParams.get("exam");
    const router = useRouter();



    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {


        setIsOpen(popupParam === "open");
    }, [popupParam]);
    // ✅ حدث فتح/إغلاق النافذة
    const handleOpenChange = (open: boolean) => {
        setIsOpen(open);
        if (!open) {
            router.replace(window.location.pathname, { scroll: false });
        }
    };

    return (
        <AlertDialog open={isOpen} onOpenChange={handleOpenChange}>
            <AlertDialogContent className="bg-[#4056b9] p-0 w-full flex flex-col max-h-dvh overflow-y-auto overflow-x-hidden  max-w-screen md:max-w-[400px] h-dvh md:h-fit rounded-none md:rounded-lg">
                <AlertDialogCancel asChild>
                    <button
                        className="absolute bg-transparent border-none ring-0 ring-offset-0 outline-none top-3 left-3 p-2 rounded-full outline-none "
                        aria-label="Close"
                    >
                        <ChevronLeft className=" size-6 text-white" />
                    </button>
                </AlertDialogCancel>
                <AlertDialogHeader className="w-full   mt-5 ">
                    <AlertDialogTitle className="absolute top-5 left-1/2 -translate-x-1/2 text-center text-white ">

                        <CountdownTimer />
                    </AlertDialogTitle>
                    {/* counter questions */}
                    <Counter_questions
                        Exam={Exam}
                        index_item={index_item}
                        api={api}
                    />
                </AlertDialogHeader>
                {/* questions */}
                <Questions
                    api={api}
                    setApi={setApi}
                    setExam={setExam}
                    setindex_item_item={setindex_item_item}
                    Exam={Exam}
                />

            </AlertDialogContent>
        </AlertDialog>
    );
}
