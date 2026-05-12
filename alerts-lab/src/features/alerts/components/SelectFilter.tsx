import type { AlertFilter } from "../types/alerts.types";
import type { SelectFilterProps } from "../types/alertsProps.types";

export function SelectFilter({ selectedFilter, handleFilterChange }: SelectFilterProps) {
    return (
        <select className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200 cursor-pointer min-w-[50px]"
            value={selectedFilter}
            onChange={(event) =>
                handleFilterChange(event.target.value as AlertFilter)
            }
        >
            <option value="all">All</option>
            <option value="open">Open</option>
            <option value="investigating">Investigating</option>
            <option value="resolved">Resolved</option>
        </select>
    )
}