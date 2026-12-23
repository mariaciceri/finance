import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { formatAmount, getLastTwoMonths, monthName, type ReportData } from "../utils/report"

// The only part of the report that has color
function Change({ before, after }: { before?: number; after?: number }) {
    // Not used in one of the months: no percentage
    if (!before || !after) return <span className="text-muted-foreground">-</span>

    const percent = ((after - before) / before) * 100
    if (percent === 0) return <span>0%</span>

    const color =
        percent > 0 ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"

    return (
        <span className={color}>
      {percent > 0 ? "+" : ""}
            {percent.toFixed(1)}%
    </span>
    )
}

export function MonthComparison({ rows }: { rows: ReportData["lastTwoMonths"] }) {
    if (rows.length === 0) return null

    const { latest, previous } = getLastTwoMonths(rows)
    const names = [...new Set(rows.map((row) => row.category))]
    const amountFor = (name: string, month: number) =>
        rows.find((row) => row.category === name && row.month === month)?.amount

    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    {monthName(previous)} compared to {monthName(latest)}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Category</TableHead>
                            <TableHead className="text-right">{monthName(previous)}</TableHead>
                            <TableHead className="text-right">{monthName(latest)}</TableHead>
                            <TableHead className="text-right">Change</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {names.map((name) => {
                            const before = amountFor(name, previous)
                            const after = amountFor(name, latest)
                            return (
                                <TableRow key={name}>
                                    <TableCell className="whitespace-normal">{name}</TableCell>
                                    <TableCell className="text-right">{formatAmount(before ?? 0)}</TableCell>
                                    <TableCell className="text-right">{formatAmount(after ?? 0)}</TableCell>
                                    <TableCell className="text-right">
                                        <Change before={before} after={after} />
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}