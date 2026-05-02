// src/app/router.tsx

import { createBrowserRouter } from "react-router-dom";

import App from "../App";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { LeadsPage } from "../pages/LeadsPage";
import { CustomersPage } from "../pages/CustomersPage";
import { OpportunitiesPage } from "../pages/OpportunitiesPage";
import { TasksPage } from "../pages/TasksPage";
import { ReportsPage } from "../pages/ReportsPage";

export const router = createBrowserRouter([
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
  {
    path: "/login",
    element: <LoginPage />,
  },
]);
