import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { Icon } from "../components/Icon";
import type { Task, TaskStatus } from "../types";

const labels: Record<TaskStatus, string> = { todo: "À faire", in_progress: "En cours", done: "Terminée" };

export function DashboardPage() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<"all" | TaskStatus>("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.tasks().then(({ tasks }) => setTasks(tasks)).catch((error) => setError(error.message)).finally(() => setLoading(false));
  }, []);

  const visible = useMemo(() => tasks.filter((task) =>
    (filter === "all" || task.status === filter) &&
    `${task.title} ${task.description}`.toLowerCase().includes(query.toLowerCase())
  ), [tasks, filter, query]);

  async function remove(id: string) {
    if (!window.confirm("Supprimer cette tâche ?")) return;
    await api.deleteTask(id);
    setTasks((current) => current.filter((task) => task._id !== id));
  }

  if (loading) return <div className="loading"><span className="spinner" />Chargement des tâches…</div>;

  return <>
    <section className="page-heading">
      <div><span className="eyebrow">Espace personnel</span><h1>Mes tâches</h1><p>Gardez une vue claire sur vos prochaines actions.</p></div>
      <button className="button primary" onClick={() => navigate("/tasks/new")}><Icon name="add" />Nouvelle tâche</button>
    </section>
    <section className="stats" aria-label="Synthèse">
      <div><span>À faire</span><strong>{tasks.filter((task) => task.status === "todo").length}</strong></div>
      <div><span>En cours</span><strong>{tasks.filter((task) => task.status === "in_progress").length}</strong></div>
      <div><span>Terminées</span><strong>{tasks.filter((task) => task.status === "done").length}</strong></div>
    </section>
    <section className="panel">
      <div className="toolbar">
        <input className="search" placeholder="Rechercher une tâche…" value={query} onChange={(event) => setQuery(event.target.value)} />
        <div className="filters">
          {(["all", "todo", "in_progress", "done"] as const).map((value) =>
            <button className={`button filter ${filter === value ? "active" : ""}`} key={value} onClick={() => setFilter(value)}>
              {value === "all" ? "Toutes" : labels[value]}
            </button>
          )}
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      {!error && visible.length === 0 && <div className="empty"><h2>Aucune tâche ici</h2><p>Ajoutez une tâche ou modifiez vos filtres.</p></div>}
      {visible.length > 0 && <div className="table-wrap"><table>
        <thead><tr><th>Tâche</th><th>Échéance</th><th>Statut</th><th><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>{visible.map((task) => <tr key={task._id}>
          <td><strong>{task.title}</strong><p>{task.description || "Sans description"}</p></td>
          <td>{new Date(task.dueDate).toLocaleDateString("fr-FR")}</td>
          <td><span className={`badge ${task.status}`}>{labels[task.status]}</span></td>
          <td><div className="row-actions">
            <Link to={`/tasks/${task._id}/edit`} aria-label={`Modifier ${task.title}`}><Icon name="edit" /></Link>
            <button className="icon-button" onClick={() => void remove(task._id)} aria-label={`Supprimer ${task.title}`}><Icon name="delete" /></button>
          </div></td>
        </tr>)}</tbody>
      </table></div>}
    </section>
  </>;
}
