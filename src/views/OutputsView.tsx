import { useState } from "react";
import type { Session, PlatformOutputs } from "../types";
import { useWebhook } from "../hooks/useWebhook";
import confetti from "canvas-confetti";

interface OutputsViewProps {
  session: Session;
  onSessionUpdated: (session: Session) => void;
}

export function OutputsView({ session, onSessionUpdated }: OutputsViewProps) {
  // Pre-fill fields or use defaults
  const [linkedin, setLinkedin] = useState(session.outputs?.linkedin || '');
  const [emailSubject, setEmailSubject] = useState(session.outputs?.email?.subject || '');
  const [emailPreviewText, setEmailPreviewText] = useState(session.outputs?.email?.previewText || '');
  const [emailBody, setEmailBody] = useState(session.outputs?.email?.body || '');
  const [emailCtaLabel, setEmailCtaLabel] = useState(session.outputs?.email?.ctaLabel || '');

  const [publishMode, setPublishMode] = useState<"now" | "later">("now");
  const [scheduledAt, setScheduledAt] = useState("");

  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [scheduleError, setScheduleError] = useState<string | null>(null);

  const { post, loading } = useWebhook();

  const handlePublish = async () => {
    setSuccessMessage(null);
    setScheduleError(null);

    if (publishMode === "later") {
      if (!scheduledAt) {
        setScheduleError("Please select a date and time to schedule.");
        return;
      }
      const scheduleTime = new Date(scheduledAt).getTime();
      const now = Date.now();

      if (scheduleTime <= now) {
        setScheduleError("You cannot schedule content in the past.");
        return;
      }

      // Check if at least 30 minutes in the future
      if (scheduleTime < now + 30 * 60 * 1000) {
        setScheduleError("Content must be scheduled at least 30 minutes in the future.");
        return;
      }
    }

    const payload = {
      sessionId: session.sessionId,
      linkedin,
      email: {
        subject: emailSubject,
        previewText: emailPreviewText,
        body: emailBody,
        ctaLabel: emailCtaLabel
      },
      ...(publishMode === "later" ? { scheduledAt } : {})
    };

    const endpoint = "/publish-article-draft";
    const loadingMessage = publishMode === "now" ? "Publishing content..." : "Scheduling content...";
    const result = await post<{ success: boolean }>(endpoint, payload, loadingMessage);

    if (result && result.success) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      const msg = publishMode === "now"
        ? "🎉 Congratulations! Your content has been successfully published."
        : `🎉 Congratulations! Your content has been successfully scheduled for ${scheduledAt}.`;
      setSuccessMessage(msg);

      const newOutputs: PlatformOutputs = {
        linkedin,
        email: {
          subject: emailSubject,
          previewText: emailPreviewText,
          body: emailBody,
          ctaLabel: emailCtaLabel
        }
      };
      onSessionUpdated({
        ...session,
        outputs: newOutputs,
        scheduledAt: publishMode === "later" ? scheduledAt : undefined,
        status: publishMode === "now" ? "published" : "scheduled"
      });
    }
  };

  return (
    <div className="view-container max-760">
      <h1>Your content is ready</h1>

      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: '16px' }}>
        <div style={{ backgroundColor: '#F9FAFB', padding: '12px 16px', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="#0A66C2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            LinkedIn post preview
          </label>
          <span className="char-count">{linkedin.length} chars</span>
        </div>
        <div style={{ padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 500, color: '#444444' }}>You</div>
            <div style={{ marginLeft: '12px' }}>
              <div style={{ fontWeight: 500, color: '#111111', fontSize: '15px' }}>Your Name</div>
              <div style={{ color: '#444444', fontSize: '13px' }}>Marketing Professional • just now</div>
            </div>
          </div>
          <textarea
            style={{ width: '100%', border: 'none', resize: 'vertical', padding: '0', fontSize: '13px', color: '#111111', minHeight: '120px', margin: 0 }}
            value={linkedin}
            onChange={(e) => setLinkedin(e.target.value)}
          />
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: '16px' }}>
        <div style={{ backgroundColor: '#F9FAFB', padding: '12px 16px', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center' }}>
          <label style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="#4B5563"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
            Email newsletter preview
          </label>
        </div>
        <div style={{ borderBottom: '1px solid #E5E7EB', padding: '12px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ width: '70px', color: '#444444', fontSize: '13px' }}>To:</span>
            <span style={{ color: '#111111', fontSize: '13px' }}>Your Subscribers</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ width: '70px', color: '#444444', fontSize: '13px' }}>Subject:</span>
            <input
              style={{ flex: 1, border: 'none', background: 'transparent', padding: '0', fontWeight: 500, fontSize: '15px', color: '#111111', margin: 0 }}
              value={emailSubject}
              onChange={(e) => setEmailSubject(e.target.value)}
              placeholder="Subject line"
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <span style={{ width: '70px', color: '#444444', fontSize: '13px', paddingTop: '2px' }}>Preview:</span>
            <textarea
              style={{ flex: 1, border: 'none', background: 'transparent', padding: '0', color: '#444444', fontSize: '13px', resize: 'none', margin: 0, minHeight: '20px' }}
              value={emailPreviewText}
              onChange={(e) => setEmailPreviewText(e.target.value)}
              placeholder="Preview text"
              rows={1}
            />
          </div>
        </div>
        <div style={{ padding: '24px 16px' }}>
          <textarea
            style={{ width: '100%', border: 'none', minHeight: '180px', padding: '0', fontSize: '13px', color: '#111111', resize: 'vertical', margin: 0 }}
            value={emailBody}
            onChange={(e) => setEmailBody(e.target.value)}
          />
          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <input
              style={{ display: 'inline-block', padding: '12px 24px', backgroundColor: '#2563EB', color: '#ffffff', borderRadius: '8px', border: 'none', fontWeight: 500, textAlign: 'center', width: 'auto', minWidth: '150px', cursor: 'pointer', margin: 0 }}
              value={emailCtaLabel}
              onChange={(e) => setEmailCtaLabel(e.target.value)}
              placeholder="CTA Label"
            />
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: '24px' }}>
        <div style={{ backgroundColor: '#F9FAFB', padding: '12px 16px', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center' }}>
          <label style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="#111111"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            X Preview
          </label>
        </div>
        <div style={{ padding: '24px 16px', textAlign: 'center', color: '#6B7280', fontSize: '15px' }}>
          <p>X is not available at this moment in time.</p>
        </div>
      </div>

      <div className="card">
        <div className="toggle-group" style={{ display: "flex", cursor: "pointer" }}>
          <button
            className={`toggle-btn ${publishMode === "now" ? "active" : ""}`}
            onClick={() => {
              setPublishMode("now");
              setScheduleError(null);
            }}
          >
            Publish now
          </button>
          <button
            className={`toggle-btn ${publishMode === "later" ? "active" : ""}`}
            onClick={() => setPublishMode("later")}
          >
            Schedule for later
          </button>
        </div>

        {publishMode === "later" && (
          <div className="mb-16">
            <input
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => {
                setScheduledAt(e.target.value);
                setScheduleError(null);
              }}
            />
            {scheduleError && <p className="message-error" style={{ color: '#DC2626', marginTop: '8px', fontWeight: 500 }}>{scheduleError}</p>}
          </div>
        )}

        <button
          className="button-primary"
          onClick={handlePublish}
          disabled={loading || (publishMode === "later" && !scheduledAt)}
        >
          {loading
            ? "Processing…"
            : publishMode === "now" ? "Publish to all platforms" : "Schedule"
          }
        </button>

        {successMessage && <div className="message-success" style={{ marginTop: '16px', color: '#059669', backgroundColor: '#D1FAE5', padding: '12px', borderRadius: '6px', fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>{successMessage}</div>}
      </div>
    </div>
  );
}
