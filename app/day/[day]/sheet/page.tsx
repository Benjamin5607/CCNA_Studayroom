import type { Metadata } from "next";
import { Worksheet } from "@/components/worksheet";
import type { SheetDay } from "@/lib/worksheet/lesson";

export function generateStaticParams() {
  return [{ day: "1" }, { day: "2" }, { day: "3" }, { day: "4" }, { day: "5" }, { day: "6" }, { day: "7" }, { day: "8" }, { day: "9" }, { day: "10" }, { day: "11" }, { day: "12" }, { day: "13" }, { day: "14" }, { day: "15" }, { day: "16" }, { day: "17" }, { day: "18" }, { day: "19" }, { day: "20" }, { day: "21" }];
}

export const dynamicParams = false;

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description: "Printable daily CCNA worksheet with the day's notes, a summary, and 50 practice problems.",
};

export default async function Page(props: PageProps<"/day/[day]/sheet">) {
  const { day } = await props.params;
  const sheetDay: SheetDay =
    day === "2" || day === "3" || day === "4" || day === "5" || day === "6" || day === "7" || day === "8" || day === "9" || day === "10" || day === "11" || day === "12" || day === "13" || day === "14" || day === "15" || day === "16" || day === "17" || day === "18" || day === "19" || day === "20" || day === "21" ? day : "1";
  return <Worksheet day={sheetDay} />;
}
