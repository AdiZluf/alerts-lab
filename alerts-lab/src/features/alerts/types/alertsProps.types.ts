import type { AlertFilter, AlertSeverity, AlertSort, AlertStatus, SecurityAlert } from "./alerts.types";

export type AlertCardProps = {
    alert: SecurityAlert;
    handleResolveAlert: (value: string, status: AlertStatus) => void;
    onClick: (id: string) => void;
};

export type AlertDetailsProps = {
    alert: SecurityAlert;
    onClose: () => void;
};

export type SeverityBadgeProps = {
    severity: AlertSeverity;
};

export type SelectFilterProps = {
    selectedFilter: AlertFilter;
    handleFilterChange: (filter: AlertFilter) => void;
}

export type SearchBarProps = {
    searchTerm: string;
    handleSearchChange: (value: string) => void;
}

export type SortByProps = {
    selectedSort: AlertSort;
    handleSortChange: (sortBy: AlertSort) => void;
}