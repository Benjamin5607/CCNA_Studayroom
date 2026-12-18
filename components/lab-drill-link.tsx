"use client";

import Link from "next/link";
import { useLocale } from "@/lib/locale";

export function LabDrillLink({ day }: { day?: number }) {
  const { locale } = useLocale();
  const copy =
    locale === "en"
      ? {
          title: "Hands-on Lab Simulator",
          body: "CLI practice (Tab, ?, modes, grading) lives in the Lab Simulator — separate from the worksheet.",
          cta: day ? `Open day ${day} labs` : "Open Lab Simulator",
        }
      : {
          title: "실습 시뮬레이터",
          body: "CLI 실습(Tab, ?, 모드 전환, 채점)은 학습지와 분리된 실습 시뮬레이터에서 한다.",
          cta: day ? `${day}일차 랩 열기` : "실습 열기",
        };
  const href = day ? `/lab/?day=${day}` : "/lab/";
  return (
    <div className="rounded-[28px] bg-paper p-4 ring-1 ring-foreground/10 sm:p-5">
      <p className="text-sm font-bold tracking-wide text-[#9a4e10]">{copy.title}</p>
      <p className="mt-2 text-sm leading-7 text-foreground/80">{copy.body}</p>
      <Link
        href={href}
        className="mt-3 inline-flex rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
      >
        {copy.cta}
      </Link>
    </div>
  );
}
