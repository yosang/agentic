"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getLocaleFromPathname, localizeHref } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dict";

export default function NotFound() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const dict = getDictionary(locale);

  return (
    <article className="reading-stage">
      <header className="lesson-header">
        <div className="lesson-meta">
          <span>404</span>
        </div>
        <h1 className="lesson-title">{dict.lesson.notFoundTitle}</h1>
      </header>

      <footer className="lesson-footer">
        <div className="pager">
          <Link href={localizeHref("/", locale)} className="pager-link">
            <span className="pager-label">
              <ArrowLeft size={13} />
              {dict.pager.back}
            </span>
            <span className="pager-title">{dict.pager.courseOverview}</span>
          </Link>
        </div>
      </footer>
    </article>
  );
}
