import type { Metadata } from "next";
import { ChapterDay10 } from "@/components/chapter-day10";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description:
    "Single-area OSPFv2, router ID, cost, neighbors, and DR/BDR. Single-Area OSPF, Router ID, Cost, 이웃, DR/BDR.",
};

export default function Page() {
  return (
    <StudyApp day="day10">
      <ChapterDay10 />
    </StudyApp>
  );
}
