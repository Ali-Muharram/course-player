import React from 'react'
import { HeadingSecondary } from './ui/HeadingSecondary'
import { Clock3, Globe, GraduationCap, LibraryBig } from 'lucide-react'
import data from '../app/data.json'
import type { Materials_items_type, Materials } from '@/types'

const Materials_items: Materials_items_type[] = [
    { id: 1, name: "Duration", icon: Clock3, data_key: "Duration" },
    { id: 2, name: "Duration", icon: Clock3, data_key: "Duration" },
    { id: 3, name: "Lessons", icon: LibraryBig, data_key: "Lessons" },
    { id: 4, name: "Lessons", icon: LibraryBig, data_key: "Lessons" },
    { id: 5, name: "Enrolled", icon: GraduationCap, data_key: "Enrolled" },
    { id: 6, name: "Enrolled", icon: GraduationCap, data_key: "Enrolled" },
    { id: 7, name: "Language", icon: Globe, data_key: "Language" },
    { id: 8, name: "Language", icon: Globe, data_key: "Language" },
];
export default function Materials() {
    return (
        <section className=' flex flex-col gap-5 px-5 lg:px-2'>
            <HeadingSecondary>Course Materials</HeadingSecondary>
            <Items data={data.materials} />Materials_items_type

        </section>

    )
}



function Items({ data }: { data: Materials }) {
    return (
        <section className=' w-full h-fit p-5 bg-white rounded shadow-lg grid lg:grid-cols-2 divide-y divide-gray-200 lg:gap-x-40'>
            {
                Materials_items.map((item) => (
                    <div key={item.id} className={` ${item.id % 2 === 0 ? 'hidden lg:flex' : ''}  flex w-full justify-between   gap-2 py-5  px-3 `}>
                        <div className='flex items-center gap-2 text-secondary-foreground'>
                            <item.icon size={20} />
                            <p className='text-lg '>{item.name}</p>
                        </div>
                        <p className='text-lg text-black '>{data[item.data_key]}</p>

                    </div>
                ))
            }
        </section>
    )
}