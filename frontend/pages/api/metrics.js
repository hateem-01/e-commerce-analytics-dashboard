export default function handler(req, res) {
  res.status(200).json({ sales: 1200, revenue: 50000, customers: 230 });
}