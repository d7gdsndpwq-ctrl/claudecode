import type { Post, PostStatus } from "../types";
import { STATUS_ORDER } from "../types";
import { formatShortDate } from "../dateUtils";

interface PostCardProps {
  post: Post;
  onEdit: () => void;
  onDelete: () => void;
  onMove: (status: PostStatus) => void;
  onCopy: () => void;
}

export default function PostCard({ post, onEdit, onDelete, onMove, onCopy }: PostCardProps) {
  const idx = STATUS_ORDER.indexOf(post.status);
  const prev = idx > 0 ? STATUS_ORDER[idx - 1] : null;
  const next = idx < STATUS_ORDER.length - 1 ? STATUS_ORDER[idx + 1] : null;

  return (
    <div className="post-card">
      <div>
        <span className="type-badge">{post.type === "repost" ? "Reshare" : "Original"}</span>
        <div className="post-card-title">{post.title}</div>
      </div>
      <div className="post-card-body">{post.body}</div>
      {post.tags.length > 0 && (
        <div className="tag-row">
          {post.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
      )}
      {post.scheduledFor && post.status !== "posted" && (
        <div className="upcoming-date">Scheduled {formatShortDate(post.scheduledFor)}</div>
      )}
      {post.status === "posted" && post.postedAt && (
        <div className="upcoming-date">Posted {formatShortDate(post.postedAt)}</div>
      )}
      <div className="post-card-footer">
        <div className="post-card-actions">
          {prev && (
            <button className="icon-btn" onClick={() => onMove(prev)} title={`Move back to ${prev}`}>
              ←
            </button>
          )}
          {next && (
            <button className="icon-btn" onClick={() => onMove(next)} title={`Move to ${next}`}>
              {next === "posted" ? "Mark posted →" : "→"}
            </button>
          )}
        </div>
        <div className="post-card-actions">
          <button className="icon-btn" onClick={onCopy} title="Copy text for LinkedIn">
            Copy
          </button>
          <button className="icon-btn" onClick={onEdit} title="Edit">
            Edit
          </button>
          <button className="icon-btn" onClick={onDelete} title="Delete">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
