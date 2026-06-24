function formatDate(value) {
  if (!value) return '-';
  return new Date(value).toLocaleString();
}

function formatAmount(value) {
  return `$${Number(value).toFixed(2)}`;
}

export default function ExpenseTable({ expenses, sort, order, onSort, onEdit, onDelete }) {
  function handleSort(column) {
    if (sort === column) {
      onSort(column, order === 'asc' ? 'desc' : 'asc');
      return;
    }
    onSort(column, 'desc');
  }

  function sortIndicator(column) {
    if (sort !== column) return '';
    return order === 'asc' ? ' ▲' : ' ▼';
  }

  if (expenses.length === 0) {
    return (
      <div className="card empty-state">
        <p>No expenses yet. Add your first expense to get started.</p>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <table>
        <thead>
          <tr>
            <th>
              <button type="button" className="sort-btn" onClick={() => handleSort('category')}>
                Category{sortIndicator('category')}
              </button>
            </th>
            <th>
              <button type="button" className="sort-btn" onClick={() => handleSort('amount')}>
                Amount{sortIndicator('amount')}
              </button>
            </th>
            <th>
              <button type="button" className="sort-btn" onClick={() => handleSort('created_at')}>
                Created At{sortIndicator('created_at')}
              </button>
            </th>
            <th>
              <button type="button" className="sort-btn" onClick={() => handleSort('updated_at')}>
                Updated At{sortIndicator('updated_at')}
              </button>
            </th>
            <th>Comments</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td>{expense.category}</td>
              <td>{formatAmount(expense.amount)}</td>
              <td>{formatDate(expense.created_at)}</td>
              <td>{formatDate(expense.updated_at)}</td>
              <td>{expense.comments || '-'}</td>
              <td className="actions-cell">
                <button type="button" className="btn btn-small" onClick={() => onEdit(expense)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-small btn-danger"
                  onClick={() => onDelete(expense)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
