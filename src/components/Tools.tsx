import { LibraryBig, MessageCircleMore } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import Question from './Question'
import Leaderboard from './Leaderboard'


export default function Tools() {
    return (
        <section className='w-full flex px-2 items-center gap-5'>
            <Link scroll={false} href={'?section=curriculm'} className='text-primary-foreground border  p-3 rounded-full text-sm font-semibold'>
                <LibraryBig size={18} className='text-foreground/50' />
            </Link>
            <Link scroll={false} href={'?section=comments'} className='text-primary-foreground border  p-3 rounded-full text-sm font-semibold'>
                <MessageCircleMore size={18} className='text-foreground/50' />
            </Link>

            <Question />
            <Leaderboard />
        </section>
    )
}
