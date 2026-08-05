export default function StatusBadge({ status }) {
  const statusColors = {
    success: 'green-500',
    warning: 'yellow-500',
    error: 'red-500',
  };

  return (
    <span className={`px-3 py-1 rounded-full bg-${statusColors[status]} text-white`}>
      {status}
    </span>
  );
}