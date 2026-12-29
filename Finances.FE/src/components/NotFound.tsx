import {Link} from "@tanstack/react-router";
import {buttonVariants} from "@/components/ui/button";

export function NotFound() {
    return (
        <div className="flex flex-col items-center gap-4 p-16 text-center">
            <h1 className="text-4xl font-bold">404</h1>
            <p className="text-muted-foreground">This page does not exist.</p>
            <Link to="/" className={buttonVariants()}>Go home</Link>
        </div>
    );
}