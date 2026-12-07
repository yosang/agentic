import type { Metadata } from "next";
import { LessonView } from "@/components/views/LessonView";
import {
  buildLessonMetadata,
  buildLessonStaticParams,
  type LessonPageProps,
} from "@/lib/lesson-page";

export const dynamicParams = false;

export async function generateStaticParams() {
  return buildLessonStaticParams("en");
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  return buildLessonMetadata(params, "en");
}

export default async function EnglishLessonPage({ params }: LessonPageProps) {
  const { section, lesson } = await params;
  return <LessonView section={section} lesson={lesson} locale="en" />;
}
