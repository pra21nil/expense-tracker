import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Expense Tracker</h1>
          {user && <p className="subtitle">Signed in as {user.email}</p>}
        </div>
        <nav className="nav-links">
          <Link to="/expenses">Expenses</Link>
          <Link to="/dashboard">Dashboard</Link>
          <button type="button" className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
}
