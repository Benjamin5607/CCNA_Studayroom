import type { Metadata } from "next";
import { LateChapter } from "@/components/late-chapter";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description: "SDN planes, northbound and southbound APIs, and fabric. SDN 평면, API 방향, fabric.",
};

export default function Page() {
  return (
    <StudyApp day="day17">
      <LateChapter day="day17" />
    </StudyApp>
  );
}
