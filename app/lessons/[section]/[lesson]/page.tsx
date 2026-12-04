import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonActions } from "@/components/LessonActions";
import { getAllLessons, getLessonBySlug } from "@/lib/course";

interface LessonPageProps {
  params: Promise<{
    section: string;
    lesson: string;
  }>;
}

export async function generateStaticParams() {
  return getAllLessons().map((lesson) => ({
    section: lesson.sectionSlug,
    lesson: lesson.lessonSlug,
  }));
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { section, lesson } = await params;
  const detail = getLessonBySlug(section, lesson);
  if (!detail) {
    return { title: "Ikke funnet" };
  }
  return {
    title: `${detail.title} | Agent Skills`,
    description: detail.description,
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { section, lesson } = await params;
  const detail = getLessonBySlug(section, lesson);

  if (!detail) {
    notFound();
  }

  return (
    <article className="reading-stage">
      <header className="lesson-header">
        <div className="lesson-meta">
          <span>{detail.sectionTitle}</span>
          <span>{detail.kind === "lab" ? "Praktisk øvelse" : "Fagstoff"}</span>
          <span>{detail.duration}</span>
        </div>
        <h1 className="lesson-title">{detail.title}</h1>
        {detail.description ? <p className="lesson-description">{detail.description}</p> : null}
      </header>

      <div className="prose" dangerouslySetInnerHTML={{ __html: detail.html }} />

      <LessonActions lessonId={detail.id} prev={detail.prev} next={detail.next} />
    </article>
  );
}
