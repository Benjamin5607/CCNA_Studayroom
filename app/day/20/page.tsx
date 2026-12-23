import type { Metadata } from "next";
import { LateChapter } from "@/components/late-chapter";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description: "CLI lab patterns, TFTP, and FTP. CLI 랩 패턴, TFTP, FTP.",
};

export default function Page() {
  return (
    <StudyApp day="day20">
      <LateChapter day="day20" />
    </StudyApp>
  );
}
