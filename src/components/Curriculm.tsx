'use client'
import React, { useRef, useState } from 'react'
import { HeadingSecondary } from './ui/HeadingSecondary'
import ProgressBar from './ui/ProgressBar'
import { FileText } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation'
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { CourseWeek, Lesson } from '@/types';
export default function Curriculm({ data }: { data: CourseWeek[] }) {
    const curriculmRef = useRef<HTMLDivElement | null>(null);

    useScrollToSection('curriculm', curriculmRef)
    return (
        <section
            ref={curriculmRef}
            className='w-[90%] mx-auto h-full flex flex-col  '>
            {/* header */}
            <HeadingSecondary>Topics of This Course</HeadingSecondary>
            {/* ProgressBar */}
            <ProgressBar progress={63} />
            {/* items */}
            <Iems items={data} />
        </section>
    )
}



/**
 * Renders a section containing a list of topics
 * @param {{ items: CourseWeek[] }} props
 * @returns {React.ReactElement} A section containing a list of topics
 */




function Iems({ items }: { items: CourseWeek[] }) {

    const ItemmRef = useRef<HTMLDivElement[]>([]);

    const router = useRouter()
    const [openSections, setOpenSections] = useState<boolean[]>([]);


    const handlers: Record<string, (data: Lesson) => void> = {
        pdf: (data) => router.push(`/?pdf=open&file=${data.pdf}`, { scroll: false }),
        exam: (data) => router.push(`/?exam=open&id=${data.exam}`, { scroll: false }),
    };

    const open_pdf = (data: Lesson) => {
        (Object.keys(handlers) as (keyof Lesson)[]).forEach((key) => {
            if (data[key]) handlers[key](data);
        });
    }




    const toggle_open_section = (index: number) => {
        const el = ItemmRef.current[index];
        if (el) {
            el.classList.toggle("h-0");
            el.classList.toggle("h-98");
            setOpenSections(prev => {
                const newState = [...prev];
                newState[index] = !newState[index];
                return newState;
            });
        }
    };
    return (
        <section className='flex flex-col w-full h-full gap-5 mt-7'>
            {items.map((item: CourseWeek, index) => (
                <section className='flex flex-col border px-4 py-6 gap-3' key={item.id} >
                    <div className='flex items-center justify-between'>
                        <HeadingSecondary className=' md:text-lg font-semibold'>{item.week}</HeadingSecondary>
                        <span
                            className="p-2  lg:hidden cursor-pointer select-none transition-transform duration-800"
                            onClick={() => toggle_open_section(index)}
                        >
                            {openSections[index] ? '+' : '-'}
                        </span>

                    </div>
                    <div

                        className='transition-all  duration-300 overflow-hidden h-98'
                        ref={(el) => {
                            if (el) ItemmRef.current[index] = el;
                        }}
                    >
                        <p className='text-secondary-foreground text-sm font-semibold'>
                            {item.title}
                        </p>

                        <ul className={`flex flex-col  mt-2 `}>
                            {item.lessons.map((lesson, index) => (
                                <li
                                    key={index}
                                    onClick={() => open_pdf(lesson)}
                                    className={` text-secondary-foreground ${lesson.pdf || lesson.exam ? 'cursor-pointer text-blue-500' : ''}  flex py-3  items-center  border-t gap-2 text-sm font-semibold`}>
                                    <FileText size={15} className=' text-secondary-foreground' />
                                    <p className='flex-1 '> {lesson.name}</p>
                                    {
                                        lesson.locked && (
                                            <Image src='/closed-lock-svgrepo-com.svg' width={15} height={15} alt='lock' />
                                        )
                                    }
                                    {
                                        !lesson.locked && (
                                            <div className='flex w-fit items-center justify-end  flex-wrap gap-2 text-xs'>
                                                <span className='p-1 rounded-md text-success bg-success/10'>QUESTIONS {lesson.questions}</span>
                                                <span className='p-1 px-2 rounded-md text-error bg-error/10'> MINUTES {lesson.minutes}</span>
                                            </div>
                                        )
                                    }


                                </li>
                            ))}
                        </ul>
                    </div>

                </section>
            ))}
        </section>


    )

}