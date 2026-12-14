import type { Metadata } from "next";
import { ChapterDay4 } from "@/components/chapter-day4";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description:
    "IPv6 shortening, address types, EUI-64, SLAAC, and the IPv6 interface commands. IPv6 축약, 주소 종류, EUI-64, SLAAC, 인터페이스 명령.",
};

export default function Page() {
  return (
    <StudyApp day="day4">
      <ChapterDay4 />
    </StudyApp>
  );
}
