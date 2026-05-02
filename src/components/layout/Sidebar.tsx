// src/components/layout/Sidebar.tsx

const menuItems = [
  "Dashboard",
  "Leads",
  "Clientes",
  "Oportunidades",
  "Tarefas",
  "Relatórios",
];

export function Sidebar() {
  return (
    <aside className="w-64 min-h-screen border-r bg-white p-6">
      <h1 className="mb-8 text-2xl font-bold">FlowCRM</h1>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <button
            key={item}
            className="w-full rounded-lg px-4 py-2 text-left text-sm font-medium hover:bg-gray-100"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}
