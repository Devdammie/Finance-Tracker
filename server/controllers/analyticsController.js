import Transaction from "../models/transactionModel.js";

export const getAnalytics = async (req, res) => {
  const transactions = await Transaction.find({ userId: req.user._id });
  const grouped = {};

  transactions.forEach(t => {
    const month = new Date(t.date).toISOString().slice(0, 7); // e.g. 2025-10
    grouped[month] = (grouped[month] || 0) + t.amount * (t.type === "expense" ? -1 : 1);
  });

  const months = Object.keys(grouped).sort();
  const values = months.map(m => grouped[m]);

  // Simple prediction: average of last 3 months
  const avg = values.slice(-3).reduce((a,b)=>a+b,0) / Math.min(values.length,3);
  const predictedNext = avg.toFixed(2);

  res.json({ months, values, predictedNext });
};
