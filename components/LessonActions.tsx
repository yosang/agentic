"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { LessonSummary } from "@/lib/course";
import { useCourseProgress } from "@/lib/progress";

interface LessonActionsProps {
  lessonId: string;
  prev: LessonSummary | null;
  next: LessonSummary | null;
}

export function LessonActions({ lessonId, prev, next }: LessonActionsProps) {
  const { hydrated, isRead, toggleRead, markRead } = useCourseProgress();
  const done = hydrated && isRead(lessonId);

  return (
    <footer className="lesson-footer">
      <button
        type="button"
        className={`read-toggle ${done ? "done" : ""}`}
        onClick={() => toggleRead(lessonId)}
        aria-pressed={done}
      >
        <Check size={16} strokeWidth={2.2} />
        <span>{done ? "Lest" : "Merk som lest"}</span>
      </button>

      <div className="pager">
        {prev ? (
          <Link href={`/lessons/${prev.sectionSlug}/${prev.lessonSlug}`} className="pager-link">
            <span className="pager-label">
              <ArrowLeft size={13} />
              Forrige
            </span>
            <span className="pager-title">{prev.title}</span>
          </Link>
        ) : (
          <div className="pager-spacer" />
        )}

        {next ? (
          <Link
            href={`/lessons/${next.sectionSlug}/${next.lessonSlug}`}
            className="pager-link next"
            onClick={() => markRead(lessonId)}
          >
            <span className="pager-label">
              Neste
              <ArrowRight size={13} />
            </span>
            <span className="pager-title">{next.title}</span>
          </Link>
        ) : null}
      </div>
    </footer>
  );
}
