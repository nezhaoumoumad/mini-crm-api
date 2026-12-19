import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { logout as apiLogout } from '../api';

export default function Layout() {
  const navigate = useNavigate();

  async function logout() {
    try {
      await apiLogout();
    } finally {
      localStorage.removeItem('token');
      navigate('/login');
    }
  }

  return (
    <>
      <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
        <Link className="navbar-brand" to="/">
          Mini CRM
        </Link>
        <div className="navbar-nav me-auto">
          <NavLink className="nav-link" to="/" end>
            Tableau de bord
          </NavLink>
          <NavLink className="nav-link" to="/clients">
            Clients
          </NavLink>
        </div>
        <button className="btn btn-outline-light btn-sm" onClick={logout}>
          Déconnexion
        </button>
      </nav>
      <Outlet />
    </>
  );
}