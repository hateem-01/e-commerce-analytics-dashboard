export default function handler(req, res) {
  const { query } = req.query;
  if (!query) {
    res.status(400).json({ error: 'Query parameter is required' });
    return;
  }

  // Mock search logic
  const results = [
    'Product A',
    'Product B',
  ].filter((product) => product.includes(query));

  res.status(200).json({ results });
}