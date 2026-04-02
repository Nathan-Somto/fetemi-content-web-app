import { useState } from "react";
import type { Session, Draft } from "../types";
import { useWebhook } from "../hooks/useWebhook";
import ReactMarkdown from "react-markdown";


interface DraftReviewViewProps {
  session: Session;
  onDraftSelected: (draft: Draft) => Promise<void>;
  onRegenerate: (drafts: Draft[]) => void;
}

export function DraftReviewView({ session, onDraftSelected, onRegenerate }: DraftReviewViewProps) {
  const [feedback, setFeedback] = useState("");
  const { post, loading } = useWebhook();
  const [expandedDrafts, setExpandedDrafts] = useState<string[]>([]);
  const [selectingId, setSelectingId] = useState<string | null>(null);

  const handleSelect = async (draft: Draft) => {
    setSelectingId(draft.id);
    await onDraftSelected(draft);
    setSelectingId(null);
  };

  const drafts = session.drafts || [];

  const handleRegenerate = async () => {
    const result = await post<{ drafts: Draft[], success?: boolean }>("/regenerate-article-drafts", {
      sessionId: session.sessionId,
      feedback
    }, "Regenerating drafts...");

    if (result && result.drafts) {
      onRegenerate(result.drafts);
      setFeedback("");
    }
  };

  const toggleExpand = (id: string) => {
    if (expandedDrafts.includes(id)) {
      setExpandedDrafts(expandedDrafts.filter(i => i !== id));
    } else {
      setExpandedDrafts([...expandedDrafts, id]);
    }
  };

  return (
    <div className="view-container max-760">
      <h1>Choose a draft</h1>
      <span className="helper-text">Read through each angle and select the one to move forward with.</span>

      {drafts.map((draft) => {
        const isExpanded = expandedDrafts.includes(draft.id);
        const isLong = draft.body.split("\n").length > 6 || draft.body.length > 300; // heuristic

        return (
          <div key={draft.id} className="card">
            <div className="badge mb-8">Draft {draft.id}</div>
            <div style={{ fontWeight: 500, fontSize: "15px" }}>
              <ReactMarkdown>{draft.title}</ReactMarkdown>
            </div>
            <div className={`draft-body ${!isExpanded ? "truncated" : ""}`}>
              <ReactMarkdown>{draft.body}</ReactMarkdown>
            </div>
            {isLong && (
              <button
                className="link-button mb-16"
                onClick={() => toggleExpand(draft.id)}
              >
                {isExpanded ? "Read less" : "Read more"}
              </button>
            )}
            <br />
            <button
              className="button-primary"
              onClick={() => handleSelect(draft)}
              disabled={selectingId !== null || loading}
            >
              {selectingId === draft.id ? "Selecting…" : "Select this draft"}
            </button>
          </div>
        );
      })}

      <div className="mt-16 card">
        <h2>Not happy with these?</h2>
        <label>Tell us what to change</label>
        <textarea
          rows={3}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />
        <button
          className="button-secondary mt-16"
          onClick={handleRegenerate}
          disabled={loading}
        >
          {loading ? "Regenerating…" : "Regenerate drafts"}
        </button>
      </div>
    </div>
  );
}
