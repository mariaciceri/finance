import {type SubmitEvent, useEffect, useMemo, useState} from "react"
import {format, parseISO} from "date-fns"

import {Button, buttonVariants} from "@/components/ui/button"
import {Calendar} from "@/components/ui/calendar"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import {Input} from "@/components/ui/input"
import {Label} from "@/components/ui/label"
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover"
import {Textarea} from "@/components/ui/textarea"
import {cn} from "@/lib/utils"

import type {NewExpense, Category, Expense} from "@/utils/types"
import {useCategories} from "@/hooks/useCategories"

interface AddExpenseModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onSave: (expense: NewExpense) => void
    expense?: Expense | null
}

export function AddExpenseModal({open, onOpenChange, onSave, expense}: AddExpenseModalProps) {
    const [name, setName] = useState("")
    const [amount, setAmount] = useState("")
    const [description, setDescription] = useState("")
    const [date, setDate] = useState<Date>(new Date())
    const {data: categories} = useCategories()
    const [categoryId, setCategoryId] = useState<number | null>(null)
    const [dateOpen, setDateOpen] = useState(false)
    const [categoryOpen, setCategoryOpen] = useState(false)
    const [errors, setErrors] = useState<{ name?: string; amount?: string; category?: string }>({})

    const selectedCategory = categories?.find((c: Category) => c.id === categoryId)

    useEffect(() => {
        if (open) {
            setName(expense?.name ?? "")
            setAmount(expense ? String(expense.amount) : "")
            setDescription(expense?.description ?? "")
            setDate(expense ? parseISO(expense.date) : new Date())
            setCategoryId(categories?.find((c) => c.name === expense?.category)?.id ?? null)
            setErrors({})
        }
    }, [open, expense])

    const groups = useMemo(() => {
        const map = new Map<string, Category[]>()
        if (categories) {
            for (const c of categories) {
                map.set(c.groupName, [...(map.get(c.groupName) ?? []), c])
            }
        }
        return Array.from(map, ([title, items]) => ({title, items}))
    }, [categories])

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()

        const parsedAmount = Number(amount)
        const newErrors: typeof errors = {}

        if (!name.trim()) newErrors.name = "Add a name."
        if (!amount || Number.isNaN(parsedAmount) || parsedAmount <= 0)
            newErrors.amount = "Enter an amount above 0."
        if (categoryId === null) newErrors.category = "Pick a category."
        setErrors(newErrors)

        if (Object.keys(newErrors).length > 0) return

        onSave({
            name: name.trim(),
            amount: parsedAmount,
            description: description.trim(),
            date: `${format(date, "yyyy-MM-dd")}T00:00:00Z`,
            categoryId: categoryId!,
        })
        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{expense ? "Edit expense" : "Add expense"}</DialogTitle>
                    <DialogDescription>Write down what you spent money on.</DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="grid gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="expense-name">Name</Label>
                        <Input
                            id="expense-name"
                            value={name}
                            maxLength={50}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Weekly shop"
                        />
                        <p className="text-right text-xs text-muted-foreground">{name.length}/50</p>
                        {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="expense-amount">Amount</Label>
                        <Input
                            id="expense-amount"
                            type="number"
                            inputMode="decimal"
                            min="0"
                            step="0.01"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0.00"
                        />
                        {errors.amount && <p className="text-sm text-destructive">{errors.amount}</p>}
                    </div>

                    <div className="grid gap-2">
                        <Label>Date</Label>
                        <Popover open={dateOpen} onOpenChange={setDateOpen} modal>
                            <PopoverTrigger
                                className={cn
                                (buttonVariants({variant: "outline"}),
                                    "w-full justify-start font-normal"
                                )}
                            >
                                {format(date, "PPP")}
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    mode="single"
                                    selected={date}
                                    defaultMonth={date}
                                    onSelect={(d) => {
                                        if (d) {
                                            setDate(d)
                                            setDateOpen(false)
                                        }
                                    }}
                                    disabled={(d) => d > endOfToday}
                                />
                            </PopoverContent>
                        </Popover>
                    </div>

                    <div className="grid gap-2">
                        <Label>Category</Label>
                        <Popover open={categoryOpen} onOpenChange={setCategoryOpen} modal>
                            <PopoverTrigger
                                role="combobox"
                                aria-expanded={categoryOpen}
                                className={cn
                                (buttonVariants({variant: "outline"}),
                                    "w-full justify-between font-normal")}
                            >
                                {selectedCategory?.name || "Select a category"}
                                <span className="ml-2 opacity-50">▾</span>
                            </PopoverTrigger>
                            <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
                                <Command>
                                    <CommandInput placeholder="Search categories..."/>
                                    <CommandList>
                                        <CommandEmpty>No category found.</CommandEmpty>
                                        {groups.map((group) => (
                                            <CommandGroup key={group.title} heading={group.title}>
                                                {group.items.map((c) => (
                                                    <CommandItem
                                                        key={c.id}
                                                        value={c.name}
                                                        keywords={[group.title]}
                                                        onSelect={() => {
                                                            setCategoryId(c.id)
                                                            setCategoryOpen(false)
                                                        }}
                                                    >
                                                        <span
                                                            className={cn("mr-2 w-4", categoryId === c.id  ? "opacity-100" : "opacity-0")}>
                                                            ✓
                                                        </span>
                                                        {c.name}
                                                    </CommandItem>
                                                ))}
                                            </CommandGroup>
                                        ))}
                                    </CommandList>
                                </Command>
                            </PopoverContent>
                        </Popover>
                        {errors.category && <p className="text-sm text-destructive">{errors.category}</p>}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="expense-description">Description</Label>
                        <Textarea
                            id="expense-description"
                            value={description}
                            maxLength={200}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Optional notes"
                            rows={2}
                        />
                        <p className="text-right text-xs text-muted-foreground">{description.length}/200</p>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit">
                            Save expense
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}