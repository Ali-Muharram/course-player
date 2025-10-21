'use client'

import { useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

export function useScrollToSection(sectionName: string, ref: React.RefObject<HTMLElement | null>) {
    const searchParams = useSearchParams()
    const router = useRouter()

    useEffect(() => {
        const section = searchParams.get('section')

        if (section === sectionName && ref.current) {
            ref.current.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            })

            const timeout = setTimeout(() => {
                const url = new URL(window.location.href)
                url.searchParams.delete('section')
                router.replace(url.pathname + url.search, { scroll: false })
            }, 800)

            return () => clearTimeout(timeout)
        }
    }, [searchParams, router, sectionName, ref])
}
