import {Bar, BarChart, CartesianGrid, XAxis, YAxis} from "recharts"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import {ChartContainer, ChartTooltip, type ChartConfig} from "@/components/ui/chart"
import {formatAmount, monthName, type ReportData} from "../utils/report"

type Point = { month: string; amount: number; change: number | null }

const config = {
    amount: {label: "Amount", color: "var(--foreground)"},
} satisfies ChartConfig

// The box that shows up when you click a bar
function MonthTooltip({active, payload}: {
    active?: boolean
    payload?: readonly { payload: Point }[]
}) {
    if (!active || !payload?.length) return null
    const {month, amount, change} = payload[0].payload

    return (
        <div className="bg-background rounded-lg border p-3 text-sm shadow-md">
            <p className="font-medium">{month}</p>
            <p>You spent {formatAmount(amount)}.</p>
            {change !== null && change !== 0 && (
                <p>
                    That is {formatAmount(Math.abs(change))} {change > 0 ? "more" : "less"} than
                    the month before.
                </p>
            )}
            {change === 0 && <p>The same as the month before.</p>}
        </div>
    )
}

export function MonthlyBarChart({totals}: { totals: ReportData["totalsByMonth"] }) {
    const months = Object.keys(totals).map(Number).sort((a, b) => a - b)
    if (months.length === 0) return null

    const data: Point[] = months.map((month) => {
        const before = totals[month - 1]
        return {
            month: monthName(month),
            amount: totals[month],
            change: before === undefined ? null : totals[month] - before,
        }
    })

    return (
        <Card>
            <CardHeader>
                <CardTitle>Spending per month</CardTitle>
                <CardDescription>Click a bar to see more.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={config} className="h-64 w-full">
                    <BarChart data={data}>
                        <CartesianGrid vertical={false}/>
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(name: string) => name.slice(0, 3)}
                        />
                        <YAxis tickLine={false} axisLine={false}/>
                        <ChartTooltip trigger="click" content={<MonthTooltip/>}/>
                        <Bar dataKey="amount" fill="var(--color-amount)" radius={4} cursor="pointer"/>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}