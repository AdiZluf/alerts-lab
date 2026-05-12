import type { SearchBarProps } from "../types/alertsProps.types";

export function SearchBar({searchTerm, handleSearchChange}: SearchBarProps){
    return (
        <input className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-700 shadow-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
        type="text"
        value={searchTerm}
        onChange={(event) =>
            handleSearchChange(event.target.value)
        }
        placeholder="Search Alerts..."></input>
    )
}