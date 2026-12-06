"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Check, CircleHelp, Menu, X } from "lucide-react";
import { useState } from "react";
import type { CourseSection } from "@/lib/course";
import { useCourseProgress } from "@/lib/progress";

interface CourseShellProps {
  sections: CourseSection[];
  children: React.ReactNode;
}

export function CourseShell({ sections, children }: CourseShellProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { readIds, hydrated, isRead, resetProgress } = useCourseProgress();

  const totalLessons = sections.reduce((sum, section) => sum + section.lessons.length, 0);
  const completedCount = hydrated
    ? sections.reduce(
        (sum, section) =>
          sum + section.lessons.filter((lesson) => readIds.includes(lesson.id)).length,
        0
      )
    : 0;
  const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <>
      <header className="mobile-bar">
        <Link href="/" className="mobile-brand" onClick={() => setMenuOpen(false)}>
          Agent Skills
        </Link>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Åpne kursmeny"
        >
          {menuOpen ? <X size={16} /> : <Menu size={16} />}
          <span>Meny</span>
        </button>
      </header>

      <div
        className={`overlay ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <div className="shell">
        <aside className={`sidebar ${menuOpen ? "open" : ""}`} aria-label="Kursoversikt">
          <div className="sidebar-head">
            <Link href="/" className="brand-link" onClick={() => setMenuOpen(false)}>
              Agent Skills
            </Link>

            <div className="progress-block">
              <div className="progress-row">
                <span>
                  {completedCount} av {totalLessons} lest
                </span>
                <span>{percent}%</span>
              </div>
              <div className="progress-track" aria-hidden="true">
                <div className="progress-fill" style={{ width: `${percent}%` }} />
              </div>
            </div>
          </div>

          <nav className="sidebar-nav">
            {sections.map((section) => {
              const sectionDone = hydrated
                ? section.lessons.filter((lesson) => isRead(lesson.id)).length
                : 0;

              return (
                <div key={section.slug} className="nav-section">
                  <div className="nav-section-head">
                    <span>{section.title}</span>
                    <span>
                      {sectionDone}/{section.lessons.length}
                    </span>
                  </div>
                  <ul className="nav-list">
                    {section.lessons.map((lesson) => {
                      const href = `/lessons/${lesson.sectionSlug}/${lesson.lessonSlug}`;
                      const active = pathname === href;
                      const done = hydrated && isRead(lesson.id);

                      return (
                        <li key={lesson.id}>
                          <Link
                            href={href}
                            className={`nav-item ${active ? "active" : ""}`}
                            onClick={() => setMenuOpen(false)}
                          >
                            <span className={`nav-status ${done ? "done" : ""}`} aria-hidden="true">
                              <Check size={11} strokeWidth={2.5} />
                            </span>
                            <span>{lesson.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </nav>

          <div className="sidebar-extra">
            <Link
              href="/begreper"
              className={`nav-item nav-item-aux ${pathname === "/begreper" ? "active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-icon" aria-hidden="true">
                <BookOpen size={15} strokeWidth={1.9} />
              </span>
              <span>Begreper</span>
            </Link>
            <Link
              href="/faq"
              className={`nav-item nav-item-aux ${pathname === "/faq" ? "active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-icon" aria-hidden="true">
                <CircleHelp size={15} strokeWidth={1.9} />
              </span>
              <span>Ofte stilte spørsmål</span>
            </Link>
          </div>

          <div className="sidebar-foot">
            <span>Progresjon lagres lokalt</span>
            {completedCount > 0 ? (
              <button
                type="button"
                className="reset-btn"
                onClick={() => {
                  if (window.confirm("Nullstille alle avkryssede leksjoner?")) {
                    resetProgress();
                  }
                }}
              >
                Nullstill
              </button>
            ) : null}
          </div>
        </aside>

        <main className="main">{children}</main>
      </div>
    </>
  );
}
