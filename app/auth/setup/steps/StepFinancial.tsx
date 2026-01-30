"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { financialSchema, FinancialFormData } from "../schemas"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel, FieldError, FieldGroup, FieldSet, FieldLegend } from "@/components/ui/field"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronRight, ChevronLeft } from "lucide-react"

interface StepFinancialProps {
    defaultValues: Partial<FinancialFormData>
    onNext: (data: FinancialFormData) => void
    onBack: () => void
}

export function StepFinancial({ defaultValues, onNext, onBack }: StepFinancialProps) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FinancialFormData>({
        resolver: zodResolver(financialSchema),
        defaultValues,
    })

    const onSubmit = (data: FinancialFormData) => {
        onNext(data)
    }

    return (
        <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Financial Information</CardTitle>
                <CardDescription>
                    Required for fee collection and tax compliance.
                </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit(onSubmit)}>
                <CardContent className="space-y-6">
                    <FieldSet>
                        <FieldLegend>Tax Details</FieldLegend>
                        <FieldGroup className="grid md:grid-cols-2 gap-4">
                            <Field>
                                <FieldLabel>PAN / Tax ID</FieldLabel>
                                <Input placeholder="ABCDE1234F" className="uppercase" {...register("panNumber")} />
                                <FieldError errors={[errors.panNumber]} />
                            </Field>
                            <Field>
                                <FieldLabel>GST / VAT Number (Optional)</FieldLabel>
                                <Input placeholder="22AAAAA0000A1Z5" className="uppercase" {...register("gstNumber")} />
                                <FieldError errors={[errors.gstNumber]} />
                            </Field>
                        </FieldGroup>
                    </FieldSet>

                    <FieldSet>
                        <FieldLegend>Bank Account (Fee Collection)</FieldLegend>
                        <FieldGroup className="grid md:grid-cols-2 gap-4">
                            <Field className="md:col-span-2">
                                <FieldLabel>Account Holder Name</FieldLabel>
                                <Input placeholder="University Name or Trust Name" {...register("accountName")} />
                                <FieldError errors={[errors.accountName]} />
                            </Field>
                            <Field>
                                <FieldLabel>Bank Name</FieldLabel>
                                <Input placeholder="e.g. HDFC Bank" {...register("bankName")} />
                                <FieldError errors={[errors.bankName]} />
                            </Field>
                            <Field>
                                <FieldLabel>Account Number</FieldLabel>
                                <Input placeholder="e.g. 1234567890" {...register("accountNumber")} />
                                <FieldError errors={[errors.accountNumber]} />
                            </Field>
                            <Field>
                                <FieldLabel>IFSC / Sort Code</FieldLabel>
                                <Input placeholder="e.g. HDFC0001234" className="uppercase" {...register("ifscCode")} />
                                <FieldError errors={[errors.ifscCode]} />
                            </Field>
                            <Field>
                                <FieldLabel>Branch Name</FieldLabel>
                                <Input placeholder="e.g. Indiranagar Branch" {...register("branchName")} />
                                <FieldError errors={[errors.branchName]} />
                            </Field>
                        </FieldGroup>
                    </FieldSet>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Button type="button" variant="outline" onClick={onBack}>
                        <ChevronLeft className="mr-2 h-4 w-4" /> Back
                    </Button>
                    <Button type="submit">
                        Review <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                </CardFooter>
            </form>
        </Card>
    )
}
