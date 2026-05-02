// src/features/dashboard/DashboardPage.tsx

import { MetricCard } from "../../components/ui/MetricCard";

export function DashboardPage() {
  return (
    <section>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray-500">
          Acompanhe os principais indicadores comerciais.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Leads" value="128" description="Leads cadastrados" />

        <MetricCard title="Clientes" value="42" description="Clientes ativos" />

        <MetricCard
          title="Oportunidades"
          value="31"
          description="Em andamento"
        />

        <MetricCard
          title="Receita prevista"
          value="R$ 84.500"
          description="Pipeline comercial"
        />
      </div>
    </section>
  );
}
