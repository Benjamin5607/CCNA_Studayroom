import type { Metadata } from "next";
import { LateChapter } from "@/components/late-chapter";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description: "Final ports, AD, timers, and subnet hosts. 최종 포트, AD, 타이머, 서브넷.",
};

export default function Page() {
  return (
    <StudyApp day="day21">
      <LateChapter day="day21" />
    </StudyApp>
  );
}
