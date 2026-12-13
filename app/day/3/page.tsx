import type { Metadata } from "next";
import { ChapterDay3 } from "@/components/chapter-day3";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description:
    "IPv4, private and special addresses, subnetting, and interface IP commands. IPv4, 사설 주소, 서브네팅, 인터페이스 IP 명령.",
};

export default function Page() {
  return (
    <StudyApp day="day3">
      <ChapterDay3 />
    </StudyApp>
  );
}
