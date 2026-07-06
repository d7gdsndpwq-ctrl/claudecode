import { TEMPLATES } from "../templates";
import type { Template } from "../types";

interface TemplatesProps {
  onUse: (template: Template) => void;
}

export default function Templates({ onUse }: TemplatesProps) {
  return (
    <div>
      <p className="app-tagline" style={{ marginBottom: 18 }}>
        Starting points, not scripts — swap in your own specifics before you post.
      </p>
      <div className="template-grid">
        {TEMPLATES.map((t) => (
          <div className="card template-card" key={t.id}>
            <div>
              <p className="template-name">{t.name}</p>
              <p className="template-desc">{t.description}</p>
            </div>
            <div className="template-preview">{t.body}</div>
            <button className="btn btn-primary" onClick={() => onUse(t)}>
              Use this template
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
