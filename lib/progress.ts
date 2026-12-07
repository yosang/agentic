"use client";

import { useCallback, useEffect, useState } from "react";
import { LEGACY_LESSON_MAP } from "@/lib/legacy-lessons";

const STORAGE_KEY = "agentic-course-read-v1";
const PROGRESS_EVENT = "agentic-progress-changed";

function readStoredIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(
        parsed
          .filter((v): v is string => typeof v === "string")
          .map((id) => LEGACY_LESSON_MAP[id] ?? id)
      )
    );
  } catch {
    return [];
  }
}

function writeStoredIds(ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(PROGRESS_EVENT));
}

export function useCourseProgress() {
  const [readIds, setReadIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const sync = () => {
      setReadIds(readStoredIds());
      setHydrated(true);
    };

    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isRead = useCallback((id: string) => readIds.includes(id), [readIds]);

  const toggleRead = useCallback((id: string) => {
    const current = readStoredIds();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    writeStoredIds(next);
  }, []);

  const markRead = useCallback((id: string) => {
    const current = readStoredIds();
    if (!current.includes(id)) {
      writeStoredIds([...current, id]);
    }
  }, []);

  const resetProgress = useCallback(() => {
    writeStoredIds([]);
  }, []);

  return {
    readIds,
    hydrated,
    isRead,
    toggleRead,
    markRead,
    resetProgress,
  };
}
