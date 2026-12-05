import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type LessonKind = "fagstoff" | "lab" | "oversikt";

export interface LessonSummary {
  id: string;
  sectionSlug: string;
  lessonSlug: string;
  title: string;
  description: string;
  order: number;
  duration: string;
  kind: LessonKind;
}

export interface CourseSection {
  slug: string;
  title: string;
  summary: string;
  order: number;
  lessons: LessonSummary[];
}

export interface LessonDetail extends LessonSummary {
  sectionTitle: string;
  html: string;
  prev: LessonSummary | null;
  next: LessonSummary | null;
}

const LESSONS_ROOT = path.join(process.cwd(), "lessons");

marked.setOptions({
  gfm: true,
  breaks: false,
});

function readSectionMeta(sectionDir: string, folderName: string) {
  const metaPath = path.join(sectionDir, "meta.json");
  if (!fs.existsSync(metaPath)) {
    return {
      title: folderName,
      summary: "",
      order: 99,
    };
  }
  const raw = JSON.parse(fs.readFileSync(metaPath, "utf8")) as {
    title?: string;
    summary?: string;
    order?: number;
  };
  return {
    title: raw.title ?? folderName,
    summary: raw.summary ?? "",
    order: raw.order ?? 99,
  };
}

export function getCourseTree(): CourseSection[] {
  if (!fs.existsSync(LESSONS_ROOT)) {
    return [];
  }

  const dirs = fs
    .readdirSync(LESSONS_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  const sections: CourseSection[] = dirs.map((folderName) => {
    const sectionDir = path.join(LESSONS_ROOT, folderName);
    const meta = readSectionMeta(sectionDir, folderName);

    const files = fs
      .readdirSync(sectionDir)
      .filter((file) => file.endsWith(".md"))
      .sort();

    const lessons: LessonSummary[] = files
      .map((file, index) => {
        const lessonSlug = file.replace(/\.md$/, "");
        const fullPath = path.join(sectionDir, file);
        const { data } = matter(fs.readFileSync(fullPath, "utf8"));

        return {
          id: `${folderName}/${lessonSlug}`,
          sectionSlug: folderName,
          lessonSlug,
          title: typeof data.title === "string" ? data.title : lessonSlug,
          description: typeof data.description === "string" ? data.description : "",
          order: typeof data.order === "number" ? data.order : index + 1,
          duration: typeof data.duration === "string" ? data.duration : "10 min",
          kind: (data.kind as LessonKind) || "fagstoff",
        };
      })
      .sort((a, b) => a.order - b.order);

    return {
      slug: folderName,
      title: meta.title,
      summary: meta.summary,
      order: meta.order,
      lessons,
    };
  });

  return sections.sort((a, b) => a.order - b.order);
}

export function getAllLessons(): LessonSummary[] {
  return getCourseTree().flatMap((section) => section.lessons);
}

export function getLessonBySlug(sectionSlug: string, lessonSlug: string): LessonDetail | null {
  const sections = getCourseTree();
  const section = sections.find((item) => item.slug === sectionSlug);
  if (!section) return null;

  const allLessons = sections.flatMap((item) => item.lessons);
  const currentIndex = allLessons.findIndex(
    (item) => item.sectionSlug === sectionSlug && item.lessonSlug === lessonSlug
  );
  if (currentIndex === -1) return null;

  const summary = allLessons[currentIndex];
  const filePath = path.join(LESSONS_ROOT, sectionSlug, `${lessonSlug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const { content } = matter(fs.readFileSync(filePath, "utf8"));
  const rawHtml = marked.parse(content, { async: false });
  const html = rawHtml
    .replace(/<img (?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async" ')
    .replace(/<table(\s[^>]*)?>/g, '<div class="table-wrap"><table$1>')
    .replace(/<\/table>/g, "</table></div>");

  return {
    ...summary,
    sectionTitle: section.title,
    html,
    prev: currentIndex > 0 ? allLessons[currentIndex - 1] : null,
    next: currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null,
  };
}
