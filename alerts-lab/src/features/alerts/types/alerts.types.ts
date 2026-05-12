export type AlertSeverity =
    | "low"
    | "medium"
    | "high"
    | "critical";

export type AlertStatus =
    | "open"
    | "investigating"
    | "resolved";

export type AlertFilter = AlertStatus | "all";

export type AlertSort =
    | "newest first"
    | "severity";

export const severityOrder = {
    low: 1,
    medium: 2,
    high: 3,
    critical: 4,
  };  

export type SecurityAlert = {
    id: string;
    title: string;
    description: string;
    severity: AlertSeverity;
    status: AlertStatus;
    source: string;
    createdAt: string;
    affectedUser: {
        id: string;
        name: string;
        email: string;
    };
};