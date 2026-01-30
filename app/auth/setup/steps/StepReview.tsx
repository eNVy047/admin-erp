"use client"

import { SetupFormData } from "../schemas"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react"

interface StepReviewProps {
    data: Partial<SetupFormData>
    onBack: () => void
    onSubmit: () => void
    isSubmitting?: boolean
}

export function StepReview({ data, onBack, onSubmit, isSubmitting }: StepReviewProps) {
    const formatDate = (date?: Date) => {
        if (!date) return "N/A"
        try {
            return new Date(date).toLocaleDateString()
        } catch (e) {
            return "Invalid Date"
        }
    }

    return (
        <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Review Information</CardTitle>
                <CardDescription>
                    Please verify your details before submitting.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="rounded-lg border p-4 space-y-4">
                    <h3 className="font-semibold flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        Registration Details
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="text-muted-foreground block">Reg. Number</span>
                            <span className="font-medium">{data.schoolRegNumber || "-"}</span>
                        </div>
                        <div>
                            <span className="text-muted-foreground block">Reg. Date</span>
                            <span className="font-medium">{formatDate(data.schoolRegDate)}</span>
                        </div>
                        <div>
                            <span className="text-muted-foreground block">Affiliation Board</span>
                            <span className="font-medium">{data.affiliationBoard || "-"}</span>
                        </div>
                        <div>
                            <span className="text-muted-foreground block">Trust Reg. No</span>
                            <span className="font-medium">{data.trustRegNumber || "-"}</span>
                        </div>
                    </div>
                </div>

                <div className="rounded-lg border p-4 space-y-4">
                    <h3 className="font-semibold flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        Financial Details
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="text-muted-foreground block">PAN Number</span>
                            <span className="font-medium">{data.panNumber || "-"}</span>
                        </div>
                        <div>
                            <span className="text-muted-foreground block">GST Number</span>
                            <span className="font-medium">{data.gstNumber || "N/A"}</span>
                        </div>
                        <div className="col-span-2">
                            <span className="text-muted-foreground block">Bank Details</span>
                            <span className="font-medium">
                                {data.bankName} - {data.accountNumber}
                                <br />
                                {data.accountName} ({data.ifscCode})
                            </span>
                        </div>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={onBack}>
                    <ChevronLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button onClick={onSubmit} disabled={isSubmitting} className="bg-green-600 hover:bg-green-700">
                    {isSubmitting ? "Submitting..." : "Submit Setup"} <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    )
}
