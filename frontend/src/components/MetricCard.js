export default function MetricCard({ title, value }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h2>
      <p className="mt-4 text-2xl font-bold text-primary-gradient">{value}</p>
    </div>
  );
}