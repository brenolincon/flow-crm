// src/components/layout/Header.tsx

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div>
        <h2 className="text-lg font-semibold">Dashboard</h2>
        <p className="text-sm text-gray-500">Visão geral do CRM</p>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">Breno Oliveira</span>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-sm font-bold">
          BO
        </div>
      </div>
    </header>
  );
}
