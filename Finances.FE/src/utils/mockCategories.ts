// HARDCODED for now. Later, replace CATEGORY_GROUPS with data from your API.
// Keep the same shape: { id, title, categories[] }.
//
// "title" = one of the 9 groups the ML model uses (not selectable in the dropdown).
// "categories" = the detailed ones the user can pick.
// NOTE: category names must be unique across all groups.

export type CategoryGroupId =
    | "groceries"
    | "dining"
    | "transport"
    | "shopping"
    | "bills"
    | "health"
    | "entertainment"
    | "travel"
    | "other"

export interface CategoryGroup {
    id: CategoryGroupId
    title: string
    categories: string[]
}

export const CATEGORY_GROUPS: CategoryGroup[] = [
    {
        id: "groceries",
        title: "Groceries",
        categories: ["Supermarket", "Bakery", "Butcher and fish", "Fruits and vegetables", "Corner store"],
    },
    {
        id: "dining",
        title: "Dining and drinks",
        categories: ["Restaurants", "Fast food", "Coffee and cafes", "Bars and alcohol", "Food delivery"],
    },
    {
        id: "transport",
        title: "Transport and car",
        categories: ["Fuel", "Public transport", "Taxi and ride share", "Parking", "Car maintenance", "Car insurance", "Tolls"],
    },
    {
        id: "shopping",
        title: "Shopping",
        categories: ["Clothes and shoes", "Electronics", "Home and furniture", "Gifts", "Online shopping", "Books and hobbies"],
    },
    {
        id: "bills",
        title: "Bills and services",
        categories: ["Rent", "Electricity", "Water and heating", "Internet and phone", "Home insurance", "Subscriptions", "Bank fees", "Taxes"],
    },
    {
        id: "health",
        title: "Health and personal care",
        categories: ["Pharmacy", "Doctor and dentist", "Gym and sports", "Hair and beauty", "Mental health"],
    },
    {
        id: "entertainment",
        title: "Entertainment",
        categories: ["Movies and shows", "Music and concerts", "Games", "Streaming", "Events"],
    },
    {
        id: "travel",
        title: "Travel",
        categories: ["Flights", "Hotels and stays", "Trains and buses", "Tours and activities", "Travel insurance"],
    },
    {
        id: "other",
        title: "Other",
        categories: ["Education", "Donations", "Pets", "Kids", "Uncategorized"],
    },
]

/** Quick lookup: "Supermarket" -> "groceries" */
export const GROUP_ID_BY_CATEGORY: Record<string, CategoryGroupId> = Object.fromEntries(
    CATEGORY_GROUPS.flatMap((g) => g.categories.map((c) => [c, g.id] as const)),
)