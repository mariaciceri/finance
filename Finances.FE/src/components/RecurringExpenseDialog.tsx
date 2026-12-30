import {useMemo, useState, type SubmitEvent} from "react";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Dialog, DialogContent, DialogHeader, DialogTitle} from "@/components/ui/dialog";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {toast} from "@/components/ui/toast";
import {useCategories} from "@/hooks/useCategories.ts";
import {useAddRecurring, useEditRecurring} from "@/hooks/useRecurring.ts";
import {useAuth} from "@clerk/react";
import type {RecurringExpense} from "@/utils/recurring.ts";
import CategorySelection from "@/components/CategorySelection.tsx";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";

type Props = { recurring: RecurringExpense | null; onClose: () => void };

export function RecurringExpenseDialog({recurring, onClose}: Props) {
    const {userId} = useAuth();
    const {data: categories} = useCategories();
    const addRecurring = useAddRecurring(userId ?? null);
    const editRecurring = useEditRecurring(userId ?? null);

    const [name, setName] = useState(recurring?.name ?? "");
    const [amount, setAmount] = useState(recurring ? String(recurring.amount) : "");
    const [day, setDay] = useState(recurring ? String(recurring.dayOfMonth) : "1");
    const [categoryId, setCategoryId] = useState<number | null>(recurring?.categoryId ?? null);
    const [categoryOpen, setCategoryOpen] = useState(false);

    const groups = useMemo(() => {
        const map = new Map<string, NonNullable<typeof categories>>();
        for (const c of categories ?? []) {
            map.set(c.groupName, [...(map.get(c.groupName) ?? []), c]);
        }
        return Array.from(map, ([title, items]) => ({title, items}));
    }, [categories]);

    const selected = categories?.find((c) => c.id === categoryId);
    const valid = name.trim() !== "" && Number(amount) > 0 &&
        Number.isInteger(Number(day)) && Number(day) >= 1 && Number(day) <= 31 &&
        categoryId !== null;
    const saving = addRecurring.isPending || editRecurring.isPending;

    const saveButton = (
        <Button type="submit" disabled={!valid || saving}>
            {saving ? "Saving..." : "Save"}
        </Button>
    );

    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!valid) return;
        const data = {
            name: name.trim(),
            amount: Number(amount),
            dayOfMonth: Number(day), categoryId
        };
        onClose();

        if (recurring) {
            const request = editRecurring.mutateAsync({id: recurring.id, ...data});
            toast.promise(request, {
                loading: "Updating recurring expense...",
                success: "Recurring expense updated",
                error: "Could not update the recurring expense",
            })
            request.catch(() => {
            })
        } else {
            const request = addRecurring.mutateAsync(data);
            toast.promise(request, {
                loading: "Saving recurring expense...",
                success: "Recurring expense saved",
                error: "Could not save the recurring expense",
            })
            request.catch(() => {
            })
        }
    }

    return (
        <Dialog open onOpenChange={(open) => !open && onClose()}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{recurring ? "Edit" : "Add"} recurring expense</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            maxLength={50}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <p className="text-right text-xs text-muted-foreground">{name.length}/50</p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="amount">Amount</Label>
                        <Input
                            id="amount"
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={amount}
                            placeholder="0.00"
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="day">Day of month</Label>
                        <Select value={day} onValueChange={(value) => setDay(value ?? "1")}>
                            <SelectTrigger id="day" className="w-full">
                                <SelectValue/>
                            </SelectTrigger>
                            <SelectContent>
                                {Array.from({length: 31}, (_, i) => String(i + 1)).map((d) => (
                                    <SelectItem key={d} value={d}>{d}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label>Category</Label>
                        <Popover open={categoryOpen} onOpenChange={setCategoryOpen}>
                            <PopoverTrigger
                                render={<Button type="button" variant="outline" className="w-full justify-start"/>}>
                                {selected?.name ?? "Choose category"}
                            </PopoverTrigger>
                            <PopoverContent className="w-(--anchor-width) p-0" align="start">
                                <CategorySelection
                                    categoryId={categoryId}
                                    setCategoryId={setCategoryId}
                                    setCategoryOpen={setCategoryOpen}
                                    groups={groups}
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                    {!valid ? (
                        <Popover>
                            <PopoverTrigger
                                openOnHover
                                nativeButton={false}
                                render={<span className="inline-block" />}
                            >
                                {saveButton}
                            </PopoverTrigger>
                            <PopoverContent className="w-64 text-sm">
                                All fields must be filled to save
                            </PopoverContent>
                        </Popover>
                    ) : (
                        saveButton
                    )}
                </form>
            </DialogContent>
        </Dialog>
    )
}