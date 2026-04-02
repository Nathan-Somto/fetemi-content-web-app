import { useState, useEffect } from "react";
import type { Session } from "../types";

export function useSession() {
  const [sessions, setSessions] = useState<Session[]>(() => {
    try {
      const stored = localStorage.getItem("fetemi_sessions");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  // Sync sessions to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("fetemi_sessions", JSON.stringify(sessions));
  }, [sessions]);

  const activeSession = sessions.find((s) => s.sessionId === activeSessionId) || null;

  const saveSession = (newSession: Session) => {
    setSessions((prev) => {
      const exists = prev.findIndex((s) => s.sessionId === newSession.sessionId);
      if (exists >= 0) {
        const next = [...prev];
        next[exists] = newSession;
        return next;
      }
      return [newSession, ...prev];
    });
    setActiveSessionId(newSession.sessionId);
  };

  const updateActiveSession = (update: Partial<Session>) => {
    if (!activeSessionId) return;
    setSessions((prev) =>
      prev.map((s) =>
        s.sessionId === activeSessionId ? { ...s, ...update } : s
      )
    );
  };

  const getSessions = () => sessions;

  return {
    sessions,
    activeSessionId,
    activeSession,
    setActiveSessionId,
    saveSession,
    updateActiveSession,
    getSessions,
  };
}
