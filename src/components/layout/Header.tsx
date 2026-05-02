import { useAuth } from "../../features/auth/useAuth";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div>
        <h2 className="text-lg font-semibold">Dashboard</h2>
        <p className="text-sm text-slate-500">Visão geral do CRM</p>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-slate-600">
          {user?.name ?? "Usuário"}
        </span>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-sm font-bold">
          {user?.name
            .split(" ")
            .map((name) => name[0])
            .join("")
            .slice(0, 2)}
        </div>

        <button
          onClick={logout}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          Sair
        </button>
      </div>
    </header>
  );
}
