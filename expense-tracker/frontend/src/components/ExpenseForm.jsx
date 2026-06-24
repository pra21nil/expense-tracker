import { useState } from 'react';

const CATEGORIES = [
  'Food',
  'Travel',
  'Rent',
  'Utilities',
  'Entertainment',
  'Healthcare',
  'Shopping',
  'Other',
];

export default function ExpenseForm({ initialValues, onSubmit, onCancel, submitLabel }) {
  const [category, setCategory] = useState(initialValues?.category || CATEGORIES[0]);
  const [amount, setAmount] = useState(initialValues?.amount?.toString() || '');
  const [comments, setComments] = useState(initialValues?.comments || '');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const parsedAmount = Number(amount);

    if (!category.trim()) {
      setError('Category is required');
      return;
    }

    if (!amount || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Amount must be a positive number');
      return;
    }

    setError('');
    onSubmit({
      category: category.trim(),
      amount: parsedAmount,
      comments: comments.trim(),
    });
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h3>{submitLabel}</h3>

      <label>
        Category
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label>
        Amount
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          required
        />
      </label>

      <label>
        Comments (optional)
        <textarea
          rows={3}
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          placeholder="Add a note..."
        />
      </label>

      {error && <p className="error-text">{error}</p>}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
