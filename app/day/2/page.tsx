import type { Metadata } from "next";
import { ChapterDay2 } from "@/components/chapter-day2";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description:
    "Ethernet frames, MAC, ARP, switch actions, cables, and PoE. 이더넷 프레임, ARP, 케이블과 PoE.",
};

export default function Page() {
  return (
    <StudyApp day="day2">
      <ChapterDay2 />
    </StudyApp>
  );
}
