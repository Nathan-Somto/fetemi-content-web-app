import type { Session } from "../types";

interface HistoryViewProps {
  sessions: Session[];
  onViewOutputs: (session: Session) => void;
}

export function HistoryView({ sessions, onViewOutputs }: HistoryViewProps) {
  // Sorting latest first
  const sorted = [...sessions].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="view-container max-760">
      <h1>Previous generations</h1>

      {sorted.length === 0 ? (
        <p>No previous generations yet.</p>
      ) : (
        sorted.map((session) => (
          <div key={session.sessionId} className="card">
            <div className="flex-between mb-8">
              <span className="char-count">
                {new Date(session.createdAt).toLocaleString()}
              </span>
              <span className="badge">
                {session.status === "pending" ? "In progress" :
                  session.status === "drafts_ready" ? "In progress" :
                    session.status === "selected" ? "Draft selected" :
                      session.status === "scheduled" ? "Scheduled" :
                        session.status === "published" ? "Published" : session.status}
              </span>
            </div>

            <h2 className="mb-16" style={{ fontWeight: 500, fontSize: "15px" }}>
              {session.type === "url" ? "URL" : "Idea"}
            </h2>
            <div className={`draft-body truncated mb-16`}>
              {session.content}
            </div>

            {session.status !== "pending" && (
              <button
                className="link-button"
                onClick={() => onViewOutputs(session)}
              >
                View outputs
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}
