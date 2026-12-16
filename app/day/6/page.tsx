import type { Metadata } from "next";
import { ChapterDay6 } from "@/components/chapter-day6";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description:
    "STP loops, Root Bridge election, RSTP, PortFast, and BPDU Guard. STP 루프, Root 선출, RSTP, PortFast, BPDU Guard.",
};

export default function Page() {
  return (
    <StudyApp day="day6">
      <ChapterDay6 />
    </StudyApp>
  );
}
