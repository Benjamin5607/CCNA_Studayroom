import type { Metadata } from "next";
import { ChapterDay5 } from "@/components/chapter-day5";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description:
    "VLANs, access and 802.1Q trunks, Native VLAN, DTP, Router-on-a-Stick, and SVI. VLAN, Access·트렁크·Native, DTP, RoAS, SVI.",
};

export default function Page() {
  return (
    <StudyApp day="day5">
      <ChapterDay5 />
    </StudyApp>
  );
}
