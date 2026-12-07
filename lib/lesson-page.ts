import type { Metadata } from "next";
import { getAllLessons, getLessonBySlug } from "@/lib/course";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dict";

export interface LessonPageProps {
  params: Promise<{
    section: string;
    lesson: string;
  }>;
}

export function buildLessonStaticParams(locale: Locale) {
  return getAllLessons(locale).map((lesson) => ({
    section: lesson.sectionSlug,
    lesson: lesson.lessonSlug,
  }));
}

export async function buildLessonMetadata(
  params: LessonPageProps["params"],
  locale: Locale
): Promise<Metadata> {
  const { section, lesson } = await params;
  const detail = getLessonBySlug(section, lesson, locale);
  const dict = getDictionary(locale);
  if (!detail) {
    return { title: dict.lesson.notFoundTitle };
  }
  return {
    title: `${detail.title} | ${dict.site.title}`,
    description: detail.description,
  };
}
