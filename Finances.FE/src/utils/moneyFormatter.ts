export function formatMoney(value: number) {
    return new Intl.NumberFormat("se-SE", {style: "currency", currency: "SEK"}).format(value)
}
