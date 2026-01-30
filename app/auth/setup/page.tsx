"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { RegistrationFormData, FinancialFormData, SetupFormData, VerificationFormData } from "./schemas"
import { StepVerification } from "./steps/StepVerification"
import { StepRegistration } from "./steps/StepRegistration"
import { StepFinancial } from "./steps/StepFinancial"
import { StepReview } from "./steps/StepReview"
import { Progress } from "@/components/ui/progress"

import { submitSetupData } from "./setup.service"
import { toast } from "sonner"

export default function SetupPage() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState<Partial<SetupFormData>>({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleVerificationSubmit = (data: VerificationFormData) => {
        setFormData((prev) => ({ ...prev, ...data }))
        setStep(2)
    }

    const handleRegistrationSubmit = (data: RegistrationFormData) => {
        setFormData((prev) => ({ ...prev, ...data }))
        setStep(3)
    }

    const handleFinancialSubmit = (data: FinancialFormData) => {
        setFormData((prev) => ({ ...prev, ...data }))
        setStep(4)
    }

    const handleFinalSubmit = async () => {
        setIsSubmitting(true)
        try {
            await submitSetupData(formData)
            toast.success("University setup completed successfully!")
            router.push("/dashboard")
        } catch (error: any) {
            console.error("Setup failed:", error)
            toast.error(error.message || "Failed to save setup details. Please try again.")
        } finally {
            setIsSubmitting(false)
        }
    }

    const totalSteps = 4
    const progress = (step / totalSteps) * 100

    return (
        <div className="flex min-h-svh w-full flex-col items-center justify-center p-6 md:p-10 bg-muted/40">
            <div className="w-full max-w-3xl space-y-8">
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">University Setup</h1>
                    <p className="text-muted-foreground">
                        Let's get your institution registered and ready.
                    </p>
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                        <span className={step >= 1 ? "text-primary" : "text-muted-foreground"}>Verification</span>
                        <span className={step >= 2 ? "text-primary" : "text-muted-foreground"}>Registration</span>
                        <span className={step >= 3 ? "text-primary" : "text-muted-foreground"}>Financial</span>
                        <span className={step >= 4 ? "text-primary" : "text-muted-foreground"}>Review</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                </div>

                <div className="mt-8">
                    {step === 1 && (
                        <StepVerification
                            defaultValues={formData as VerificationFormData}
                            onNext={handleVerificationSubmit}
                        />
                    )}

                    {step === 2 && (
                        <StepRegistration
                            defaultValues={formData as RegistrationFormData}
                            onNext={handleRegistrationSubmit}
                        />
                    )}

                    {step === 3 && (
                        <StepFinancial
                            defaultValues={formData as FinancialFormData}
                            onNext={handleFinancialSubmit}
                            onBack={() => setStep(2)}
                        />
                    )}

                    {step === 4 && (
                        <StepReview
                            data={formData}
                            onSubmit={handleFinalSubmit}
                            onBack={() => setStep(3)}
                            isSubmitting={isSubmitting}
                        />
                    )}
                </div>
            </div>
        </div>
    )
}
