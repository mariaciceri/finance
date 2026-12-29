export interface Expense {
    id: string
    name: string
    amount: number
    description: string
    date: string
    category: string
}

export interface NewExpense {
    name: string
    amount: number
    description: string
    date: string
    categoryId: number
}

export interface Category {
    id: number
    name: string
    groupName: string
}

export interface PatchExpense {
    id: number
    name: string
    amount: number
    description: string
    date: string
    categoryId: number
}

export interface MonthlyProfileInfo {
    profileId: number,
    name: string
}

export interface CategoryGroup {
    title: string,
    items: Category[]
}

export interface Profile {
    id: number,
    name: string,
    summary: string,
    description: string,
    focus: string[]
}