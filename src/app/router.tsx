import { createBrowserRouter } from "react-router-dom";

import App from "../App";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { LoginPage } from "../features/auth/LoginPage";
import { ProtectedRoute } from "../features/auth/ProtectedRoute";

import { LeadsPage } from "../pages/LeadsPage";
import { CustomersPage } from "../pages/CustomersPage";
import { OpportunitiesPage } from "../pages/OpportunitiesPage";
import { TasksPage } from "../pages/TasksPage";
import { ReportsPage } from "../pages/ReportsPage";

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <App />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: "leads",
            element: <LeadsPage />,
          },
          {
            path: "customers",
            element: <CustomersPage />,
          },
          {
            path: "opportunities",
            element: <OpportunitiesPage />,
          },
          {
            path: "tasks",
            element: <TasksPage />,
          },
          {
            path: "reports",
            element: <ReportsPage />,
          },
        ],
      },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
]);
