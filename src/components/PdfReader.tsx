
'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Button } from './ui/button'


export default function PdfReader() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const popupParam = searchParams.get('pdf')
    const encodedFile = searchParams.get('file')
    const file = encodedFile ? decodeURIComponent(encodedFile) : null
    const [isOpen, setIsOpen] = useState(false)
    useEffect(() => {
        if (popupParam === 'open') setIsOpen(true)
        else setIsOpen(false)
    }, [popupParam])

    const closePopup = () => {
        setIsOpen(false)
        router.push(window.location.pathname , { scroll: false }) 
    }

    return (
        <>
            {isOpen && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white p-2 rounded-lg shadow-lg w-full h-full flex flex-col gap-2 text-center">
                        <iframe
                            src={file || ''}
                            className="w-full h-full"
                            title="PDF Viewer"
                            loading="lazy"
                        />
                        <Button
                            className='text-white'
                            onClick={closePopup}

                        >
                            إغلاق
                        </Button>
                    </div>
                </div>
            )}
        </>


    )
}
