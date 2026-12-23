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

function SettingsForm() {
    const {data: profileData} = useProfileStyle();
    const {user} = useUser();

    const [firstName, setFirstName] = useState(user?.firstName ?? "");
    const [lastName, setLastName] = useState(user?.lastName ?? "");
    const [saving, setSaving] = useState(false);
    const [tipOpen, setTipOpen] = useState(false);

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
        <form onSubmit={handleSave} className="space-y-6">
            <div className="flex items-center gap-4">
                <UserAvatar className="size-24"/>
                <p className="text-sm text-muted-foreground">
                    Spending style: {profileData?.name}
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