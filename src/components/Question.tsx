
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { ArrowRight } from 'lucide-react'

import { CircleQuestionMark } from "lucide-react"
import { Textarea } from "./ui/textarea"

const formSchema = z.object({
    Question: z.string().min(2),
})
export default function Question() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            Question: "",
        },
    })
    function onSubmit(values: z.infer<typeof formSchema>) {
        form.reset();
        console.log(values)
    }
    return (
        <Dialog>
            <form>
                <DialogTrigger className='text-primary-foreground border cursor-pointer p-3 max-h-dvh overflow-auto rounded-full text-sm font-semibold'>
                    <CircleQuestionMark size={18} />
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <DialogHeader>
                                <DialogTitle>Ask a Question</DialogTitle>
                                <DialogDescription>
                                    After writing your question, please click on &quot;Send Question&quot;.
                                </DialogDescription>

                            </DialogHeader>

                            <FormField
                                control={form.control}
                                name="Question"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Question</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                rows={6}
                                                placeholder="ask a Question"
                                                {...field} />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button variant="outline">Cancel</Button>
                                </DialogClose>
                                <Button type="submit" className="text-white">
                                    Send Question
                                    <ArrowRight size={15} />
                                </Button>

                            </DialogFooter>
                        </form>
                    </Form>
                </DialogContent>
            </form>
        </Dialog>
    )
}
