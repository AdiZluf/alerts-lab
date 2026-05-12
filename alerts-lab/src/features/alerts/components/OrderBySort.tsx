import type {  AlertSort } from "../types/alerts.types";
import type { SortByProps } from "../types/alertsProps.types";

export function OrderBySort({ selectedSort, handleSortChange }: SortByProps) {
    return (
        <select className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200 cursor-pointer min-w-[50px]"
            value={selectedSort}
            onChange={(event) =>
                handleSortChange(event.target.value as AlertSort)
            }
        >
            <option value="newest first">Newest first</option>
            <option value="severity">Severity</option>
        </select>
    )
}