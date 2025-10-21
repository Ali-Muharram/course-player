
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { getProgressMessage } from "@/utils/getProgressMessage"
import { AlignEndHorizontal } from 'lucide-react'
import datta from "@/app/data.json"

export default function Leaderboard() {

    return (
        <Dialog>

            <DialogTrigger className='text-primary-foreground border cursor-pointer p-3 rounded-full text-sm font-semibold'>
                <AlignEndHorizontal size={18} />
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] max-h-dvh overflow-auto">

                <DialogHeader>
                    <DialogTitle>َCourse Name Shown Here</DialogTitle>
                    <DialogDescription>
                        Leaderboard
                    </DialogDescription>

                </DialogHeader>
                <section className="text-center bg-header p-2">
                    {getProgressMessage(datta.progress)}
                </section>
                <section className="bg-header rounded-md flex flex-col gap-3 p-5">
                    {
                        Array.from({ length: 6 }, (_, index) => (

                            <div key={index} className=" bg-white p-5 border rounded-md">
                                {index + 1}
                            </div>
                        ))

                    }
                </section>


            </DialogContent>

        </Dialog>
    )
}
