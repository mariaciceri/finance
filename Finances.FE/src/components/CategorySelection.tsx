import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {cn} from "@/lib/utils"
import type {CategoryGroup} from "@/utils/types.ts";

type Props = {
    categoryId: number | null
    setCategoryId: (id: number | null) => void
    setCategoryOpen: (open: boolean) => void
    groups: CategoryGroup[]
}

export default function CategorySelection({categoryId, setCategoryId, setCategoryOpen, groups}: Props) {
    return (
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
                                    className={cn("mr-2 w-4", categoryId === c.id ? "opacity-100" : "opacity-0")}>
                                    ✓
                                </span>
                                {c.name}
                            </CommandItem>
                        ))}
                    </CommandGroup>
                ))}
            </CommandList>
        </Command>
    )

}
