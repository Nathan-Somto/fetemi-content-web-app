import { useState } from "react";
import type { Session } from "../types";
import { useWebhook } from "../hooks/useWebhook";


interface SubmitViewProps {
  onSuccess: (session: Session) => void;
}

export function SubmitView({ onSuccess }: SubmitViewProps) {
  const [type, setType] = useState<"idea" | "url">("idea");
  const [content, setContent] = useState("");
  const [keyword, setKeyword] = useState("");
  const [context, setContext] = useState("");

  const { post, loading } = useWebhook();

  const ideaWordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const isIdeaValid = ideaWordCount >= 10;
  
  let isUrlValid = false;
  if (type === "url") {
    try {
      if (content.trim()) {
        new URL(content.trim());
        isUrlValid = true;
      }
    } catch {
      isUrlValid = false;
    }
  }

  const isContentValid = type === "idea" ? isIdeaValid : isUrlValid;
  const isKeywordValid = keyword.trim().length > 0;
  const isContextValid = context.trim().length > 0;
  const canSubmit = isContentValid && isKeywordValid && isContextValid;

  const handleSubmit = async () => {
    if (!canSubmit) return;

    const sessionId = crypto.randomUUID();
    const payload = { sessionId, type, content: content.trim(), keyword: keyword.trim(), context: context.trim() };

    const result = await post<{ drafts: any[], sessionId: string, success?: boolean }>("/article-submit", payload, "Generating drafts...");

    if (result && result.drafts) {
      onSuccess({
        sessionId: result.sessionId,
        createdAt: new Date().toISOString(),
        type,
        content: content.trim(),
        keyword: keyword.trim(),
        context: context.trim(),
        drafts: result.drafts,
        status: "drafts_ready"
      });
    }
  };

  return (
    <div className="view-container max-560">
      <h1>New content</h1>

      <div className="toggle-group" style={{ display: "flex", cursor: "pointer" }}>
        <button
          className={`toggle-btn ${type === "idea" ? "active" : ""}`}
          onClick={() => { setType("idea"); setContent(""); }}
        >
          Write an idea
        </button>
        <button
          className={`toggle-btn ${type === "url" ? "active" : ""}`}
          onClick={() => { setType("url"); setContent(""); }}
        >
          Paste a URL
        </button>
      </div>

      {type === "idea" ? (
        <div style={{ marginBottom: "16px" }}>
          <label>Your content idea <span style={{color: '#DC2626'}}>*</span></label>
          <textarea
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{ borderColor: content.length > 0 && !isIdeaValid ? '#DC2626' : undefined, marginBottom: '4px' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
            {content.length > 0 && !isIdeaValid ? (
              <span style={{color: '#DC2626', fontWeight: 500}}>Must be at least 10 words.</span>
            ) : (
              <span></span>
            )}
            <span style={{ color: isIdeaValid ? '#059669' : '#6B7280' }}>
              {ideaWordCount} / 10+ words
            </span>
          </div>
        </div>
      ) : (
        <div style={{ marginBottom: "16px" }}>
          <label>URL <span style={{color: '#DC2626'}}>*</span></label>
          <span className="helper-text">We'll read and summarise this page as your starting point</span>
          <input
            type="url"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{ borderColor: content.length > 0 && !isUrlValid ? '#DC2626' : undefined, marginBottom: '4px' }}
          />
          {content.length > 0 && !isUrlValid && (
            <div style={{color: '#DC2626', fontSize: '12px', fontWeight: 500}}>Please enter a valid URL (e.g., https://example.com)</div>
          )}
        </div>
      )}

      <div style={{ marginBottom: "16px" }}>
        <label>Target keyword <span style={{color: '#DC2626'}}>*</span></label>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          required
        />
        {keyword.length > 0 && !isKeywordValid && (
          <div style={{color: '#DC2626', fontSize: '12px', fontWeight: 500}}>Target keyword is required.</div>
        )}
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label>Additional context <span style={{color: '#DC2626'}}>*</span></label>
        <textarea
          rows={2}
          placeholder="Tone, audience, any specific angles to cover or avoid"
          value={context}
          onChange={(e) => setContext(e.target.value)}
          required
        />
      </div>

      <button
        className="button-primary"
        style={{ width: "100%", marginTop: "16px" }}
        disabled={loading || !canSubmit}
        onClick={handleSubmit}
      >
        {loading ? "Generating drafts…" : "Generate drafts"}
      </button>

    </div>
  );
}
