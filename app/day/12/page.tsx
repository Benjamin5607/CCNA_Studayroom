import type { Metadata } from "next";
import { ChapterDay12 } from "@/components/chapter-day12";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description:
    "NTP, DNS, SNMP, Syslog, and QoS basics. NTP, DNS, SNMP, Syslog, QoS 기초.",
};

export default function Page() {
  return (
    <StudyApp day="day12">
      <ChapterDay12 />
    </StudyApp>
  );
}
