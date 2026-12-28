import {useState, type SubmitEvent} from "react";
import {Link} from "@tanstack/react-router";
import {useUser} from "@clerk/react";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";

import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import {toast} from "@/components/ui/toast";
import {UserAvatar} from "@/components/UserAvatar.tsx";
import {useProfileStyle} from "@/hooks/useThisMonthProfile.ts";
import {RecurringExpenses} from "@/components/RecurringExpenses.tsx";

import styleDef from "../utils/stylesDef.json";
import {Dialog, DialogContent, DialogHeader, DialogTitle} from "@/components/ui/dialog.tsx";

type Profile = {
    id: number;
    name: string;
    summary: string;
    description: string;
    focus: string[];
}

function SettingsForm() {
    const {data: profileData} = useProfileStyle();
    const {user} = useUser();
    const [firstName, setFirstName] = useState(user?.firstName ?? "");
    const [lastName, setLastName] = useState(user?.lastName ?? "");
    const [saving, setSaving] = useState(false);
    const [tipOpen, setTipOpen] = useState(false);
    const [expandProfile, setExpandProfile] = useState(false);
    const [profTipOpen, setProfTipOpen] = useState(false);
    const profiles: Profile[] = styleDef;
    const profile = profiles.find((p) => p.id === profileData?.profileId);


    if (!profile) return null;
    if (!user) return null;

    const changed =
        firstName.trim() !== (user.firstName ?? "") ||
        lastName.trim() !== (user.lastName ?? "");

    async function handleSave(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!user) return;
        setSaving(true);
        try {
            await user.update({
                firstName: firstName.trim(),
                lastName: lastName.trim(),
            });
            toast.add({
                type: "success",
                title: "Changes saved",
                description: "Your name was updated."
            })
        } catch {
            toast.add({
                type: "destructive",
                title: "Could not save your changes",
                description: "Please try again later."
            })
        } finally {
            setSaving(false);
        }
    }

    return (
        <>
            <form onSubmit={handleSave} className="space-y-6">
                <div className="flex items-center gap-4">
                    <Tooltip open={profTipOpen} onOpenChange={setProfTipOpen}>
                        <TooltipTrigger render={<span tabIndex={0} className="inline-block"/>}>
                            <UserAvatar className="size-24"/>
                        </TooltipTrigger>
                        <TooltipContent>
                            {profile.summary}
                        </TooltipContent>
                    </Tooltip>
                    <p className="text-sm text-muted-foreground flex">
                        Spending style: {profileData?.name}
                        <span
                            onClick={() => setExpandProfile(true)}
                            className="cursor-pointer justify-end sm:mx-8"
                        >
                        +
                    </span>
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="firstName">First name</Label>
                        <Input
                            id="firstName"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="lastName">Last name</Label>
                        <Input
                            id="lastName"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <p className="text-sm text-muted-foreground">
                        {user.primaryEmailAddress?.toString()}
                    </p>
                </div>

                <Tooltip open={tipOpen && !changed} onOpenChange={setTipOpen}>
                    <TooltipTrigger render={<span tabIndex={0} className="inline-block"/>}>
                        <div className="flex items-center gap-4">
                            <Button type="submit" disabled={!changed || saving}>
                                {saving ? "Saving..." : "Save changes"}
                            </Button>
                        </div>
                    </TooltipTrigger>
                    <TooltipContent>Change your name to save</TooltipContent>
                </Tooltip>
            </form>

            <Dialog open={expandProfile} onOpenChange={setExpandProfile}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{profile.name}</DialogTitle>
                    </DialogHeader>
                    <p>{profile.description}</p>
                </DialogContent>
            </Dialog>
        </>
    );
}

export default function Settings() {
    const {isLoaded, isSignedIn} = useUser();

    return (
        <main className="mx-auto max-w-xl px-4 py-8">
            <Button variant="link" className="mb-4 px-0">
                <Link to="/finances">
                    &#8592;
                    Back to your finances
                </Link>
            </Button>

            <h1 className="mb-8 text-3xl font-semibold tracking-tight">Settings</h1>

            {!isLoaded && <p className="text-muted-foreground">Loading...</p>}
            {isLoaded && !isSignedIn && (
                <p className="text-muted-foreground">
                    Please sign in to see your settings.
                </p>
            )}
            {isLoaded && isSignedIn &&
                <>
                    <SettingsForm/>
                    <RecurringExpenses/>
                </>
            }


        </main>
    );
}