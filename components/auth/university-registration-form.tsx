"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Upload, Building2, MapPin, Phone, Mail, Lock } from "lucide-react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldError,
} from "@/components/ui/field"
import { fetcher } from "@/lib/api"
import { toast } from "sonner"

const formSchema = z.object({
    universityName: z.string().min(2, "University name must be at least 2 characters"),
    address: z.string().min(10, "Address must be at least 10 characters"),
    contactEmail: z.string().email("Invalid email address"),
    contactPhone: z.string().min(10, "Phone number must be at least 10 digits"),
    password: z.string().min(6, "Password must be at least 6 characters"),
})

type FormValues = z.infer<typeof formSchema>

export function UniversityRegistrationForm({ className, ...props }: React.ComponentProps<"form">) {
    const [logoPreview, setLogoPreview] = useState<string | null>(null)
    const router = useRouter()

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
    })

    const onSubmit = async (data: FormValues) => {
        try {
            // Map form data to backend expected payload
            const payload = {
                fullName: data.universityName,
                email: data.contactEmail,
                password: data.password,
                address: data.address,
                phone: {
                    countryCode: "+91", // Default to India for now, or make it dynamic if needed
                    number: data.contactPhone
                },
                role: "OWNER" // Assuming university registration creates an OWNER
            }

            const response = await fetcher("/auth/register", {
                method: "POST",
                body: JSON.stringify(payload),
            })

            // Save details for setup verification step
            localStorage.setItem("email", data.contactEmail)
            localStorage.setItem("phone", data.contactPhone)

            // Save tokens for authentication
            if (response?.data?.accessToken) {
                localStorage.setItem("accessToken", response.data.accessToken)
            }
            if (response?.data?.refreshToken) {
                localStorage.setItem("refreshToken", response.data.refreshToken)
            }

            toast.success("Registration successful! Proceeding to verification.")
            router.push("/auth/setup")
        } catch (error: any) {
            console.error("Registration error:", error)
            toast.error(error.message || "Registration failed. Please try again.")
        }
    }

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                setLogoPreview(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={cn("flex flex-col gap-6", className)} {...props}>
            <FieldGroup>
                <div className="flex flex-col items-center gap-1 text-center">
                    <h1 className="text-2xl font-bold">University Registration</h1>
                    <p className="text-muted-foreground text-sm text-balance">
                        Enter details to register your university
                    </p>
                </div>

                {/* Logo Upload Section - Custom styling */}
                <div className="flex flex-col gap-4 items-center justify-center p-6 border-2 border-dashed rounded-lg bg-muted/50 w-full">
                    {logoPreview ? (
                        <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-background shadow-sm">
                            <img src={logoPreview} alt="Logo Preview" className="w-full h-full object-cover" />
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                            <div className="p-3 rounded-full bg-background shadow-xs">
                                <Upload className="w-6 h-6" />
                            </div>
                            <span className="text-xs font-medium">Upload Logo</span>
                        </div>
                    )}
                    <Input
                        type="file"
                        accept="image/*"
                        className="max-w-xs cursor-pointer text-xs"
                        onChange={handleLogoChange}
                    />
                </div>

                {/* University Name */}
                <Field>
                    <FieldLabel htmlFor="universityName">University Name</FieldLabel>
                    <div className="relative">
                        <Building2 className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            id="universityName"
                            placeholder="e.g. Springfield University"
                            className="pl-9"
                            {...register("universityName")}
                        />
                    </div>
                    <FieldError errors={[errors.universityName]} />
                </Field>

                {/* Address */}
                <Field>
                    <FieldLabel htmlFor="address">Address</FieldLabel>
                    <div className="relative">
                        {/* Removed icon from textarea container for better alignment with multiline input */}
                        <Textarea
                            id="address"
                            placeholder="Full university address..."
                            {...register("address")}
                        />
                    </div>
                    <FieldError errors={[errors.address]} />
                </Field>

                {/* Contact Email */}
                <Field>
                    <FieldLabel htmlFor="contactEmail">Contact Email</FieldLabel>
                    <div className="relative">
                        <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            id="contactEmail"
                            type="email"
                            placeholder="admin@university.edu"
                            className="pl-9"
                            {...register("contactEmail")}
                        />
                    </div>
                    <FieldError errors={[errors.contactEmail]} />
                </Field>

                {/* Contact Phone */}
                <Field>
                    <FieldLabel htmlFor="contactPhone">Contact Phone</FieldLabel>
                    <div className="relative">
                        <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            id="contactPhone"
                            placeholder="9876543210"
                            className="pl-9"
                            {...register("contactPhone")}
                        />
                    </div>
                    <FieldError errors={[errors.contactPhone]} />
                </Field>

                {/* Password */}
                <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <div className="relative">
                        <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            className="pl-9"
                            {...register("password")}
                        />
                    </div>
                    <FieldError errors={[errors.password]} />
                </Field>

                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Registering..." : "Register University"}
                </Button>
            </FieldGroup>
        </form>
    )
}
