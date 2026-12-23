import type { ReactNode } from "react";
import Image from "next/image";

// Unoptimized next/image leaves a string src as written. On GitHub Pages the
// site lives under /CCNA_Studayroom, so public files need that prefix or the
// browser requests them from the domain root and gets a 404.
export function figureSrc(src: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!base || !src.startsWith("/") || src.startsWith("//") || src.startsWith(`${base}/`)) {
    return src;
  }
  return `${base}${src}`;
}

const FIGURE_SIZE: Record<string, [number, number]> = {
  "/figures/cover-network.jpg": [1280, 720],
  "/figures/lan-wan.jpg": [1280, 720],
  "/figures/topologies.jpg": [1280, 720],
  "/figures/device-metaphors.jpg": [1280, 720],
  "/figures/shout-and-delivery.jpg": [1280, 720],
  "/figures/osi-trays.jpg": [864, 1152],
  "/figures/packing-layers.jpg": [864, 1152],
  "/figures/ethernet-arp.jpg": [1024, 576],
  "/figures/cables-poe.jpg": [1024, 576],
  "/figures/ipv4-apartment.jpg": [1024, 576],
  "/figures/pizza-subnet.jpg": [1024, 576],
  "/figures/ipv6-addresses.jpg": [1024, 576],
  "/figures/ipv6-eui64.jpg": [1024, 576],
  "/figures/vlan-trunk.jpg": [1024, 576],
  "/figures/inter-vlan.jpg": [1024, 576],
  "/figures/stp-loop.jpg": [1024, 576],
  "/figures/stp-rstp.jpg": [1024, 576],
  "/figures/etherchannel.jpg": [1024, 576],
  "/figures/cdp-lldp.jpg": [1024, 576],
  "/figures/wlan-rf-security.jpg": [1024, 576],
  "/figures/wlan-capwap.jpg": [1024, 576],
  "/figures/routing-table-rules.jpg": [1024, 576],
  "/figures/static-floating.jpg": [1024, 576],
  "/figures/ospf-basics.jpg": [1024, 576],
  "/figures/ospf-neighbors.jpg": [1024, 576],
  "/figures/hsrp-dhcp.jpg": [1024, 576],
  "/figures/nat-pat.jpg": [1024, 576],
  "/figures/ip-services.jpg": [1024, 576],
  "/figures/security-cia.jpg": [1024, 576],
  "/figures/acl-guard.jpg": [1280, 720],
  "/figures/l2-security.jpg": [1280, 720],
  "/figures/vpn-firewall.jpg": [1280, 720],
  "/figures/sdn-planes.jpg": [1280, 720],
  "/figures/rest-json.jpg": [1280, 720],
  "/figures/cloud-ai.jpg": [1280, 720],
  "/figures/cli-lab-patterns.jpg": [1280, 720],
  "/figures/exam-cheatsheet.jpg": [1280, 720],
};

export function Figure({
  id,
  src,
  alt,
  caption,
  className = "",
}: {
  id: string;
  src: string;
  alt: string;
  caption: string;
  className?: string;
}) {
  const [width, height] = FIGURE_SIZE[src] ?? [1280, 720];
  return (
    <figure id={id} className={`my-6 ${className}`}>
      <Image
        src={figureSrc(src)}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-full rounded-2xl bg-paper"
        sizes="(min-width: 1024px) 760px, 100vw"
        loading="eager"
      />
      <figcaption className="mt-2 text-sm leading-6 text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

export function Note({
  tone,
  title,
  children,
}: {
  tone: "exam" | "trap" | "keep";
  title: string;
  children: ReactNode;
}) {
  const toneClass =
    tone === "exam"
      ? "border-amber-700/50 bg-amber-100/80"
      : tone === "trap"
        ? "border-red-800/40 bg-red-100/70"
        : "border-teal-800/40 bg-teal-100/70";
  return (
    <aside className={`my-4 rounded-2xl border-l-4 px-4 py-3 ${toneClass}`}>
      <p className="text-xs font-bold tracking-wide">{title}</p>
      <div className="mt-1 text-sm leading-7">{children}</div>
    </aside>
  );
}
