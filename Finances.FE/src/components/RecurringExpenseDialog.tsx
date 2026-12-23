import {useMemo, useState, type SubmitEvent} from "react";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Dialog, DialogContent, DialogHeader, DialogTitle} from "@/components/ui/dialog";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList} from "@/components/ui/command";
import {toast} from "@/components/ui/toast";
import {cn} from "@/lib/utils";
import {useCategories} from "@/hooks/useCategories.ts";
import {useAddRecurring, useEditRecurring} from "@/hooks/useRecurring.ts";
import {useAuth} from "@clerk/react";
import type {RecurringExpense} from "@/utils/recurring.ts";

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

    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!valid) return;
        const data = {name: name.trim(), amount: Number(amount), dayOfMonth: Number(day), categoryId};
        try {
            if (recurring) await editRecurring.mutateAsync({id: recurring.id, ...data});
            else await addRecurring.mutateAsync(data);
            onClose();
        } catch {
            toast.add({type: "destructive", title: "Could not save", description: "Please try again."});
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
                        <Input id="name" maxLength={50} value={name} onChange={(e) => setName(e.target.value)}/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="amount">Amount</Label>
                        <Input id="amount" type="number" min="0.01" step="0.01" value={amount}
                               onChange={(e) => setAmount(e.target.value)}/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="day">Day of month</Label>
                        <Input id="day" type="number" min="1" max="31" value={day}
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
                                        {groups.map((group) => (
                                            <CommandGroup key={group.title} heading={group.title}>
                                                {group.items.map((c) => (
                                                    <CommandItem key={c.id} value={c.name} keywords={[group.title]}
                                                                 onSelect={() => {
                                                                     setCategoryId(c.id);
                                                                     setCategoryOpen(false);
                                                                 }}>
                                                        <span className={cn("mr-2 w-4", categoryId === c.id ? "opacity-100" : "opacity-0")}>✓</span>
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
                    <Button type="submit" disabled={!valid || saving}>
                        {saving ? "Saving..." : "Save"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}