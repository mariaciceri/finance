import {RecurringExpenses} from "@/components/RecurringExpenses.tsx";
import {Show, useUser} from "@clerk/react";
import {useState} from "react";
import {Dialog, DialogContent, DialogHeader, DialogTitle} from "@/components/ui/dialog.tsx";
import styleDef from "@/utils/stylesDef.json";
import type {Profile} from "@/utils/types.ts";
import {Tooltip, TooltipContent, TooltipTrigger} from "@/components/ui/tooltip.tsx";
import {UserAvatar} from "@/components/UserAvatar.tsx";
import {useProfileStyle} from "@/hooks/useThisMonthProfile.ts";
import {Link} from "@tanstack/react-router";
import {Button} from "@/components/ui/button.tsx";

export default function UserProfile() {
    const {data: profileData} = useProfileStyle();
    const {user, isLoaded} = useUser();
    const [expandProfile, setExpandProfile] = useState(false)
    const [profTipOpen, setProfTipOpen] = useState(false);
    const [tipOpen, setTipOpen] = useState(false);
    const profiles: Profile[] = styleDef;
    const profile = profiles.find((p) => p.id === profileData?.profileId);

    if (!profile) return null;
    if (!user) return null;

    return (
        <main className="mx-auto max-w-xl px-4 py-8">
            <Button variant="link" className="mb-4 px-0">
                <Link to="/finances">
                    &#8592;
                    Back to your finances
                </Link>
            </Button>

            {!isLoaded && <p className="text-muted-foreground">Loading...</p>}
            <Show when={"signed-out"}>
                <p className="text-muted-foreground">
                    Please sign in to see your profile.
                </p>
            </Show>

            <Show when={"signed-in"}>
                <div className="flex items-center gap-4 py-4">
                    <Tooltip open={profTipOpen} onOpenChange={setProfTipOpen}>
                        <TooltipTrigger render={<span tabIndex={0} className="inline-block"/>}>
                            <UserAvatar className="size-24"/>
                        </TooltipTrigger>
                        <TooltipContent>
                            {profile.summary}
                        </TooltipContent>
                    </Tooltip>
                    <Tooltip open={tipOpen} onOpenChange={setTipOpen}>
                        <TooltipTrigger render={<span tabIndex={0} className="inline-block"/>}>
                            <p className="text-sm text-muted-foreground flex">
                                Spending style: {profileData?.name}
                            </p>
                        </TooltipTrigger>
                        <TooltipContent>
                            Your profile will be updated monthly, based on the previous month's expenses.
                        </TooltipContent>
                    </Tooltip>
                    <span
                        onClick={() => setExpandProfile(true)}
                        className="cursor-pointer sm:mx-8"
                    >
                        +
                    </span>
                </div>

                <RecurringExpenses/>

                <Dialog open={expandProfile} onOpenChange={setExpandProfile}>
                    <DialogContent className="p-8">
                        <DialogHeader>
                            <DialogTitle className="text-xl">
                                {profile.name}
                            </DialogTitle>
                        </DialogHeader>
                        <p className="text-[16px]/5.5">
                            {profile.description}
                        </p>
                    </DialogContent>
                </Dialog>
            </Show>
        </main>
    )
}