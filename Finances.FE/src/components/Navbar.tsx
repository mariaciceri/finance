import {useState} from "react";
import {SignInButton, Show, useClerk, useUser} from "@clerk/react";
import {Button} from "@/components/ui/button";
import {Avatar, AvatarImage} from "@/components/ui/avatar";
import {Separator} from "@/components/ui/separator";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import {Link} from "@tanstack/react-router";

function UserMenu() {
    const {user} = useUser();
    const {signOut} = useClerk();
    const [open, setOpen] = useState(false);

    if (!user) return null;

    const email = user.primaryEmailAddress?.emailAddress;
    const displayName = `${user.firstName} ${user.lastName}`

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger>
                <p
                    className="rounded-full"
                    aria-label="Open account menu"
                >
                    <Avatar>
                        <AvatarImage src={user.imageUrl} alt={displayName}/>
                    </Avatar>
                </p>
            </SheetTrigger>

            <SheetContent side="right" className="w-80">
                <SheetHeader className="items-center text-center">
                    <Avatar className="size-20">
                        <AvatarImage src={user.imageUrl} alt={displayName}/>
                    </Avatar>
                    <SheetTitle>{displayName}</SheetTitle>
                    <SheetDescription>{email}</SheetDescription>
                </SheetHeader>

                <Separator/>

                <nav className="flex flex-col gap-1 px-4">
                    <Button
                        variant="ghost"
                        className="justify-start"
                        onClick={() => setOpen(false)}
                    >
                        <Link to="/settings" aria-label="Go to settings page">
                            Settings
                        </Link>
                    </Button>

                    <Button
                        variant="ghost"
                        className="justify-start"
                        onClick={() => signOut({redirectUrl: "/"})}
                    >
                        Sign out
                    </Button>
                </nav>
            </SheetContent>
        </Sheet>
    );
}

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                {/* Logo placeholder: replace the div with an <img> or an SVG later. */}
                <Link
                    to="/"
                    className="flex items-center gap-2"
                    aria-label="Home page">
                    <div className="flex size-9 items-center justify-center rounded-md
                     bg-primary text-sm font-bold text-primary-foreground">
                        L
                    </div>
                    <span className="font-semibold">YourAppName</span>
                </Link>
                
                <Link
                    to="/finances"
                    className="flex items-center gap-2"
                    aria-label="Home page">
                    <span className="font-semibold">My Finances</span>
                </Link>

                <div className="flex items-center gap-2">
                    <Show when="signed-out">
                        <SignInButton mode="modal">
                            <Button>Sign in</Button>
                        </SignInButton>
                    </Show>

                    <Show when="signed-in">
                        <UserMenu/>
                    </Show>
                </div>
            </div>
        </header>
    );
}