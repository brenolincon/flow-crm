// src/components/ui/MetricCard.tsx

type MetricCardProps = {
  title: string;
  value: string;
  description: string;
};

export function MetricCard({ title, value, description }: MetricCardProps) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <strong className="mt-2 block text-2xl font-bold">{value}</strong>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
  );
}
