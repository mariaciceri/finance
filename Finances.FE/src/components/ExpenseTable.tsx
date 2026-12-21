import {Badge} from "@/components/ui/badge"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {buttonVariants} from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import {useCategories} from "@/hooks/useCategories"
import {GROUP_CSS_ID} from "@/utils/categoryColors"
import type {Expense} from "@/utils/types.ts";
import {format, parseISO} from "date-fns";

export const CURRENCY = "SEK"

export function formatMoney(value: number) {
    return new Intl.NumberFormat(undefined, {style: "currency", currency: CURRENCY}).format(value)
}

export function CategoryBadge({category}: { category: string }) {
    const {data: categories} = useCategories()
    const groupName = categories?.find((c) => c.name === category)?.groupName
    const groupId = (groupName && GROUP_CSS_ID[groupName]) ?? "other"
    
    return (
        <Badge
            variant="outline"
            className={`cat-badge cat-${groupId} border-transparent font-medium rounded-sm`}>
            {category}
        </Badge>
    )
}

export function ExpenseTable({expenses, onEdit, onDelete}: {
    expenses: Expense[]
    onEdit: (expense: Expense) => void
    onDelete: (expense: Expense) => void
}) {
    const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date))

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="hidden md:table-cell">Description</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="w-10"></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {sorted.map((expense) => (
                    <TableRow key={expense.id}>
                        <TableCell className="whitespace-nowrap">{format(parseISO(expense.date), "MMM d")}</TableCell>
                        <TableCell className="font-medium">{expense.name}</TableCell>
                        <TableCell>
                            <CategoryBadge category={expense.category}/>
                        </TableCell>
                        <TableCell className="hidden max-w-xs truncate text-muted-foreground md:table-cell">
                            {expense.description}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">{formatMoney(expense.amount)}</TableCell>
                        <TableCell className="text-right">
                            <DropdownMenu>
                                <DropdownMenuTrigger
                                    className={buttonVariants({variant: "ghost", size: "icon"})}
                                    aria-label="Expense actions"
                                >
                                    ⋯
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => onEdit(expense)}>Edit</DropdownMenuItem>
                                    <DropdownMenuItem variant="destructive" onClick={() => onDelete(expense)}>
                                        Delete
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}