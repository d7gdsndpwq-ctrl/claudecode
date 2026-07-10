import { useEffect, useState } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";
import Board from "./components/Board";
import Templates from "./components/Templates";
import SettingsPanel from "./components/SettingsPanel";
import PostEditor from "./components/PostEditor";
import { loadPosts, newId, savePosts } from "./storage";
import { todayISO } from "./dateUtils";
import type { Post, PostStatus, Template } from "./types";

type Tab = "dashboard" | "board" | "templates" | "settings";

const TABS: { id: Tab; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "board", label: "Board" },
  { id: "templates", label: "Templates" },
  { id: "settings", label: "Settings" },
];

export default function App() {
  const [posts, setPosts] = useState<Post[]>(() => loadPosts());
  const [tab, setTab] = useState<Tab>("dashboard");
  const [editorState, setEditorState] = useState<{ post: Post | null; initial: Partial<Post> } | null>(
    null,
  );

  useEffect(() => {
    savePosts(posts);
  }, [posts]);

  function openNew(initial: Partial<Post> = {}) {
    setEditorState({ post: null, initial });
  }

  function openEdit(post: Post) {
    setEditorState({ post, initial: post });
  }

  function closeEditor() {
    setEditorState(null);
  }

  function saveFromEditor(values: Omit<Post, "id" | "createdAt" | "updatedAt">) {
    const now = new Date().toISOString();
    if (editorState?.post) {
      setPosts((prev) =>
        prev.map((p) => (p.id === editorState.post!.id ? { ...p, ...values, updatedAt: now } : p)),
      );
    } else {
      setPosts((prev) => [...prev, { id: newId(), createdAt: now, updatedAt: now, ...values }]);
    }
    closeEditor();
  }

  function deletePost(id: string) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  function movePost(id: string, status: PostStatus) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              status,
              postedAt: status === "posted" ? p.postedAt ?? todayISO() : p.postedAt,
              updatedAt: new Date().toISOString(),
            }
          : p,
      ),
    );
  }

  async function copyPost(post: Post) {
    const text = post.sourceUrl ? `${post.body}\n\n${post.sourceUrl}` : post.body;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      window.alert("Couldn't copy automatically — select the text in the editor instead.");
    }
  }

  function useTemplate(template: Template) {
    openNew({ title: template.name, body: template.body, type: "original", status: "draft", tags: [] });
  }

  function handleImport(imported: Post[]) {
    setPosts(imported);
  }

  function handleClear() {
    setPosts([]);
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1 className="app-title">LinkedIn Content Planner</h1>
          <p className="app-tagline">
            Draft, schedule, and track your own posts and reshares in one board. You still click
            "post" on LinkedIn yourself.
          </p>
        </div>
        <div className="tos-note">
          <strong>Why no auto-posting?</strong> LinkedIn's terms prohibit automated posting and
          engagement. This tool keeps you in the loop for every publish and reshare.
        </div>
      </header>

      <nav className="tab-nav">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab-button ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main>
        {tab === "dashboard" && <Dashboard posts={posts} />}
        {tab === "board" && (
          <Board
            posts={posts}
            onEdit={openEdit}
            onDelete={deletePost}
            onMove={movePost}
            onCopy={copyPost}
            onNew={() => openNew()}
          />
        )}
        {tab === "templates" && <Templates onUse={useTemplate} />}
        {tab === "settings" && (
          <SettingsPanel posts={posts} onImport={handleImport} onClear={handleClear} />
        )}
      </main>

      {editorState && (
        <PostEditor initial={editorState.initial} onSave={saveFromEditor} onClose={closeEditor} />
      )}
    </div>
  );
}
