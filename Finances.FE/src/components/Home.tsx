import {useEffect, useRef, useState} from "react";
import {SignInButton, Show} from "@clerk/react";

import {Button} from "@/components/ui/button";

const categories = [
    "Groceries",
    "Dining and drinks",
    "Transport and car",
    "Shopping",
    "Bills and services",
    "Health and personal care",
    "Entertainment",
    "Travel",
    "Other",
];

const sampleSpending = [
    {name: "Bills and services", percent: 34},
    {name: "Groceries", percent: 24},
    {name: "Transport and car", percent: 16},
    {name: "Dining and drinks", percent: 11},
    {name: "Entertainment", percent: 8},
    {name: "Other", percent: 7},
];

// Returns true once the element has scrolled into view (only fires once).
function useInView<T extends HTMLElement>(threshold = 0.3) {
    const ref = useRef<T>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            {threshold}
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold]);

    return [ref, inView] as const;
}

function CategoryStrip() {
    const items = [...categories, ...categories];

    return (
        <div
            className="marquee overflow-hidden border-y py-4"
            aria-label="Spending groups the app tracks"
        >
            <div className="marquee-track">
                {items.map((name, i) => (
                    <span
                        key={i}
                        className="mr-3 rounded-full border bg-card px-4 py-1.5 text-sm whitespace-nowrap"
                    >
                        {name}
                    </span>
                ))}
            </div>
        </div>
    );
}

function SpendingBars() {
    const [ref, inView] = useInView<HTMLDivElement>();

    return (
        <div ref={ref} className="space-y-4">
            {sampleSpending.map((row, i) => (
                <div key={row.name}>
                    <div className="mb-1 flex justify-between text-sm">
                        <span>{row.name}</span>
                        <span className="text-muted-foreground">{row.percent}%</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden bg-muted">
                        <div
                            className="h-full bg-primary transition-[width]
                             duration-1000 ease-out motion-reduce:transition-none"
                            style={{
                                width: inView ? `${row.percent * 2.5}%` : "0%",
                                transitionDelay: `${i * 100}ms`,
                            }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function Home() {
    return (
        <main>
            <section className="mx-auto max-w-3xl px-4 py-24 text-center">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                    Know where your money goes before the month ends
                </h1>
                <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
                    Add your spending, see it sorted into simple groups, and get short
                    tips based on how you spend.
                </p>
                <Show when="signed-out">
                    <div className="mt-8">
                        <SignInButton mode="modal">
                            <Button size="lg">Get started</Button>
                        </SignInButton>
                    </div>
                </Show>
            </section>

            <CategoryStrip/>

            <section className="mx-auto grid max-w-5xl gap-10 px-4 py-24 md:grid-cols-2 md:items-center">
                <div>
                    <h2 className="text-3xl font-semibold tracking-tight">
                        See your spending in one place
                    </h2>
                    <p className="mt-4 text-muted-foreground">
                        Every purchase goes into one of nine groups. Each group has subgroups to help you
                        visualize your habits.
                    </p>
                    <p className="mt-4 text-muted-foreground">
                        The bars on the right show an example month. Yours will fill in as
                        you add purchases.
                    </p>
                </div>
                <SpendingBars/>
            </section>

            <section className="border-t bg-muted/40">
                <div className="mx-auto max-w-3xl px-4 py-24">
                    <h2 className="text-3xl font-semibold tracking-tight">
                        Tips that match how you spend
                    </h2>
                    <p className="mt-4 text-muted-foreground">
                        The app looks at your habits and tells you what stands out, for
                        example if eating out is growing faster than your other spending.
                        You decide what to do with it.
                    </p>
                </div>
            </section>
            <section className="border-t bg-muted p-4">
                Developed by Maria Ciceri® @Salt Stockholm
            </section>
        </main>
    );
}