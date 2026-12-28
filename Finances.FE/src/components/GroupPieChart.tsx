import { Pie, PieChart } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart";
import { formatAmount, monthName, type ReportData } from "../utils/report";
import {GROUP_CSS_ID} from "@/utils/categoryColors";

type Props = { categories: ReportData["categories"]; month: number }

const config = {} satisfies ChartConfig;

export function GroupPieChart({ categories, month }: Props) {
    if (categories.length === 0) return null

    const totals = new Map(categories.map((c) => [c.groupName, c.groupTotal]))

    const data = [...totals]
        .sort((a, b) => b[1] - a[1])
        .map(([name, total]) => {
            const groupId = GROUP_CSS_ID[name] ?? "other"
            return {name, total, fill: `color-mix(in oklab, var(--cat-${groupId}-fg) 90%, transparent)`}
        })

    return (
        <Card>
            <CardHeader>
                <CardTitle>{monthName(month)} expenses by group</CardTitle>
            </CardHeader>
            <CardContent className="grid items-center gap-4 sm:grid-cols-2">
                <ChartContainer config={config} className="aspect-auto h-56 w-full min-w-0">
                    <PieChart>
                        <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
                        <Pie data={data} dataKey="total" nameKey="name" />
                    </PieChart>
                </ChartContainer>
                <ul className="space-y-2 text-sm">
                    {data.map((group) => (
                        <li key={group.name} className="flex items-center gap-2">
                            <span className="size-3 rounded-sm" style={{ background: group.fill }} />
                            <span className="flex-1">{group.name}</span>
                            <span className="font-medium">{formatAmount(group.total)}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    )
}