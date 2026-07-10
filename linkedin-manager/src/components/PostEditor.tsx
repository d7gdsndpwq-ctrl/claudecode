import { useState, type FormEvent } from "react";
import type { Post, PostStatus, PostType } from "../types";
import { STATUS_LABELS, STATUS_ORDER } from "../types";

interface PostEditorProps {
  initial: Partial<Post>;
  onSave: (values: Omit<Post, "id" | "createdAt" | "updatedAt">) => void;
  onClose: () => void;
}

export default function PostEditor({ initial, onSave, onClose }: PostEditorProps) {
  const [type, setType] = useState<PostType>(initial.type ?? "original");
  const [title, setTitle] = useState(initial.title ?? "");
  const [body, setBody] = useState(initial.body ?? "");
  const [sourceUrl, setSourceUrl] = useState(initial.sourceUrl ?? "");
  const [tagsText, setTagsText] = useState((initial.tags ?? []).join(", "));
  const [status, setStatus] = useState<PostStatus>(initial.status ?? "idea");
  const [scheduledFor, setScheduledFor] = useState(initial.scheduledFor ?? "");
  const [postedAt, setPostedAt] = useState(initial.postedAt ?? "");

  const isEditing = Boolean(initial.id);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onSave({
      type,
      title: title.trim(),
      body,
      sourceUrl: type === "repost" ? sourceUrl.trim() : undefined,
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      status,
      scheduledFor: scheduledFor || undefined,
      postedAt: status === "posted" ? postedAt || undefined : undefined,
    });
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{isEditing ? "Edit post" : "New post"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="field-row">
            <div className="field">
              <label htmlFor="type">Type</label>
              <select id="type" value={type} onChange={(e) => setType(e.target.value as PostType)}>
                <option value="original">Original post</option>
                <option value="repost">Reshare / repost</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="status">Status</label>
              <select id="status" value={status} onChange={(e) => setStatus(e.target.value as PostStatus)}>
                {STATUS_ORDER.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABELS[s]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="title">Internal title</label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Short label, e.g. 'Q3 lessons post'"
              required
            />
          </div>

          {type === "repost" && (
            <div className="field">
              <label htmlFor="sourceUrl">Original post / article URL</label>
              <input
                id="sourceUrl"
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://www.linkedin.com/posts/..."
              />
            </div>
          )}

          <div className="field">
            <label htmlFor="body">
              {type === "repost" ? "Your commentary" : "Post content"}
            </label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write the text you'll paste into LinkedIn..."
              required
            />
          </div>

          <div className="field">
            <label htmlFor="tags">Tags (comma separated)</label>
            <input
              id="tags"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="leadership, product, hiring"
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="scheduledFor">Scheduled for</label>
              <input
                id="scheduledFor"
                type="date"
                value={scheduledFor}
                onChange={(e) => setScheduledFor(e.target.value)}
              />
            </div>
            {status === "posted" && (
              <div className="field">
                <label htmlFor="postedAt">Posted on</label>
                <input
                  id="postedAt"
                  type="date"
                  value={postedAt}
                  onChange={(e) => setPostedAt(e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="modal-actions">
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
