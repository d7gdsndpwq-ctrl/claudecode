import type { Post, PostStatus } from "../types";
import { STATUS_LABELS, STATUS_ORDER } from "../types";
import PostCard from "./PostCard";

const COLUMN_COLOR: Record<PostStatus, string> = {
  idea: "var(--idea)",
  draft: "var(--draft)",
  ready: "var(--ready)",
  posted: "var(--posted)",
};

interface BoardProps {
  posts: Post[];
  onEdit: (post: Post) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, status: PostStatus) => void;
  onCopy: (post: Post) => void;
  onNew: () => void;
}

export default function Board({ posts, onEdit, onDelete, onMove, onCopy, onNew }: BoardProps) {
  return (
    <div>
      <div className="toolbar">
        <p className="app-tagline">
          Drag ideas through the pipeline yourself — nothing here posts to LinkedIn automatically.
        </p>
        <button className="btn btn-primary" onClick={onNew}>
          + New post
        </button>
      </div>
      <div className="board">
        {STATUS_ORDER.map((status) => {
          const columnPosts = posts.filter((p) => p.status === status);
          return (
            <div className="board-column" key={status}>
              <div className="column-header">
                <span>
                  <span className="dot" style={{ background: COLUMN_COLOR[status] }} />
                  {STATUS_LABELS[status]}
                </span>
                <span className="column-count">{columnPosts.length}</span>
              </div>
              {columnPosts.length === 0 && <div className="empty-state">Nothing here yet</div>}
              {columnPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onEdit={() => onEdit(post)}
                  onDelete={() => onDelete(post.id)}
                  onMove={(s) => onMove(post.id, s)}
                  onCopy={() => onCopy(post)}
                />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
