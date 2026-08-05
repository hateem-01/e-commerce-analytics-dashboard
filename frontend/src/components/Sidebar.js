import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="bg-secondary-gradient w-64 min-h-screen p-6">
      <ul className="space-y-4">
        <li><Link href="/dashboard">Dashboard</Link></li>
        <li><Link href="/products">Products</Link></li>
        <li><Link href="/analytics">Analytics</Link></li>
      </ul>
    </aside>
  );
}