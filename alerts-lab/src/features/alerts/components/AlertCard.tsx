import type { AlertCardProps } from "../types/alertsProps.types";
import { SeverityBadge } from "./SeverityBadge";

export function AlertCard({ alert, handleResolveAlert, onClick}: AlertCardProps) {
    return (
        <article
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md" onClick={() => onClick(alert.id)}>
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                        {alert.title}
                    </h2>

                    <p className="mt-1 text-sm text-slate-600">
                        {alert.description}
                    </p>
                </div>
                <SeverityBadge severity={alert.severity}></SeverityBadge>

            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                <p>Status: {alert.status}</p>
                <p>Source: {alert.source}</p>
                <p>User: {alert.affectedUser.name}</p>

                <button
                    className={`ml-auto rounded-lg px-4 py-2 text-sm font-medium shadow-sm transition cursor-pointer hover:shadow-md ${alert.status === "resolved"
                            ? "bg-green-100 text-green-700 cursor-default"
                            : "bg-slate-900 text-white hover:bg-slate-800"
                        }`}
                    onClick={(e) => {e.stopPropagation(); handleResolveAlert(alert.id,  alert.status === "resolved" ? "open" : "resolved");}}
                >
                    {alert.status === "resolved" ? "Resolved" : "Resolve"}
                </button>
            </div>
        </article>
    )
}