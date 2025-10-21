"use client"
import React from 'react'
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"
import { ArrowRight } from 'lucide-react'
const formSchema = z.object({
    comment: z.string().min(2).max(50),
})
export default function CommentsForm() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            comment: "",
        },
    })
    function onSubmit(values: z.infer<typeof formSchema>) {
        // Do something with the form values.
        // ✅ This will be type-safe and validated.
        console.log(values)
    }
    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="comment"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <textarea
                                    className='bg-whie text-lg shadow-md p-5 placeholder:text-secondary-foreground/50 outline-none border-none ring-0'
                                    rows={6}
                                    placeholder="Write a comment"
                                    {...field} />
                            </FormControl>

                            <FormMessage  />
                        </FormItem>
                    )}
                />
                <button className='text-white cursor-pointer flex text-lg items-center gap-2 bg-primary px-10 py-4 rounded' type="submit">
                    Submi Reviewt
                    <ArrowRight size={15} />
                </button>
            </form>
        </Form>
    )
}
