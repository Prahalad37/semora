import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const NoticeContext = createContext(null);

const STORAGE_KEY = 'semora_notices';

function loadNotices() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveNotices(notices) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notices));
}

export function NoticeProvider({ children }) {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    setNotices(loadNotices());
  }, []);

  const addNotice = useCallback((text) => {
    const notice = {
      id: crypto.randomUUID(),
      text: text.trim(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const next = [...notices, notice];
    setNotices(next);
    saveNotices(next);
    return notice;
  }, [notices]);

  const updateNotice = useCallback((id, text) => {
    const next = notices.map((n) =>
      n.id === id ? { ...n, text: text.trim(), updatedAt: Date.now() } : n
    );
    setNotices(next);
    saveNotices(next);
  }, [notices]);

  const deleteNotice = useCallback((id) => {
    const next = notices.filter((n) => n.id !== id);
    setNotices(next);
    saveNotices(next);
  }, [notices]);

  const value = { notices, addNotice, updateNotice, deleteNotice };

  return (
    <NoticeContext.Provider value={value}>{children}</NoticeContext.Provider>
  );
}

export function useNotices() {
  const ctx = useContext(NoticeContext);
  if (!ctx) throw new Error('useNotices must be used within NoticeProvider');
  return ctx;
}
