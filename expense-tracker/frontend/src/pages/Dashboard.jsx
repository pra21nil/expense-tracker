import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import ExpenseChart from '../components/ExpenseChart';
import api from '../services/api';

export default function Dashboard() {
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadSummary() {
      setLoading(true);
      setError('');

      try {
        const response = await api.get('/expenses/summary');
        setSummary(response.data);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to load chart data');
      } finally {
        setLoading(false);
      }
    }

    loadSummary();
  }, []);

  return (
    <Layout>
      <div className="page-header">
        <div>
          <h2>Dashboard</h2>
          <p className="subtitle">Category-wise expense distribution</p>
        </div>
      </div>

      {error && <p className="error-banner">{error}</p>}

      {loading ? (
        <div className="card empty-state">
          <p>Loading chart...</p>
        </div>
      ) : (
        <ExpenseChart data={summary} />
      )}
    </Layout>
  );
}
