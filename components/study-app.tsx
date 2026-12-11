"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Chapter } from "@/components/chapter";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  clearSeen,
  getSeen,
  getServerSeen,
  markSeen,
  subscribeProgress,
} from "@/lib/progress";

const SECTIONS = [
  { id: "open", label: "오늘의 지도" },
  { id: "bones", label: "네트워크의 뼈대" },
  { id: "devices", label: "장비 세 가지" },
  { id: "osi", label: "OSI 7계층" },
  { id: "tcpip", label: "TCP/IP와 포장" },
  { id: "address", label: "주소의 첫걸음" },
  { id: "quiz", label: "1일차 퀴즈" },
];

export function StudyApp() {
  const seen = useSyncExternalStore(subscribeProgress, getSeen, getServerSeen);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            markSeen(entry.target.id);
          }
        }
      },
      { threshold: 0.28 },
    );
    for (const section of SECTIONS) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  const progress = Math.round((seen.length / SECTIONS.length) * 100);

  return (
    <div className="min-h-screen">
      <a
        href="#open"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-paper focus:px-3 focus:py-2"
      >
        본문으로
      </a>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-5 sm:px-6 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:px-8 lg:py-8">
        <aside className="hidden lg:block">
          <div className="sticky top-6 space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#9a4e10]">CCNA 200-301</p>
              <p className="text-lg font-bold">1일차 교재</p>
            </div>
            <Progress value={progress} aria-label="읽은 절">
              <span className="text-xs text-muted-foreground">{seen.length} / {SECTIONS.length} 절</span>
            </Progress>
            <nav aria-label="교재 목차" className="flex flex-col gap-1">
              {SECTIONS.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm hover:bg-paper"
                >
                  <span
                    className={`grid size-5 place-items-center rounded-full text-[11px] font-bold ${
                      seen.includes(section.id)
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {index + 1}
                  </span>
                  {section.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>
        <main className="min-w-0">
          <div className="sticky top-0 z-20 -mx-4 mb-5 border-b border-border/80 bg-desk/95 px-4 py-3 backdrop-blur lg:hidden">
            <div className="mb-2 flex items-center justify-between text-sm">
              <p className="font-bold">1일차</p>
              <p className="text-muted-foreground">{seen.length} / {SECTIONS.length}</p>
            </div>
            <nav aria-label="교재 목차" className="flex gap-2 overflow-x-auto pb-1">
              {SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${
                    seen.includes(section.id) ? "bg-primary text-primary-foreground" : "bg-paper"
                  }`}
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </div>
          <Chapter />
          <div className="mt-10 flex justify-end">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                clearSeen();
              }}
            >
              읽은 표시 지우기
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}
