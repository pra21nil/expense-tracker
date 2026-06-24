const db = require('../config/db');

const ALLOWED_SORT = ['category', 'amount', 'created_at', 'updated_at'];

function listExpenses(req, res) {
  const sort = ALLOWED_SORT.includes(req.query.sort) ? req.query.sort : 'created_at';
  const order = req.query.order === 'asc' ? 'ASC' : 'DESC';

  const expenses = db
    .prepare(
      `SELECT id, category, amount, comments, created_at, updated_at
       FROM expenses
       WHERE user_id = ?
       ORDER BY ${sort} ${order}`
    )
    .all(req.user.userId);

  return res.json(expenses);
}

function createExpense(req, res) {
  const { category, amount, comments } = req.body;

  if (!category || amount === undefined || amount === null) {
    return res.status(400).json({ error: 'Category and amount are required' });
  }

  const parsedAmount = Number(amount);
  if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
    return res.status(400).json({ error: 'Amount must be a positive number' });
  }

  const result = db
    .prepare(
      `INSERT INTO expenses (user_id, category, amount, comments)
       VALUES (?, ?, ?, ?)`
    )
    .run(req.user.userId, category.trim(), parsedAmount, comments?.trim() || null);

  const expense = db
    .prepare('SELECT id, category, amount, comments, created_at, updated_at FROM expenses WHERE id = ?')
    .get(result.lastInsertRowid);

  return res.status(201).json(expense);
}

function updateExpense(req, res) {
  const { id } = req.params;
  const { category, amount, comments } = req.body;

  if (!category || amount === undefined || amount === null) {
    return res.status(400).json({ error: 'Category and amount are required' });
  }

  const parsedAmount = Number(amount);
  if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
    return res.status(400).json({ error: 'Amount must be a positive number' });
  }

  const result = db
    .prepare(
      `UPDATE expenses
       SET category = ?, amount = ?, comments = ?, updated_at = datetime('now')
       WHERE id = ? AND user_id = ?`
    )
    .run(category.trim(), parsedAmount, comments?.trim() || null, id, req.user.userId);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Expense not found' });
  }

  const expense = db
    .prepare('SELECT id, category, amount, comments, created_at, updated_at FROM expenses WHERE id = ?')
    .get(id);

  return res.json(expense);
}

function deleteExpense(req, res) {
  const { id } = req.params;

  const result = db
    .prepare('DELETE FROM expenses WHERE id = ? AND user_id = ?')
    .run(id, req.user.userId);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Expense not found' });
  }

  return res.status(204).send();
}

function getSummary(req, res) {
  const summary = db
    .prepare(
      `SELECT category, SUM(amount) AS total
       FROM expenses
       WHERE user_id = ?
       GROUP BY category
       ORDER BY total DESC`
    )
    .all(req.user.userId);

  return res.json(summary);
}

module.exports = {
  listExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  getSummary,
};
