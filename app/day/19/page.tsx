import type { Metadata } from "next";
import { LateChapter } from "@/components/late-chapter";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description: "Virtualization, cloud, AI, and troubleshooting. 가상화, 클라우드, AI, 장애 해결.",
};

export default function Page() {
  return (
    <StudyApp day="day19">
      <LateChapter day="day19" />
    </StudyApp>
  );
}
