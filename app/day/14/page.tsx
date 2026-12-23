import type { Metadata } from "next";
import { LateChapter } from "@/components/late-chapter";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description: "ACL first match, wildcards, and placement. ACL 첫 일치, 와일드카드, 배치.",
};

export default function Page() {
  return (
    <StudyApp day="day14">
      <LateChapter day="day14" />
    </StudyApp>
  );
}
