"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { verificationSchema, VerificationFormData } from "../schemas"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { ChevronRight } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "sonner"

interface StepVerificationProps {
    defaultValues?: Partial<VerificationFormData>
    onNext: (data: VerificationFormData) => void
}
export function StepVerification({ defaultValues, onNext }: StepVerificationProps) {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [emailTimer, setEmailTimer] = useState(30)
    const [phoneTimer, setPhoneTimer] = useState(30)

    const form = useForm<VerificationFormData>({
        resolver: zodResolver(verificationSchema),
        defaultValues: {
            email: "",
            phone: "",
            emailOtp: "",
            phoneOtp: "",
            ...defaultValues,
        },
    })

    useEffect(() => {
        const storedEmail = localStorage.getItem("email")
        const storedPhone = localStorage.getItem("phone")

        if (!storedEmail || !storedPhone) {
            toast.error("Registration details not found. Please register again.")
            router.push("/auth/register")
            return
        }

        setEmail(storedEmail)
        setPhone(storedPhone)

        // Set form values for validation
        form.setValue("email", storedEmail)
        form.setValue("phone", storedPhone)
    }, [router, form])

    useEffect(() => {
        if (emailTimer > 0) {
            const interval = setInterval(() => setEmailTimer((t) => t - 1), 1000)
            return () => clearInterval(interval)
        }
    }, [emailTimer])

    useEffect(() => {
        if (phoneTimer > 0) {
            const interval = setInterval(() => setPhoneTimer((t) => t - 1), 1000)
            return () => clearInterval(interval)
        }
    }, [phoneTimer])


    const handleResendEmailOtp = () => {
        // if (!email) return toast.error("Email not found")
        // console.log("Resending OTP to email:", email)
        // setEmailTimer(30)
        // toast.success("Email OTP resent")
    }

    const handleResendPhoneOtp = () => {
        // if (!phone) return toast.error("Phone number not found")
        // console.log("Resending OTP to phone:", phone)
        // setPhoneTimer(30)
        // toast.success("Phone OTP resent")
    }

    const onSubmit = (data: VerificationFormData) => {
        // if (data.emailOtp !== "123456" || data.phoneOtp !== "123456") {
        //     toast.error("Invalid OTPs! Use 123456 for demo.")
        //     return
        // }

        onNext({
            ...data,
            email,
            phone,
        })
    }

    return (
        <Card className="w-full max-w-lg mx-auto">
            <CardHeader>
                <CardTitle>Verification</CardTitle>
                <CardDescription>
                    Enter the OTPs sent to your registered email and phone number.
                </CardDescription>
            </CardHeader>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="space-y-6">
                        {/* Email OTP */}
                        <FormField
                            control={form.control}
                            name="emailOtp"
                            render={({ field }) => (
                                <FormItem>
                                    <div className="flex items-center justify-between">
                                        <FormLabel>Email OTP</FormLabel>
                                        <Button
                                            type="button"
                                            variant="link"
                                            onClick={handleResendEmailOtp}
                                            disabled={emailTimer > 0}
                                        >
                                            {emailTimer > 0 ? `Resend in ${emailTimer}s` : "Resend"}
                                        </Button>
                                    </div>
                                    <FormControl>
                                        <Input placeholder="Enter 6-digit OTP" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Phone OTP */}
                        <FormField
                            control={form.control}
                            name="phoneOtp"
                            render={({ field }) => (
                                <FormItem>
                                    <div className="flex items-center justify-between">
                                        <FormLabel>Phone OTP</FormLabel>
                                        <Button
                                            type="button"
                                            variant="link"
                                            onClick={handleResendPhoneOtp}
                                            disabled={phoneTimer > 0}
                                        >
                                            {phoneTimer > 0 ? `Resend in ${phoneTimer}s` : "Resend"}
                                        </Button>
                                    </div>
                                    <FormControl>
                                        <Input placeholder="Enter 6-digit OTP" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>

                    <CardFooter className="flex justify-end">
                        <Button type="submit">
                            Next Step <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    )
}
