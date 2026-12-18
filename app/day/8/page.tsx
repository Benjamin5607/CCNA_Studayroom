import type { Metadata } from "next";
import { ChapterDay8 } from "@/components/chapter-day8";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description:
    "WLAN RF bands, Lightweight AP and WLC CAPWAP, FlexConnect, WPA3. 무선 주파수, LAP·WLC·CAPWAP, FlexConnect, WPA3.",
};

export default function Page() {
  return (
    <StudyApp day="day8">
      <ChapterDay8 />
    </StudyApp>
  );
}
