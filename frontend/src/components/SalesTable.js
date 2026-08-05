export default function SalesTable() {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6">
      <table className="min-w-full">
        <thead className="border-b">
          <tr>
            <th className="py-2 text-left">Product</th>
            <th className="py-2 text-left">Sales</th>
            <th className="py-2 text-left">Revenue</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="py-2">Product A</td>
            <td className="py-2">150</td>
            <td className="py-2">$3,000</td>
          </tr>
          {/* Add more rows as needed */}
        </tbody>
      </table>
    </div>
  );
}