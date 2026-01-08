import { AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface ErrorStateProps {
    message?: string
    onRetry?: () => void
}

export function ErrorState({
    message = "Failed to load data. Please try again.",
    onRetry
}: ErrorStateProps) {
    return (
        <Card className="border-destructive">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                    <AlertCircle className="h-5 w-5" />
                    Error
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{message}</p>
                {onRetry && (
                    <Button onClick={onRetry} variant="outline">
                        Retry
                    </Button>
                )}
            </CardContent>
        </Card>
    )
}
