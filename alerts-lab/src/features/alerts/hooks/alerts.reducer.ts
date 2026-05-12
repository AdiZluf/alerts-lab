import type { AlertFilter, AlertSort } from "../types/alerts.types";

export type ControlsState = {
    selectedFilter: AlertFilter;
    searchTerm: string;
    orderBySort: AlertSort;
};

export type ControlsAction =
    | { type: "SET_FILTER"; payload: AlertFilter }
    | { type: "SET_SEARCH"; payload: string }
    | { type: "SET_SORT"; payload: AlertSort }
    | { type: "RESET" };

export const initialControlsState: ControlsState = {
    selectedFilter: "all",
    searchTerm: "",
    orderBySort: "newest first",
};

export function alertsReducer(
    state: ControlsState,
    action: ControlsAction
): ControlsState {
    switch (action.type) {
        case "SET_FILTER":
            return {
                ...state,
                selectedFilter: action.payload,
            };

        case "SET_SEARCH":
            return {
                ...state,
                searchTerm: action.payload,
            };

        case "SET_SORT":
            return {
                ...state,
                orderBySort: action.payload,
            };

        case "RESET":
            return initialControlsState;

        default:
            return state;
    }
}