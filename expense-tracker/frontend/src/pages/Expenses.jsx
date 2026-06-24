import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import ExpenseTable from '../components/ExpenseTable';
import ExpenseForm from '../components/ExpenseForm';
import api from '../services/api';

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [sort, setSort] = useState('created_at');
  const [order, setOrder] = useState('desc');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  async function loadExpenses(nextSort = sort, nextOrder = order) {
    setLoading(true);
    setError('');

    try {
      const response = await api.get('/expenses', {
        params: { sort: nextSort, order: nextOrder },
      });
      setExpenses(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load expenses');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadExpenses();
  }, [sort, order]);

  function handleSort(column, nextOrder) {
    setSort(column);
    setOrder(nextOrder);
  }

  async function handleCreate(payload) {
    try {
      await api.post('/expenses', payload);
      setShowForm(false);
      await loadExpenses();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create expense');
    }
  }

  async function handleUpdate(payload) {
    try {
      await api.put(`/expenses/${editingExpense.id}`, payload);
      setEditingExpense(null);
      await loadExpenses();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update expense');
    }
  }

  async function handleDelete(expense) {
    const confirmed = window.confirm(`Delete expense "${expense.category}" for $${expense.amount}?`);
    if (!confirmed) return;

    try {
      await api.delete(`/expenses/${expense.id}`);
      await loadExpenses();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete expense');
    }
  }

  return (
    <Layout>
      <div className="page-header">
        <div>
          <h2>My Expenses</h2>
          <p className="subtitle">Add, edit, and sort your expenses</p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setEditingExpense(null);
            setShowForm((value) => !value);
          }}
        >
          {showForm ? 'Close Form' : 'Add Expense'}
        </button>
      </div>

      {error && <p className="error-banner">{error}</p>}

      {showForm && !editingExpense && (
        <ExpenseForm submitLabel="Add Expense" onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
      )}

      {editingExpense && (
        <ExpenseForm
          initialValues={editingExpense}
          submitLabel="Update Expense"
          onSubmit={handleUpdate}
          onCancel={() => setEditingExpense(null)}
        />
      )}

      {loading ? (
        <div className="card empty-state">
          <p>Loading expenses...</p>
        </div>
      ) : (
        <ExpenseTable
          expenses={expenses}
          sort={sort}
          order={order}
          onSort={handleSort}
          onEdit={(expense) => {
            setShowForm(false);
            setEditingExpense(expense);
          }}
          onDelete={handleDelete}
        />
      )}
    </Layout>
  );
}
