// Change "USD"/"en-US" here to change the currency everywhere (example: "INR" and "en-IN")
export const money = (n: number | string) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(n));

export const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
