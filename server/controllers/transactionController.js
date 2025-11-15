import Transaction from '../models/transactionModel.js';

export const addTransaction = async (req, res) => {
  const transaction = await Transaction.create({ ...req.body, userId: req.user._id });
  res.status(201).json(transaction);
};

export const getTransactions = async (req, res) => {
  const transactions = await Transaction.find({ userId: req.user._id }).sort({ date: -1 });
  res.json(transactions);
};

export const deleteTransaction = async (req, res) => {
  await Transaction.findByIdAndDelete(req.params.id);
  res.json({ message: 'Transaction deleted' });
};
