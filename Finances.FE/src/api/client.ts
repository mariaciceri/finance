import type {Category, Expense, MonthlyProfileInfo, NewExpense, PatchExpense} from "@/utils/types.ts";
import {getToken} from "@clerk/react";
import type {ReportData} from "@/utils/report.ts";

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

export const getReport = async () => {
    const token = await getToken();
    if (!token) throw new Error("Not signed in");

    const now = new Date();
    const from = (new Date(
        now.getFullYear() - 1, now.getMonth(), 1)
    ).toLocaleDateString("sv-SE");
    const to = (new Date(
        now.getFullYear(), now.getMonth(), 0)
    ).toLocaleDateString("sv-SE");

    return fetchJson<ReportData>(
        `${API_URL}/api/report?from=${from}&to=${to}`, {
            headers: {Authorization: `Bearer ${token}`}
        }
    )
}
export const getSpendingProfile = async () => {
    const token = await getToken();
    if (!token) throw new Error("Not signed in");
    
    const now = new Date();
    const from = (
        new Date(now.getFullYear(), now.getMonth() - 1, 1)
    ).toLocaleDateString("sv-SE");
    const to = (
        new Date(now.getFullYear(), now.getMonth(), 0)
    ).toLocaleDateString("sv-SE");

    return fetchJson<MonthlyProfileInfo>(
        `${API_URL}/api/onnx?from=${from}&to=${to}`, {
            headers: {Authorization: `Bearer ${token}`}
        }
    )
}