import {useMemo, useState} from "react";
import {useAuth, useUser} from "@clerk/react";
import {format, parseISO} from "date-fns";

import {Button} from "@/components/ui/button";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {AddExpenseModal} from "./AddExpenseModal";
import {ExpenseTable, formatMoney} from "./ExpenseTable";
//import {mockExpenses} from "@/utils/mockExpenses";
import type {Expense, NewExpense} from "@/utils/types";
import {useExpenses, useAddExpense, useDeleteExpense, useUpdateExpense} from "@/hooks/useExpenses.ts";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import {toast} from "@/components/ui/toast"
import {ReportSummary} from "@/components/ReportSummary.tsx";

const sum = (items: Expense[]) => items.reduce((total, e) => total + e.amount, 0);

export default function Finances() {
    const {user} = useUser();
    const {userId} = useAuth();
    const {data: expenses} = useExpenses(userId ?? null);
        const addExpense = useAddExpense(userId ?? null);
    const deleteExpense = useDeleteExpense(userId ?? null);
    const updateExpense = useUpdateExpense(userId ?? null);

    const [modalOpen, setModalOpen] = useState(false);
    const [expenseToEdit, setExpenseToEdit] = useState<Expense | null>(null);
    const [expenseToDelete, setExpenseToDelete] = useState<Expense | null>(null);

    function openAdd() {
        setExpenseToEdit(null);
        setModalOpen(true);
    }

    function openEdit(expense: Expense) {
        setExpenseToEdit(expense);
        setModalOpen(true);
    }

    const currentMonthKey = format(new Date(), "yyyy-MM");

    const {currentMonth, pastMonths} = useMemo(() => {
        const current: Expense[] = [];
        const byMonth = new Map<string, Expense[]>();

        if (expenses) {
            for (const expense of expenses) {
                const key = expense.date.slice(0, 7)
                if (key === currentMonthKey) {
                    current.push(expense)
                } else {
                    byMonth.set(key, [...(byMonth.get(key) ?? []), expense])
                }
            }
        }

        const past = [...byMonth.entries()]
            .sort(([a], [b]) => b.localeCompare(a))
            .map(([key, items]) => ({key, items, total: sum(items)}));

        return {currentMonth: current, pastMonths: past}
    }, [expenses, currentMonthKey]);

    function handleSave(newExpense: NewExpense) {
        if (expenseToEdit) {
            const request = updateExpense.mutateAsync({id: Number(expenseToEdit.id), ...newExpense});
            toast.promise(request, {
                loading: "Updating expense...",
                success: "Expense updated",
                error: "Could not update the expense",
            });
            request.catch(() => {});
        } else {
            const request = addExpense.mutateAsync(newExpense);
            toast.promise(request, {
                loading: "Saving expense...",
                success: "Expense saved",
                error: "Could not save the expense",
            });
            request.catch(() => {});
        }
    }

    function handleConfirmDelete() {
        if (!expenseToDelete) return;
        const request = deleteExpense.mutateAsync(Number(expenseToDelete.id));
        toast.promise(request, {
            loading: "Deleting expense...",
            success: "Expense deleted",
            error: "Could not delete the expense",
        });
        request
            .then(() => setExpenseToDelete(null))
            .catch(() => {
            });
    }

    return (
        <main className="mx-auto w-full max-w-4xl space-y-10 px-4 py-8">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight">
                        Hi {user?.firstName ?? "there"}
                    </h1>
                    <p className="mt-1 text-muted-foreground">
                        Here is where your money went. Small notes now save big surprises later.
                    </p>
                </div>
                <Button onClick={openAdd}>
                    Add expense
                </Button>
            </header>

            <ReportSummary/>

            <section className="space-y-3">
                <div className="flex items-baseline justify-between">
                    <h2 className="text-xl font-semibold">
                        {format(new Date(), "MMMM yyyy")}
                    </h2>
                    <span className="text-muted-foreground">
                        Total: 
                        <span className="font-medium text-foreground tabular-nums">
                            {formatMoney(sum(currentMonth))}
                        </span>
                    </span>
                </div>

                {currentMonth.length > 0 ? (
                    <div className="rounded-lg border">
                        <ExpenseTable expenses={currentMonth} onEdit={openEdit} onDelete={setExpenseToDelete}/>
                    </div>
                ) : (
                    <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
                        No expenses this month yet. Use "Add expense" to write down the first one.
                    </p>
                )}
            </section>

            {pastMonths.length > 0 && (
                <section className="space-y-3">
                    <h2 className="text-xl font-semibold">
                        Past months
                    </h2>
                    <div className="space-y-2">
                        {pastMonths.map(({key, items, total}) => (
                            <Collapsible key={key} className="rounded-lg border">
                                <CollapsibleTrigger
                                    className="group flex w-full items-center justify-between px-4 py-3 text-left hover:bg-muted/50">
                                    <span className="font-medium">
                                        {format(parseISO(`${key}-01`), "MMMM yyyy")}
                                    </span>
                                    <span className="flex items-center gap-3">
                                        <span className="tabular-nums">
                                            {formatMoney(total)}
                                        </span>
                                        <span className="transition-transform group-data-[state=open]:rotate-180">
                                            ▾
                                        </span>
                                    </span>
                                </CollapsibleTrigger>
                                <CollapsibleContent className="border-t">
                                    <ExpenseTable expenses={items} onEdit={openEdit} onDelete={setExpenseToDelete}/>
                                </CollapsibleContent>
                            </Collapsible>
                        ))}
                    </div>
                </section>
            )}

            <AddExpenseModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                onSave={handleSave}
                expense={expenseToEdit}
            />

            <Dialog open={expenseToDelete !== null} onOpenChange={(open) => !open && setExpenseToDelete(null)}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Delete expense?</DialogTitle>
                        <DialogDescription>
                            "{expenseToDelete?.name}" will be removed. You can't undo this.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setExpenseToDelete(null)}>Cancel</Button>
                        <Button variant="destructive" onClick={handleConfirmDelete} disabled={deleteExpense.isPending}>
                            Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </main>
    )
}