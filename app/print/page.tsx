import type { Metadata } from "next";
import { PrintPicker } from "@/components/print-picker";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description: "Print selected CCNA study days together.",
};

export default function Page() {
  return <PrintPicker />;
}
