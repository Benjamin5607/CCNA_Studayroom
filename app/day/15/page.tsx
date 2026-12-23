import type { Metadata } from "next";
import { LateChapter } from "@/components/late-chapter";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description: "Port security, DHCP snooping, DAI, and 802.1X. 포트 보안, DHCP snooping, DAI, 802.1X.",
};

export default function Page() {
  return (
    <StudyApp day="day15">
      <LateChapter day="day15" />
    </StudyApp>
  );
}
