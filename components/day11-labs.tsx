"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale";

const FHRPS = ["hsrp", "vrrp", "glbp"] as const;

export function FhrpBench() {
  const { locale } = useLocale();
  const [pick, setPick] = useState<(typeof FHRPS)[number]>("hsrp");
  const copy =
    locale === "en"
      ? {
          hint: "Press an FHRP",
          labels: { hsrp: "HSRP", vrrp: "VRRP", glbp: "GLBP" },
          lines: {
            hsrp: "Cisco only. Active/Standby. Default priority 100, higher wins. Preempt off. Hello 3s / Hold 10s. v1 MAC 0000.0c07.acXX.",
            vrrp: "Open standard. Master/Backup. Preempt on by default. Multicast 224.0.0.18. Virtual MAC 0000.5e00.01XX.",
            glbp: "Cisco only. AVG elects AVFs. The only FHRP here that load-balances the gateway, up to 4 AVFs.",
          },
        }
      : {
          hint: "FHRP를 누른다",
          labels: { hsrp: "HSRP", vrrp: "VRRP", glbp: "GLBP" },
          lines: {
            hsrp: "시스코 전용. Active/Standby. Priority 기본 100, 큰 숫자가 이김. 선점 꺼짐. Hello 3초 / Hold 10초. v1 MAC 0000.0c07.acXX.",
            vrrp: "국제 표준. Master/Backup. 선점 기본 켜짐. 멀티캐스트 224.0.0.18. 가상 MAC 0000.5e00.01XX.",
            glbp: "시스코 전용. AVG가 AVF를 뽑는다. 여기서 유일하게 게이트웨이 부하 분산. AVF 최대 4대.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {FHRPS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === pick}
            onClick={() => setPick(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === pick ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[pick]}
      </p>
    </div>
  );
}

const DORA = ["d", "o", "r", "a"] as const;

export function DoraBench() {
  const { locale } = useLocale();
  const [step, setStep] = useState<(typeof DORA)[number]>("d");
  const copy =
    locale === "en"
      ? {
          hint: "Press a DORA step",
          labels: { d: "D Discover", o: "O Offer", r: "R Request", a: "A Ack" },
          lines: {
            d: "PC shouts on broadcast 255.255.255.255. Source IP is 0.0.0.0. Server port UDP 67, client UDP 68.",
            o: "A DHCP server offers an address. This is not the lease yet.",
            r: "The PC broadcasts the request so other servers hear that the offer was taken.",
            a: "The server acknowledges and the lease starts, for example 24 hours.",
          },
        }
      : {
          hint: "DORA 단계를 누른다",
          labels: { d: "D Discover", o: "O Offer", r: "R Request", a: "A Ack" },
          lines: {
            d: "PC가 255.255.255.255로 외친다. 출발지 IP는 0.0.0.0. 서버 UDP 67, 클라이언트 UDP 68.",
            o: "DHCP 서버가 주소를 제안한다. 아직 임대 확정이 아니다.",
            r: "PC가 브로드캐스트로 요청해, 다른 서버도 제안이 채택됐음을 듣게 한다.",
            a: "서버가 승인하고 임대가 시작된다. 예: 24시간.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {DORA.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === step}
            onClick={() => setStep(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === step ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.labels[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.lines[step]}
      </p>
    </div>
  );
}

const NATS = ["static", "dynamic", "pat"] as const;
const ADDRS = ["il", "ig", "ol", "og"] as const;

export function NatBench() {
  const { locale } = useLocale();
  const [kind, setKind] = useState<(typeof NATS)[number]>("pat");
  const [addr, setAddr] = useState<(typeof ADDRS)[number]>("il");
  const copy =
    locale === "en"
      ? {
          hint: "Press a NAT type, then a NAT address name",
          kinds: { static: "Static", dynamic: "Dynamic", pat: "PAT" },
          kindLines: {
            static: "One private IP locked to one public IP. Used when outsiders must reach an inside server.",
            dynamic: "Many private hosts borrow from a public pool, first come first served. An empty pool makes the next host wait.",
            pat: "Many private hosts share one public IP. Ports such as :10001 and :10002 tell the flows apart. Keyword: overload.",
          },
          addrs: { il: "Inside Local", ig: "Inside Global", ol: "Outside Local", og: "Outside Global" },
          addrLines: {
            il: "Inside Local: the LAN PC's real private IP, 192.168.1.10.",
            ig: "Inside Global: that PC's public IP on the internet, 203.0.113.1.",
            ol: "Outside Local: the remote server as seen from inside. Usually 8.8.8.8, same as Outside Global.",
            og: "Outside Global: the remote server's real public IP, 8.8.8.8.",
          },
        }
      : {
          hint: "NAT 방식을 누르고, 주소 이름을 누른다",
          kinds: { static: "Static", dynamic: "Dynamic", pat: "PAT" },
          kindLines: {
            static: "사설 1개를 공인 1개에 고정. 밖에서 들어와야 하는 사내 서버에 쓴다.",
            dynamic: "사설 여러 대가 공인 풀에서 선착순으로 빌린다. 풀이 비면 다음 사람은 대기.",
            pat: "사설 여러 대가 공인 1개를 나눠 쓴다. :10001, :10002 같은 포트로 구분. 키워드는 overload.",
          },
          addrs: { il: "Inside Local", ig: "Inside Global", ol: "Outside Local", og: "Outside Global" },
          addrLines: {
            il: "Inside Local: LAN PC의 진짜 사설 IP, 192.168.1.10.",
            ig: "Inside Global: 그 PC가 인터넷에서 쓰는 공인 IP, 203.0.113.1.",
            ol: "Outside Local: 안에서 본 외부 서버. 보통 Outside Global과 같은 8.8.8.8.",
            og: "Outside Global: 외부 서버의 진짜 공인 IP, 8.8.8.8.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {NATS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === kind}
            onClick={() => setKind(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === kind ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.kinds[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.kindLines[kind]}
      </p>
      <div className="flex flex-wrap gap-2">
        {ADDRS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === addr}
            onClick={() => setAddr(item)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item === addr ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}
          >
            {copy.addrs[item]}
          </button>
        ))}
      </div>
      <p className="rounded-xl bg-secondary px-3 py-2 text-sm leading-7" aria-live="polite">
        {copy.addrLines[addr]}
      </p>
    </div>
  );
}
