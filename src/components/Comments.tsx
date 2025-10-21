import React, { useRef } from 'react'
import { HeadingSecondary } from './ui/HeadingSecondary'
import data from '../app/data.json'
import Image from 'next/image'
import CommentsForm from './CommentsForm';
import { useScrollToSection } from '@/hooks/useScrollToSection'
import { StudentComment } from '@/types';
export default function Comments() {
    const CommentsRef = useRef<HTMLDivElement | null>(null);
    useScrollToSection('comments', CommentsRef)
    return (
        <section
            ref={CommentsRef}
            className=' flex flex-col gap-2 px-5 lg:px-2'>
            <HeadingSecondary>Comments</HeadingSecondary>
            <Items />
            <CommentsForm />
        </section>
    )
}


function Items() {
    return (
        <section className='w-full flex flex-col   divide-y divide-gray-200'>
            {data.comments.map((comment: StudentComment) => (
                <div key={comment.id} className='flex item-center py-8 gap-2  '>
                    <div>
                        <Image
                            className='rounded-full'
                            src={comment.avatar}
                            width={85} height={85}
                            alt={comment.studentsName}

                        />
                    </div>

                    <div className='flex flex-col gap-1 px-5 text-secondary-foreground'>
                        <span className='font-semibold text-lg'> {comment.studentsName}</span>
                        <span className='text-sm lg:text-base' >{comment.date}</span>
                        <span className="text-sm lg:text-base mt-3">{comment.comment}</span>

                    </div>
                </div>
            ))

            }
        </section>
    )
}
