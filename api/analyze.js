// api/analyze.js

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Only POST allowed' });
    return;
  }

  const body = req.body || null;

  res.status(200).json({
    message: 'Backend je živ 🚀',
    received: body,
  });
}
