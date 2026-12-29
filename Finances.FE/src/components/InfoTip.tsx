// components/InfoTip.tsx
import type {ReactNode} from "react";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";

type Props = {
    label: ReactNode;
    info: ReactNode;
};

export default function InfoTip({label, info}: Props) {
    return (
        <Popover>
            <PopoverTrigger openOnHover className="text-left text-sm text-muted-foreground">
                {label} <span aria-hidden="true" className="hidden pointer-coarse:inline">ⓘ</span>
            </PopoverTrigger>
            <PopoverContent className="w-64 text-sm">
                {info}
            </PopoverContent>
        </Popover>
    );
}