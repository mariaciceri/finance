import {useMemo, useState} from "react"
import {Button} from "@/components/ui/button"
import {Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle} from "@/components/ui/dialog"
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "@/components/ui/dropdown-menu"
import {toast} from "@/components/ui/toast"
import { useDeleteRecurring, useRecurring} from "@/hooks/useRecurring"
import type {RecurringExpense} from "@/utils/recurring.ts"
import {useAuth} from "@clerk/react";
import {RecurringExpenseDialog} from "@/components/RecurringExpenseDialog.tsx";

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
    
    const recurring: RecurringExpense[] = useMemo(() => {
        return items.sort((a, b) => a.dayOfMonth - b.dayOfMonth);
    }, [items])

    function handleConfirmDelete() {
        if (!recurringToDelete) return
        const request = remove.mutateAsync(recurringToDelete.id)
        setRecurringToDelete(null)

        toast.promise(request, {
            loading: "Deleting recurring expense...",
            success: "Recurring expense deleted",
            error: "Could not delete the recurring expense",
        })
        request.catch(() => {})
    }

    return (
        <section className="mt-10 space-y-4">
            <h2 className="text-xl font-semibold">Recurring expenses</h2>
            <Button onClick={() => openDialog(null)}>Add recurring expense</Button>

            <ul className="divide-y">
                {recurring.map((item) => (
                    <li key={item.id} className="flex items-center justify-between py-3">
                        <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">
                                {item.amount} · On day {item.dayOfMonth}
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

            {open && <RecurringExpenseDialog recurring={editing} onClose={() => setOpen(false)}/>}

            <Dialog open={recurringToDelete !== null} onOpenChange={(open) => !open && setRecurringToDelete(null)}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Delete recurring expense?</DialogTitle>
                        <DialogDescription>
                            "{recurringToDelete?.name}" will stop being added each month. Old expenses are kept.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button 
                            variant="ghost" 
                            onClick={() => setRecurringToDelete(null)}
                            className="cursor-pointer"
                        >
                            Cancel
                        </Button>
                        <Button 
                            variant="destructive" 
                            onClick={handleConfirmDelete} disabled={remove.isPending}
                            className="cursor-pointer"
                        >
                            Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </section>
    )
}