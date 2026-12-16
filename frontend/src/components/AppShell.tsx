import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Icon } from "./Icon";

export function AppShell() {
  const { user, logout } = useAuth();
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/"><span className="brand-mark"><Icon name="check" /></span><span>LIKCLICK</span></Link>
        <div className="user-actions">
          <span>{user?.name}</span>
          <button className="button subtle" onClick={() => void logout()}><Icon name="logout" />Déconnexion</button>
        </div>
      </header>
      <nav className="main-nav" aria-label="Navigation principale">
        <Link to="/">Mes tâches</Link>
        <Link to="/tasks/new">Nouvelle tâche</Link>
      </nav>
      <main className="page"><Outlet /></main>
    </div>
  );
}
