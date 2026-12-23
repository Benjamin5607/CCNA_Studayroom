import type { Metadata } from "next";
import { LateChapter } from "@/components/late-chapter";
import { StudyApp } from "@/components/study-app";

export const metadata: Metadata = {
  title: "CCNA 200-301",
  description: "REST, JSON, Ansible, and Terraform. REST, JSON, Ansible, Terraform.",
};

export default function Page() {
  return (
    <StudyApp day="day18">
      <LateChapter day="day18" />
    </StudyApp>
  );
}
