export type PostStatus = "idea" | "draft" | "ready" | "posted";

export type PostType = "original" | "repost";

export interface Post {
  id: string;
  type: PostType;
  title: string;
  body: string;
  sourceUrl?: string;
  tags: string[];
  status: PostStatus;
  scheduledFor?: string;
  postedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  body: string;
}

export const STATUS_ORDER: PostStatus[] = ["idea", "draft", "ready", "posted"];

export const STATUS_LABELS: Record<PostStatus, string> = {
  idea: "Idea",
  draft: "Draft",
  ready: "Ready to post",
  posted: "Posted",
};
