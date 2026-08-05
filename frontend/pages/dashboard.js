import Layout from '../src/components/Layout';
import MetricCard from '../src/components/MetricCard';

export default function Dashboard() {
  return (
    <Layout>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <MetricCard title="Total Sales" value="$25,000" />
        <MetricCard title="Total Customers" value="1250" />
        <MetricCard title="Total Orders" value="320" />
      </div>
    </Layout>
  );
}