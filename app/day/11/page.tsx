import type { Metadata } from "next";
import { ChapterDay11 } from "@/components/chapter-day11";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description:
    "FHRP HSRP, DHCP DORA and relay, NAT and PAT. FHRP·HSRP, DHCP DORA와 Relay, NAT·PAT.",
};

export default function Page() {
  return (
    <StudyApp day="day11">
      <ChapterDay11 />
    </StudyApp>
  );
}
