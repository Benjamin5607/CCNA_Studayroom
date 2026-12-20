import type { Metadata } from "next";
import { ChapterDay9 } from "@/components/chapter-day9";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description:
    "Routing table, LPM, AD, static and floating routes. 라우팅 테이블, LPM, AD, 정적·플로팅 라우트.",
};

export default function Page() {
  return (
    <StudyApp day="day9">
      <ChapterDay9 />
    </StudyApp>
  );
}
