import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { AuthLayout } from "../components/AuthLayout";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  if (user) return <Navigate to="/" replace />;
  async function submit(event: FormEvent) {
    event.preventDefault(); setError("");
    try { await login(email, password); navigate("/"); } catch (error) { setError((error as Error).message); }
  }
  return <AuthLayout title="Bon retour" subtitle="Connectez-vous pour retrouver vos tâches.">
    <form onSubmit={submit} className="form-stack">
      {error && <div className="message-error">{error}</div>}
      <label>Adresse e-mail<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <label>Mot de passe<input type="password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
      <button className="button primary" type="submit">Se connecter</button>
      <p className="form-footer">Pas encore de compte ? <Link to="/register">Créer un compte</Link></p>
    </form>
  </AuthLayout>;
}
