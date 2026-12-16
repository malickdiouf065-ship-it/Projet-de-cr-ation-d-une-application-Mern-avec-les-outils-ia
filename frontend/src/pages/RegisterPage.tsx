import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthLayout } from "../components/AuthLayout";
import { useAuth } from "../context/AuthContext";

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  async function submit(event: FormEvent) {
    event.preventDefault(); setError("");
    try { await register(name, email, password); navigate("/"); } catch (error) { setError((error as Error).message); }
  }
  return <AuthLayout title="Créer votre espace" subtitle="Commencez à organiser vos tâches en quelques secondes.">
    <form onSubmit={submit} className="form-stack">
      {error && <div className="message-error">{error}</div>}
      <label>Nom complet<input required minLength={2} value={name} onChange={(event) => setName(event.target.value)} /></label>
      <label>Adresse e-mail<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <label>Mot de passe<input type="password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} /></label>
      <button className="button primary" type="submit">Créer mon compte</button>
      <p className="form-footer">Déjà inscrit ? <Link to="/login">Se connecter</Link></p>
    </form>
  </AuthLayout>;
}
