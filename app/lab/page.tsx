import { Suspense } from "react";
import { LabWorkspace } from "@/components/lab/LabWorkspace";

export default function LabPage() {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center text-sm">Loading lab…</div>}>
      <LabWorkspace />
    </Suspense>
  );
}
