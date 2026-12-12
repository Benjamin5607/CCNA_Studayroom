import type { Metadata } from "next";
import { ChapterDay2 } from "@/components/chapter-day2";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301 2일차",
  description:
    "이더넷 프레임, MAC, ARP, 스위치의 다섯 동작, UTP·광케이블·PoE, 인터페이스 점검 명령을 익히는 CCNA 2일차 교재.",
};

const SECTIONS = [
  { id: "open", label: "오늘의 지도" },
  { id: "frame", label: "이더넷 프레임" },
  { id: "arp", label: "ARP" },
  { id: "switch", label: "스위치 다섯 동작" },
  { id: "media", label: "케이블과 PoE" },
  { id: "cli", label: "CLI와 오류" },
  { id: "quiz", label: "2일차 퀴즈" },
];

export default function Page() {
  return (
    <StudyApp day="day2" kicker="2일차 교재" shortTitle="2일차" sections={SECTIONS}>
      <ChapterDay2 />
    </StudyApp>
  );
}
