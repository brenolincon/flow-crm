// src/components/layout/Sidebar.tsx

import { NavLink } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", path: "/" },
  { label: "Leads", path: "/leads" },
  { label: "Clientes", path: "/customers" },
  { label: "Oportunidades", path: "/opportunities" },
  { label: "Tarefas", path: "/tasks" },
  { label: "Relatórios", path: "/reports" },
];

export function Sidebar() {
  return (
    <aside className="w-64 min-h-screen border-r bg-white p-6">
      <h1 className="mb-8 text-2xl font-bold">FlowCRM</h1>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              [
                "block rounded-lg px-4 py-2 text-sm font-medium",
                isActive
                  ? "bg-gray-900 text-white"
                  : "text-gray-600 hover:bg-gray-100",
              ].join(" ")
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
