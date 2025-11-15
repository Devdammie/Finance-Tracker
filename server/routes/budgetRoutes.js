import express from 'express';
const router = express.Router();

// example endpoints
router.get('/', (req, res) => res.json({ message: 'budgets' }));
router.post('/', (req, res) => res.status(201).json({ message: 'budget created' }));

export default router;