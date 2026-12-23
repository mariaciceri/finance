import {useQuery} from '@tanstack/react-query'
import {getReport} from "@/api/client.ts";

export function useReport() {
    return useQuery({
        queryKey: ["report"],
        queryFn: () => getReport(),
    })
}