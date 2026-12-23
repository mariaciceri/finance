import {useQuery} from '@tanstack/react-query'
import {getSpendingProfile} from "@/api/client.ts";

export function useProfileStyle() {
    return useQuery({
        queryKey: ["style"],
        queryFn: () => getSpendingProfile(),
    })
}