import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import {deleteExpense, getUserExpenses, postNewExpense, updateExpense} from "@/api/client.ts";

export function useExpenses(userId: string | null) {
    return useQuery({
        queryKey: ["expenses", userId],
        queryFn: () => getUserExpenses(),
        enabled: !!userId,
    })
}

export function useAddExpense(userId: string | null) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: postNewExpense,
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["expenses", userId]})
    })
}

export function useDeleteExpense(userId: string | null) {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: deleteExpense,
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["expenses", userId]})
    })
}

export function useUpdateExpense(userId: string | null) {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateExpense,
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["expenses", userId]})
    })
}