import type { Metadata } from "next";
import { LessonView } from "@/components/views/LessonView";
import {
  buildLessonMetadata,
  buildLessonStaticParams,
  type LessonPageProps,
} from "@/lib/lesson-page";

export const dynamicParams = false;

export async function generateStaticParams() {
  return buildLessonStaticParams("no");
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  return buildLessonMetadata(params, "no");
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { section, lesson } = await params;
  return <LessonView section={section} lesson={lesson} locale="no" />;
}
