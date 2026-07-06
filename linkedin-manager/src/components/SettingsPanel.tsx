import { useRef } from "react";
import type { Post } from "../types";
import { exportPosts, importPosts } from "../storage";

interface SettingsPanelProps {
  posts: Post[];
  onImport: (posts: Post[]) => void;
  onClear: () => void;
}

export default function SettingsPanel({ posts, onImport, onClear }: SettingsPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imported = await importPosts(file);
      onImport(imported);
    } catch {
      window.alert("That file doesn't look like a valid export from this app.");
    } finally {
      e.target.value = "";
    }
  }

  return (
    <div className="card" style={{ maxWidth: 520 }}>
      <h3 style={{ marginTop: 0 }}>Your data</h3>
      <p className="app-tagline" style={{ marginBottom: 16 }}>
        Everything lives in this browser's local storage only — nothing is sent anywhere, and there's
        no LinkedIn login involved. Export a backup before clearing your browser data or switching
        devices.
      </p>
      <div className="settings-actions">
        <button className="btn" onClick={() => exportPosts(posts)}>
          Export backup (.json)
        </button>
        <button className="btn" onClick={() => fileInputRef.current?.click()}>
          Import backup
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
        <button
          className="btn btn-danger"
          onClick={() => {
            if (window.confirm("Delete all posts stored in this browser? This can't be undone.")) {
              onClear();
            }
          }}
        >
          Clear all data
        </button>
      </div>
    </div>
  );
}
