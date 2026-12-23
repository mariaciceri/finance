export type RecurringExpense = {
    id: number
    name: string
    amount: number
    dayOfMonth: number
    categoryId: number
}

export type RecurringInput = Omit<RecurringExpense, "id">