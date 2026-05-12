import { useEffect, useReducer, useState } from "react";
import { AlertCard } from "./components/AlertCard";
import { mockAlerts } from "./data/alerts.mock";
import { severityOrder, type AlertFilter, type AlertSort, type AlertStatus, type SecurityAlert } from "./types/alerts.types";
import { SelectFilter } from "./components/SelectFilter";
import { EmptyState } from "./components/EmptyState";
import { SearchBar } from "./components/SearchBar";
import { OrderBySort } from "./components/OrderBySort";
import { LoadingAlerts } from "./components/LoadingAlerts";
import { FailedState } from "./components/FailedState";
import { alertsReducer, type ControlsState } from "./hooks/alerts.reducer";
import { AlertDetails } from "./components/alertDetails";



export function AlertsPage() {
    const [alerts, setAlerts] = useState<SecurityAlert[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedAlertId, setSelectedAlert] = useState<string | null>(null);


    const initialControlsState: ControlsState = {
        selectedFilter: "all",
        searchTerm: "",
        orderBySort: "newest first",
    };
    const [controls, dispatch] = useReducer(
        alertsReducer,
        initialControlsState
    );

    useEffect(() => {
        try {
            setIsLoading(true);

            const timeoutId = setTimeout(() => {
                setAlerts(mockAlerts);
                setIsLoading(false);
            }, 700);

            return () => clearTimeout(timeoutId);
        } catch {
            setError("Failed to load alerts");
            setIsLoading(false);
        }
    }, []);


    const filteredAlerts = alerts
        .filter((alert) => {
            return controls.selectedFilter === "all" || alert.status === controls.selectedFilter;
        })
        .filter((alert) => {
            const searchValue = controls.searchTerm.toLowerCase().trim();

            return (
                alert.title.toLowerCase().includes(searchValue) ||
                alert.description.toLowerCase().includes(searchValue) ||
                alert.source.toLowerCase().includes(searchValue) ||
                alert.affectedUser.name.toLowerCase().includes(searchValue) ||
                alert.affectedUser.email.toLowerCase().includes(searchValue)
            );
        });

    let sortedAlerts;

    if (controls.orderBySort === 'newest first') {
        sortedAlerts = [...filteredAlerts].sort((a, b) => {
            return (
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
            );
        });
    }
    else {
        sortedAlerts = [...filteredAlerts].sort((a, b) => {
            return severityOrder[b.severity] - severityOrder[a.severity];
        })
    }

    const selectedAlert = alerts.find(alert => alert.id === selectedAlertId);

    const handleSelect = (id: string) => {
        if (selectedAlertId === id) {
            setSelectedAlert(null);
        }
        else {
            setSelectedAlert(id);
        }
    }
    const handleCloseDeatils = () => {
        setSelectedAlert(null);
    }

    const handleFilterChange = (filter: AlertFilter) => {
        dispatch({
            type: "SET_FILTER",
            payload: filter,
        });
    }

    const handleSearchChange = (searchText: string) => {
        dispatch({
            type: "SET_SEARCH",
            payload: searchText,
        });
    }

    const handleSortChange = (sortBy: AlertSort) => {
        dispatch({
            type: "SET_SORT",
            payload: sortBy,
        });
    }

    const handleResolveAlert = (id: string, status: AlertStatus) => {
        setAlerts(prev => prev.map(alert =>
            alert.id === id ? { ...alert, status: status } : alert));
    }

    if (isLoading) {
        return <LoadingAlerts />;
    }

    if (error) {
        return <FailedState />;
    }
    return (
        <main className="min-h-screen bg-slate-50 p-8">
            <section className="mx-auto max-w-6xl">
                <h1 className="text-3xl font-bold text-slate-900">
                    Security Alerts
                </h1>

                <p className="mt-2 text-slate-600">
                    Review and manage security alerts.
                </p>
                <div className="flex items-start justify-between gap-4">
                    <SearchBar
                        searchTerm={controls.searchTerm}
                        handleSearchChange={handleSearchChange}
                    />
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <OrderBySort
                            selectedSort={controls.orderBySort}
                            handleSortChange={handleSortChange}
                        ></OrderBySort>
                        <SelectFilter
                            selectedFilter={controls.selectedFilter}
                            handleFilterChange={handleFilterChange}
                        />
                    </div>
                </div>
                <div className="mt-6 space-y-4">
                    {sortedAlerts.length > 0 ? (
                        sortedAlerts.map((alert) =>
                            <AlertCard alert={alert} key={alert.id} handleResolveAlert={handleResolveAlert} onClick={handleSelect}></AlertCard>
                        )) : (<EmptyState></EmptyState>)}
                </div>
                {selectedAlert && (
                    <AlertDetails alert={selectedAlert} onClose={handleCloseDeatils} />
                )}            
                </section>
        </main>
    )
}