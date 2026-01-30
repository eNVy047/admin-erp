"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { registrationSchema, RegistrationFormData } from "../schemas"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel, FieldError, FieldGroup, FieldSet, FieldLegend } from "@/components/ui/field"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronRight } from "lucide-react"

interface StepRegistrationProps {
    defaultValues: Partial<RegistrationFormData>
    onNext: (data: RegistrationFormData) => void
}

export function StepRegistration({ defaultValues, onNext }: StepRegistrationProps) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegistrationFormData>({
        resolver: zodResolver(registrationSchema),
        defaultValues: {
            ...defaultValues,
            // Ensure dates are converted safely if coming from string? For now assuming match.
        },
    })

    const onSubmit = (data: RegistrationFormData) => {
        onNext(data)
    }

    return (
        <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Registration Details</CardTitle>
                <CardDescription>
                    Please provide your government-recognized registration information.
                </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit(onSubmit)}>
                <CardContent className="space-y-6">
                    <FieldSet>
                        <FieldLegend>School / University Registration</FieldLegend>
                        <FieldGroup className="grid md:grid-cols-2 gap-4">
                            <Field>
                                <FieldLabel>Registration Number</FieldLabel>
                                <Input placeholder="e.g. REG-2024-001" {...register("schoolRegNumber")} />
                                <FieldError errors={[errors.schoolRegNumber]} />
                            </Field>
                            <Field>
                                <FieldLabel>Date of Registration</FieldLabel>
                                <Input type="date" {...register("schoolRegDate", { valueAsDate: true })} />
                                <FieldError errors={[errors.schoolRegDate]} />
                            </Field>
                            <Field className="md:col-span-2">
                                <FieldLabel>Registration Certificate</FieldLabel>
                                <Input
                                    type="file"
                                    className="cursor-pointer"
                                    // React Hook Form file handling is tricky, simplified here
                                    {...register("schoolRegCert")}
                                />
                                <FieldError errors={[errors.schoolRegCert as any]} />
                            </Field>
                        </FieldGroup>
                    </FieldSet>

                    <FieldSet>
                        <FieldLegend>Affiliation / Accreditation</FieldLegend>
                        <FieldGroup className="grid md:grid-cols-2 gap-4">
                            <Field>
                                <FieldLabel>Board / University Name</FieldLabel>
                                <Input placeholder="e.g. CBSE, Oxford University" {...register("affiliationBoard")} />
                                <FieldError errors={[errors.affiliationBoard]} />
                            </Field>
                            <Field>
                                <FieldLabel>Affiliation Number</FieldLabel>
                                <Input placeholder="e.g. AFF-998877" {...register("affiliationNumber")} />
                                <FieldError errors={[errors.affiliationNumber]} />
                            </Field>
                            <Field className="md:col-span-2">
                                <FieldLabel>Affiliation Certificate</FieldLabel>
                                <Input type="file" {...register("affiliationCert")} />
                            </Field>
                        </FieldGroup>
                    </FieldSet>

                    <FieldSet>
                        <FieldLegend>Trust / Society / Company</FieldLegend>
                        <FieldGroup>
                            <Field>
                                <FieldLabel>Trust Registration Number</FieldLabel>
                                <Input placeholder="e.g. TRUST-123456" {...register("trustRegNumber")} />
                                <FieldError errors={[errors.trustRegNumber]} />
                            </Field>
                            <Field>
                                <FieldLabel>Registration Document</FieldLabel>
                                <Input type="file" {...register("trustRegCert")} />
                            </Field>
                        </FieldGroup>
                    </FieldSet>
                </CardContent>
                <CardFooter className="flex justify-end">
                    <Button type="submit">
                        Next Step <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                </CardFooter>
            </form>
        </Card>
    )
}
