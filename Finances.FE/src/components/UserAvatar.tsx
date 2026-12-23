import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar.tsx";
import {useUser} from "@clerk/react";
import {useProfileStyle} from "@/hooks/useThisMonthProfile.ts";
import {cn} from "@/lib/utils.ts";

const avatars = [
    "0-well-regulated.svg",
    "1-too-many-bills.svg",
    "2-exquisite-taste.svg",
    "3-lets-get-moving.svg",
    "4-shopping-snacky.svg",
];

export function UserAvatar({ className }: { className?: string }) {
    const { data: data } = useProfileStyle();
    const {user} = useUser();
    let source;
    
    if (data?.profileId === undefined || data?.profileId === 5) {
        source = user!.imageUrl;
    }
    else {
        source = avatars[data.profileId];
    }

    return (
        <Avatar  className={cn(className)}>
            <AvatarImage src={source} alt="Your spending style" />
            <AvatarFallback>?</AvatarFallback>
        </Avatar>
    );
}