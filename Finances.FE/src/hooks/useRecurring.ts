import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query"
import type {RecurringExpense} from "@/utils/recurring.ts"
import {
    addRecurring,
    deleteRecurring,
    getRecurring,
    updateRecurring
} from "@/api/client.ts";

export function useRecurring(userId: string | null) {
    return useQuery<RecurringExpense[]>({
        queryKey: ["recurring", userId], 
        queryFn: () => getRecurring()})
}

export function useAddRecurring(userId: string | null) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: addRecurring,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["recurring", userId]})
            queryClient.invalidateQueries({queryKey: ["expenses", userId]})
        },
    })
}

export function useEditRecurring(userId: string | null) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateRecurring,
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["recurring", userId]})
    })
}

export function useDeleteRecurring(userId: string | null) {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: deleteRecurring,
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["recurring", userId]})
    })
}