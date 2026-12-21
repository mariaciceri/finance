import {useQuery} from '@tanstack/react-query'
import {getCategories} from "@/api/client.ts";

export function useCategories() {
    return useQuery({
        queryKey: ["categories"],
        queryFn: () => getCategories(),
    })
}