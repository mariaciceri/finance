import type {Category, Expense, NewExpense, PatchExpense} from "@/utils/types.ts";
import {getToken} from "@clerk/react";

const API_URL = import.meta.env.VITE_API_URL ?? "";

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
    const res = await fetch(url, options)
    if (!res.ok) throw new Error(`Request failed: ${res.status}`)
    return res.status === 204 ? (undefined as T) : res.json();
}

export const getUserExpenses = async () => {
    const token = await getToken();
    if (!token) throw new Error("Not signed in")
    return fetchJson<Expense[]>(
        `${API_URL}/api/finances`, {
            headers: {Authorization: `Bearer ${token}`}
        }
    )
}

export const getCategories = async () => {
    const token = await getToken();
    if (!token) throw new Error("Not signed in")
    
    return fetchJson<Category[]>(
        `${API_URL}/api/finances/categories`, {
            headers: {Authorization: `Bearer ${token}`}
        }
    )
}

export const postNewExpense = async (expense: NewExpense) => {
    const token = await getToken();

    if (!token) throw new Error("Not signed in")

    return fetchJson<Expense>(
        `${API_URL}/api/finances`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(expense),
        });
}

export const deleteExpense = async (id: number) => {
    const token = await getToken();
    if (!token) throw new Error("Not signed in")

    return fetchJson<void>(
        `${API_URL}/api/finances/${id}`, {
            method: 'DELETE',
            headers: {Authorization: `Bearer ${token}`}
        },
    )
}

export const updateExpense = async ({id, ...changes}: PatchExpense) => {
    const token = await getToken();

    if (!token) throw new Error("Not signed in")

    return fetchJson<Expense>(
        `${API_URL}/api/finances/${id}`, {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(changes),
        });
}