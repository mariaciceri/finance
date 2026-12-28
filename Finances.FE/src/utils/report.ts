export type ReportData = {
    totalsByMonth: Record<string, number>
    categories: {
        categoryName: string
        groupName: string
        categoryTotal: number
        groupTotal: number
    }[]
    lastTwoMonths: { category: string; month: number; amount: number }[]
}

export const monthName = (month: number) =>
    new Date(2000, month - 1, 1).toLocaleString("en-GB", { month: "long" })

export const formatAmount = (amount: number) => 
    amount.toLocaleString("sv-SE")

export function getLastTwoMonths(rows: ReportData["lastTwoMonths"]) {
    const months = rows.map((row) => row.month)
    const latest =
        months.includes(1) && months.includes(12) ? 1 : Math.max(...months)
    const previous = latest === 1 ? 12 : latest - 1
    return { latest, previous }
}