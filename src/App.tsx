import { useState } from "react";
import { SubmitView } from "./views/SubmitView";
import { DraftReviewView } from "./views/DraftReviewView";
import { OutputsView } from "./views/OutputsView";
import { HistoryView } from "./views/HistoryView";
import { useSession } from "./hooks/useSession";
import { type Session, type Draft } from "./types";
import { useWebhook } from "./hooks/useWebhook";

type ViewState = "submit" | "drafts" | "outputs" | "history";

function App() {
  const [activeView, setActiveView] = useState<ViewState>("submit");
  const {
    sessions,
    activeSessionId,
    activeSession,
    saveSession,
    updateActiveSession,
    setActiveSessionId
  } = useSession();
  const { post } = useWebhook();

  const handleNavHistory = () => {
    setActiveView("history");
  };

  const navigateToSubmit = () => {
    setActiveSessionId(null);
    setActiveView("submit");
  };

  const handleDraftsGenerated = (session: Session) => {
    saveSession(session);
    setActiveView("drafts");
  };

  const handleRegenerate = (drafts: Draft[]) => {
    updateActiveSession({ drafts, selectedDraft: undefined, status: "drafts_ready" });
  };

  const handleDraftSelected = async (draft: Draft) => {
    const result = await post<{ success: boolean; message?: string; sessionId: string; outputs: any }>('/select-article-draft', {
      sessionId: activeSessionId,
      draftId: draft.id,
    }, "Selecting draft...");

    if (result && result.success === false) {
      return;
    }

    if (result && result.outputs) {
      let parsedEmail = result.outputs.email;
      if (typeof parsedEmail === 'string') {
        try {
          // Sometimes it is stringified JSON, sometimes it is plain JSON, sometimes heavily escaped
          // Let's replace any extraneous escaped quotes if present and parse
          const cleansed = parsedEmail.replace(/\\"/g, '"');
          parsedEmail = JSON.parse(cleansed);
          if (typeof parsedEmail === 'string') {
            parsedEmail = JSON.parse(parsedEmail); // Double parse in case it was double stringified
          }
        } catch (e) {
          console.error("Failed to parse email JSON string:", e);
        }
      }

      const sessionOutputs = {
        ...result.outputs,
        email: parsedEmail
      };

      updateActiveSession({
        selectedDraft: draft,
        status: "selected",
        outputs: sessionOutputs
      });
      setActiveView("outputs");
    }
  };

  const handleSessionUpdated = (session: Session) => {
    updateActiveSession(session);
  };

  const handleViewOutputsFromHistory = (session: Session) => {
    setActiveSessionId(session.sessionId);
    // Determine the view state based on the selected session status
    if (session.status === "drafts_ready") {
      setActiveView("drafts");
    } else if (session.status === "selected" || session.status === "published" || session.status === "scheduled") {
      setActiveView("outputs");
    } else {
      setActiveView("submit");
    }
  };

  return (
    <>
      <nav className="top-nav">
        <div style={{ flex: 1 }}>
          <button className="link-button" onClick={navigateToSubmit} style={{ fontWeight: 500 }}>
            Fetemi Content
          </button>
        </div>
        <button className="link-button" onClick={handleNavHistory}>
          Previous generations
        </button>
      </nav>

      <main>
        {activeView === "submit" && (
          <SubmitView onSuccess={handleDraftsGenerated} />
        )}

        {activeView === "drafts" && activeSession && (
          <DraftReviewView
            session={activeSession}
            onDraftSelected={handleDraftSelected}
            onRegenerate={handleRegenerate}
          />
        )}

        {activeView === "outputs" && activeSession && (
          <OutputsView
            session={activeSession}
            onSessionUpdated={handleSessionUpdated}
          />
        )}

        {activeView === "history" && (
          <HistoryView
            sessions={sessions}
            onViewOutputs={handleViewOutputsFromHistory}
          />
        )}
      </main>
    </>
  );
}

export default App;
