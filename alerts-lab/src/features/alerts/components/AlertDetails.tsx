import type { AlertDetailsProps } from "../types/alertsProps.types";
import { SeverityBadge } from "./SeverityBadge";

export function AlertDetails({alert, onClose}: AlertDetailsProps) {
    if( !alert ){
        return null;
    }
    return (
        <aside className="fixed top-0 right-0 z-50 h-full w-full max-w-md overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Alert Details
            </p>
  
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              {alert.title}
            </h2>
          </div>
  
          <button
            onClick={onClose}
            className="rounded-lg px-3 py-1 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            Close
          </button>
        </div>
  
        <div className="mt-6">
          <SeverityBadge severity={alert.severity} />
        </div>
  
        <div className="mt-6 space-y-5">
          <section>
            <h3 className="text-sm font-semibold text-slate-900">
              Description
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              {alert.description}
            </p>
          </section>
  
          <section className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
            <p>
              <span className="font-medium text-slate-900">Status:</span>{" "}
              {alert.status}
            </p>
  
            <p>
              <span className="font-medium text-slate-900">Source:</span>{" "}
              {alert.source}
            </p>
  
            <p>
              <span className="font-medium text-slate-900">Created:</span>{" "}
              {new Date(alert.createdAt).toLocaleString()}
            </p>
          </section>
  
          <section className="rounded-xl border border-slate-200 p-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Affected User
            </h3>
  
            <div className="mt-3 space-y-1 text-sm text-slate-600">
              <p>{alert.affectedUser.name}</p>
              <p>{alert.affectedUser.email}</p>
              <p className="text-xs text-slate-400">
                ID: {alert.affectedUser.id}
              </p>
            </div>
          </section>
        </div>
      </aside>
    )
}