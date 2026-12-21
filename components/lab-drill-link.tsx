"use client";

import Link from "next/link";
import { dayToExamLabId, examLabById } from "@/lib/data/examLabs";
import { useLocale } from "@/lib/locale";

export function LabDrillLink({ day, labId: labIdProp }: { day?: number; labId?: string }) {
  const { locale } = useLocale();
  const labId = labIdProp ?? (day ? dayToExamLabId[day] : undefined);
  const lab = labId ? examLabById(labId) : undefined;
  const pattern = lab?.pattern || lab?.title;
  const href = labId ? `/lab/?pattern=${encodeURIComponent(labId)}` : "/lab/";
  const copy =
    locale === "en"
      ? {
          title: "CCNA Exam Lab Bank",
          body: pattern
            ? `Open Guided (follow commands) or Exam (8‑min timer) for “${pattern}”. Switch patterns anytime in the lab dropdown.`
            : "Practice the 10 CCNA exam patterns with Guided walkthroughs or Exam mode.",
          cta: pattern ? `Drill: ${pattern}` : "Open Exam Lab Bank",
        }
      : {
          title: "CCNA 기출 랩 뱅크",
          body: pattern
            ? `「${pattern}」를 따라하기(Guided) 또는 실전(Exam·8분)으로 직접 타건하세요. 랩 화면에서 다른 기출 유형도 고를 수 있습니다.`
            : "기출 유형 10종을 따라하기·실전 모드로 직접 연습합니다.",
          cta: pattern ? `기출 연습: ${pattern}` : "기출 랩 뱅크 열기",
        };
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
