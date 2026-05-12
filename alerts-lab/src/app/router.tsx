import { createBrowserRouter } from "react-router-dom";
import { AlertsPage } from "../features/alerts/AlertsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AlertsPage />,
  },
]);