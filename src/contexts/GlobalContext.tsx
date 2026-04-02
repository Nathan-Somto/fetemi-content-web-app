import { createContext, useContext, useState, type ReactNode } from 'react';

type GlobalContextType = {
  loading: boolean;
  setLoading: (loading: boolean) => void;
  loadingMessage: string;
  setLoadingMessage: (message: string) => void;
  error: string | null;
  setError: (error: string | null) => void;
};

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export function GlobalProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("Loading...");
  const [error, setError] = useState<string | null>(null);

  return (
    <GlobalContext.Provider value={{ loading, setLoading, loadingMessage, setLoadingMessage, error, setError }}>
      {/* Global Error Banner */}
      {error && (
        <div style={{ position: 'sticky', top: 0, zIndex: 1000, backgroundColor: '#DC2626', color: 'white', padding: '12px 24px', textAlign: 'center', fontWeight: 500, display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
          <span>{error}</span>
          <button onClick={() => setError(null)} style={{ background: 'transparent', border: 'none', color: 'white', marginLeft: 'auto', padding: '4px 8px', cursor: 'pointer', fontSize: '20px', lineHeight: '1', fontWeight: 'bold' }}>&times;</button>
        </div>
      )}

      {children}

      {/* Global Loader Modal */}
      {loading && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999, backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(2px)' }}>
          <div style={{ backgroundColor: 'var(--c-bg, #ffffff)', padding: '32px 48px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
            <div style={{ border: '4px solid #f3f3f3', borderTop: '4px solid var(--c-primary, #3498db)', borderRadius: '50%', width: '48px', height: '48px', animation: 'spin 1s linear infinite', margin: '0 auto 16px auto' }} />
            <h3 style={{ margin: 0, color: 'var(--c-text, #333)', fontWeight: 600 }}>{loadingMessage}</h3>
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          </div>
        </div>
      )}
    </GlobalContext.Provider>
  );
}

export function useGlobal() {
  const context = useContext(GlobalContext);
  if (!context) throw new Error("useGlobal must be used within a GlobalProvider");
  return context;
}
