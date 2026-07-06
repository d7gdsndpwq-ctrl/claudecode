import type { Post } from "../types";
import { daysBetween, formatShortDate, todayISO } from "../dateUtils";

interface DashboardProps {
  posts: Post[];
}

export default function Dashboard({ posts }: DashboardProps) {
  const today = todayISO();
  const posted = posts.filter((p) => p.status === "posted" && p.postedAt);

  const postedThisWeek = posted.filter((p) => daysBetween(p.postedAt!, today) <= 7).length;
  const postedThisMonth = posted.filter((p) => daysBetween(p.postedAt!, today) <= 30).length;

  const readyCount = posts.filter((p) => p.status === "ready").length;
  const inProgressCount = posts.filter((p) => p.status === "idea" || p.status === "draft").length;

  const lastPosted = posted
    .slice()
    .sort((a, b) => (a.postedAt! < b.postedAt! ? 1 : -1))[0];
  const daysSinceLastPost = lastPosted ? daysBetween(lastPosted.postedAt!, today) : null;

  const upcoming = posts
    .filter((p) => p.status !== "posted" && p.scheduledFor && p.scheduledFor >= today)
    .sort((a, b) => (a.scheduledFor! < b.scheduledFor! ? -1 : 1))
    .slice(0, 6);

  let nudge: { tone: "warn" | "good"; text: string };
  if (daysSinceLastPost === null) {
    nudge = {
      tone: "warn",
      text: "You haven't logged a post yet. Pull something from the Board into \"Ready to post\", publish it on LinkedIn, then mark it posted here.",
    };
  } else if (daysSinceLastPost >= 7) {
    nudge = {
      tone: "warn",
      text: `It's been ${daysSinceLastPost} days since your last post. Consistency matters more than any single post — consider moving something from Ready into your feed today.`,
    };
  } else {
    nudge = {
      tone: "good",
      text: `You posted ${daysSinceLastPost === 0 ? "today" : `${daysSinceLastPost} day${daysSinceLastPost === 1 ? "" : "s"} ago`}. Keep the cadence going.`,
    };
  }

  return (
    <div>
      <div className={`nudge ${nudge.tone}`}>{nudge.text}</div>

      <div className="stat-grid">
        <div className="stat-card">
          <p className="stat-value">{postedThisWeek}</p>
          <p className="stat-label">Posted this week</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{postedThisMonth}</p>
          <p className="stat-label">Posted this month</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{readyCount}</p>
          <p className="stat-label">Ready to post</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{inProgressCount}</p>
          <p className="stat-label">Ideas & drafts</p>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Upcoming</h3>
        {upcoming.length === 0 ? (
          <div className="empty-state">Nothing scheduled. Add a date to a draft on the Board.</div>
        ) : (
          <ul className="upcoming-list">
            {upcoming.map((p) => (
              <li className="upcoming-item" key={p.id}>
                <span>{p.title}</span>
                <span className="upcoming-date">{formatShortDate(p.scheduledFor!)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
