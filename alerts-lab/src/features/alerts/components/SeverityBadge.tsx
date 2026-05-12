import type { SeverityBadgeProps } from "../types/alertsProps.types";

export function SeverityBadge({ severity }: SeverityBadgeProps) {
    let severityClass;
    switch (severity) {
        case "low":
            severityClass = "bg-blue-100 text-blue-700";
            break;
        case "medium":
            severityClass = "bg-yellow-100 text-yellow-700";
            break;
        case "high":
            severityClass = "bg-orange-100 text-orange-700";
            break;
        case "critical":
            severityClass = "bg-red-100 text-red-700";
            break;
        default:
            severityClass = "bg-gray-100 text-gray-700";
            break;
    }
    return (
        <span className={`rounded-full px-3 py-1 text-sm font-medium ${severityClass}`}>
            {severity}
        </span>
    )
}