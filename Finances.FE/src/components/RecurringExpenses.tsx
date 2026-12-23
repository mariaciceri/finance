import {useState, type SubmitEvent} from "react"
import {Button} from "@/components/ui/button"
import {Input} from "@/components/ui/input"
import {Label} from "@/components/ui/label"
import {Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle} from "@/components/ui/dialog"
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "@/components/ui/dropdown-menu"
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover"
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList} from "@/components/ui/command"
import {toast} from "@/components/ui/toast"
import {useCategories} from "@/hooks/useCategories"
import {useAddRecurring, useDeleteRecurring, useEditRecurring, useRecurring} from "@/hooks/useRecurring"
import type {RecurringExpense} from "@/utils/recurring.ts"
import {useAuth} from "@clerk/react";

function showError() {
    toast.add({type: "destructive", title: "Something went wrong", description: "Please try again."})
}

function RecurringDialog({expense, onClose}: { expense: RecurringExpense | null, onClose: () => void }) {
    const {userId} = useAuth();
    const {data: categories = []} = useCategories()
    const add = useAddRecurring(userId ?? null)
    const edit = useEditRecurring(userId ?? null);

    const [name, setName] = useState(expense?.name ?? "")
    const [amount, setAmount] = useState(expense ? String(expense.amount) : "")
    const [day, setDay] = useState(expense ? String(expense.dayOfMonth) : "1")
    const [categoryId, setCategoryId] = useState<number | null>(expense?.categoryId ?? null)
    const [categoryOpen, setCategoryOpen] = useState(false)

    const groupNames = [...new Set(categories.map((c) => c.groupName))]
    const selected = categories.find((c) => c.id === categoryId)

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        if (categoryId === null) return

        const input = {name: name.trim(), amount: Number(amount), dayOfMonth: Number(day), categoryId}
        const options = {onSuccess: onClose, onError: showError}

        if (expense) edit.mutate({id: expense.id, ...input}, options)
        else add.mutate(input, options)
    }

    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{expense ? "Edit" : "Add"} recurring expense</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" required maxLength={50} value={name}
                               onChange={(e) => setName(e.target.value)}/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="amount">Amount</Label>
                        <Input id="amount" type="number" required min="0.01" step="0.01" value={amount}
                               onChange={(e) => setAmount(e.target.value)}/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="day">Day of month</Label>
                        <Input id="day" type="number" required min="1" max="31" value={day}
                               onChange={(e) => setDay(e.target.value)}/>
                    </div>
                    <div className="space-y-2">
                        <Label>Category</Label>
                        <Popover open={categoryOpen} onOpenChange={setCategoryOpen}>
                            <PopoverTrigger render={<Button type="button" variant="outline" className="w-full justify-start"/>}>
                                {selected?.name ?? "Choose category"}
                            </PopoverTrigger>
                            <PopoverContent className="w-(--anchor-width) p-0" align="start">
                                <Command>
                                    <CommandInput placeholder="Search categories..."/>
                                    <CommandList>
                                        <CommandEmpty>No category found.</CommandEmpty>
                                        {groupNames.map((group) => (
                                            <CommandGroup key={group} heading={group}>
                                                {categories.filter((c) => c.groupName === group).map((c) => (
                                                    <CommandItem key={c.id} value={c.name} keywords={[group]}
                                                                 onSelect={() => {
                                                                     setCategoryId(c.id)
                                                                     setCategoryOpen(false)
                                                                 }}>
                                                        {c.name}
                                                    </CommandItem>
                                                ))}
                                            </CommandGroup>
                                        ))}
                                    </CommandList>
                                </Command>
                            </PopoverContent>
                        </Popover>
                    </div>

                    <Button type="submit" disabled={categoryId === null || add.isPending || edit.isPending}>
                        Save
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export function RecurringExpenses() {
    const {userId} = useAuth();
    const {data: items = []} = useRecurring(userId ?? null)
    const remove = useDeleteRecurring(userId ?? null)
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<RecurringExpense | null>(null)
    const [recurringToDelete, setRecurringToDelete] = useState<RecurringExpense | null>(null)

    function openDialog(expense: RecurringExpense | null) {
        setEditing(expense)
        setOpen(true)
    }

    function handleConfirmDelete() {
        if (!recurringToDelete) return
        remove.mutate(recurringToDelete.id, {
            onSuccess: () => setRecurringToDelete(null),
            onError: showError,
        })
    }

    return (
        <section className="mt-10 space-y-4">
            <h2 className="text-xl font-semibold">Recurring expenses</h2>
            <Button onClick={() => openDialog(null)}>Add recurring expense</Button>

            <ul className="divide-y">
                {items.map((item) => (
                    <li key={item.id} className="flex items-center justify-between py-3">
                        <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">
                                {item.amount} · day {item.dayOfMonth}
                            </p>
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Options"/>}>
                                ⋯
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => openDialog(item)}>Edit</DropdownMenuItem>
                                <DropdownMenuItem 
                                    variant="destructive" 
                                    onClick={() => setRecurringToDelete(item)}
                                >
                                    Delete
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </li>
                ))}
            </ul>

            {open && <RecurringDialog expense={editing} onClose={() => setOpen(false)}/>}

            <Dialog open={recurringToDelete !== null} onOpenChange={(open) => !open && setRecurringToDelete(null)}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Delete recurring expense?</DialogTitle>
                        <DialogDescription>
                            "{recurringToDelete?.name}" will stop being added each month. Old expenses are kept.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setRecurringToDelete(null)}>Cancel</Button>
                        <Button variant="destructive" onClick={handleConfirmDelete} disabled={remove.isPending}>
                            Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </section>
    )
}