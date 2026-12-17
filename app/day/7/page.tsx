import type { Metadata } from "next";
import { ChapterDay7 } from "@/components/chapter-day7";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description:
    "EtherChannel LACP and PAgP, CDP and LLDP neighbor discovery. EtherChannel, LACP·PAgP, CDP·LLDP 이웃 탐색.",
};

export default function Page() {
  return (
    <StudyApp day="day7">
      <ChapterDay7 />
    </StudyApp>
  );
}
