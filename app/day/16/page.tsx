import type { Metadata } from "next";
import { LateChapter } from "@/components/late-chapter";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description: "VPN, firewalls, IDS and IPS, WPA2 and WPA3. VPN, 방화벽, IDS와 IPS, WPA2와 WPA3.",
};

export default function Page() {
  return (
    <StudyApp day="day16">
      <LateChapter day="day16" />
    </StudyApp>
  );
}
