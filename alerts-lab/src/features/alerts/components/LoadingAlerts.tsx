export function LoadingAlerts() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-300 border-t-slate-700"></div>

            <h2 className="mt-6 text-xl font-semibold text-slate-800">
                Loading alerts...
            </h2>

            <p className="mt-2 text-sm text-slate-500">
                Please wait while we fetch the latest security alerts.
            </p>
        </div>
    )
}

