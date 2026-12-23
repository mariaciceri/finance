import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatAmount, monthName, type ReportData } from "../utils/report"

type Props = { categories: ReportData["categories"]; month: number }

export function LatestMonthSummary({ categories, month }: Props) {
    if (categories.length === 0) return null

    // The group with the biggest total
    const topGroup = categories.reduce((best, row) =>
        row.groupTotal > best.groupTotal ? row : best
    )

    // The biggest category inside that group
    const topCategory = categories
        .filter((row) => row.groupName === topGroup.groupName)
        .reduce((best, row) =>
            row.categoryTotal > best.categoryTotal ? row : best
        )

    return (
        <Card>
            <CardHeader>
                <CardTitle>{monthName(month)} summary</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
                <div>
                    <p className="text-muted-foreground text-sm">Top category group</p>
                    <p className="font-medium">{topGroup.groupName}</p>
                    <p className="text-2xl font-semibold">
                        {formatAmount(topGroup.groupTotal)}
                    </p>
                </div>
                <div>
                    <p className="text-muted-foreground text-sm">Top category in it</p>
                    <p className="font-medium">{topCategory.categoryName}</p>
                    <p className="text-2xl font-semibold">
                        {formatAmount(topCategory.categoryTotal)}
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}