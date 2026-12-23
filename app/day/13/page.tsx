import type { Metadata } from "next";
import { LateChapter } from "@/components/late-chapter";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description: "CIA, attacks, Telnet versus SSH, and AAA. CIA, 공격, Telnet과 SSH, AAA.",
};

export default function Page() {
  return (
    <StudyApp day="day13">
      <LateChapter day="day13" />
    </StudyApp>
  );
}
