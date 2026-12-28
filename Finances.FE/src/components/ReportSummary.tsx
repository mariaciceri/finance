import {Button} from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {GroupPieChart} from "./GroupPieChart"
import {LatestMonthSummary} from "./LatestMonthSummary"
import {MonthComparison} from "./MonthComparison"
import {MonthlyBarChart} from "./MonthlyBarChart"
import {getLastTwoMonths} from "../utils/report"
import {useReport} from "@/hooks/useReport.ts";


function ReportBody() {
    const {data, isPending, isError} = useReport()

    if (isPending) return <p>Loading your report...</p>
    if (isError) return <p>Could not load your report. Try again later.</p>

    if (!("totalsByMonth" in data)) {
        return <p>There is not enough data for a report yet. Come back later.</p>
    }

    const {latest} = getLastTwoMonths(data.lastTwoMonths)

    return (
        <>
            {!data || !("totalsByMonth" in data) &&
                <p>No report to be displayed yet! Use the app a bit and then check again.</p>
            }
            <div className="min-w-0 space-y-4">
                <LatestMonthSummary categories={data.categories} month={latest}/>
                <GroupPieChart categories={data.categories} month={latest}/>
                <MonthlyBarChart totals={data.totalsByMonth}/>
                <MonthComparison rows={data.lastTwoMonths}/>
            </div>
        </>
    )
}

export function ReportSummary() {
    return (
        <Dialog>
            <DialogTrigger
                render={<Button variant="outline"/>}
                className="cursor-pointer"
            >
                View report
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl sm:p-8">
                <DialogHeader>
                    <DialogTitle>Report summary</DialogTitle>
                </DialogHeader>
                <ReportBody/>
            </DialogContent>
        </Dialog>
    )
}