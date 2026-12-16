import type { ReactNode } from "react";
import { Icon } from "./Icon";

export function AuthLayout({ children, title, subtitle }: { children: ReactNode; title: string; subtitle: string }) {
  return (
    <div className="auth-page">
      <div className="auth-orb auth-orb-one" />
      <div className="auth-orb auth-orb-two" />
      <header className="auth-header">
        <span className="brand-mark"><Icon name="check" /></span>
        <span className="auth-brand-copy"><strong>LIKCLICK</strong><small>Organisez. Avancez. Réussissez.</small></span>
      </header>
      <div className="auth-grid">
        <section className="auth-card">
          <div className="auth-kicker"><span /> Votre espace personnel</div>
          <h1>{title}</h1>
          <p className="muted">{subtitle}</p>
          {children}
          <div className="auth-trust">
            <span>Rapide</span><span>Sécurisé</span><span>Personnel</span>
          </div>
        </section>
        <aside className="auth-hero">
          <span className="eyebrow">Votre espace calme</span>
          <h2>Chaque clic vous rapproche de vos objectifs.</h2>
          <p>Une expérience élégante pour organiser vos priorités, avancer rapidement et garder le contrôle.</p>
          <div className="hero-note">“Moins de bruit. Plus d’action.”</div>
        </aside>
      </div>
    </div>
  );
}
