import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api/client";
import type { TaskInput, TaskStatus } from "../types";

export function TaskEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState<TaskInput>({ title: "", description: "", status: "todo", dueDate: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    api.task(id).then(({ task }) => setForm({
      title: task.title, description: task.description, status: task.status, dueDate: task.dueDate.slice(0, 10),
    })).catch((error) => setError(error.message));
  }, [id]);

  async function submit(event: FormEvent) {
    event.preventDefault(); setSaving(true); setError("");
    try {
      if (id) await api.updateTask(id, form); else await api.createTask(form);
      navigate("/");
    } catch (error) { setError((error as Error).message); }
    finally { setSaving(false); }
  }

  return <>
    <section className="page-heading"><div><span className="eyebrow">{id ? "Modification" : "Nouvelle action"}</span><h1>{id ? "Modifier la tâche" : "Créer une tâche"}</h1><p>Définissez clairement le résultat attendu.</p></div></section>
    <section className="editor-panel">
      <form onSubmit={submit} className="form-stack">
        {error && <div className="message-error">{error}</div>}
        <label>Titre<input required maxLength={120} value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label>
        <label>Description<textarea rows={5} maxLength={2000} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
        <div className="form-grid">
          <label>Statut<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as TaskStatus })}>
            <option value="todo">À faire</option><option value="in_progress">En cours</option><option value="done">Terminée</option>
          </select></label>
          <label>Échéance<input type="date" required value={form.dueDate} onChange={(event) => setForm({ ...form, dueDate: event.target.value })} /></label>
        </div>
        <div className="form-actions"><button className="button" type="button" onClick={() => navigate("/")}>Annuler</button><button className="button primary" type="submit" disabled={saving}>{saving ? "Enregistrement…" : "Enregistrer"}</button></div>
      </form>
    </section>
  </>;
}
