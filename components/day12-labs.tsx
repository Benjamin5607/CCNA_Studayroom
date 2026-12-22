"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale";

const STRATA = ["0", "1", "2", "16"] as const;

export function StratumBench() {
  const { locale } = useLocale();
  const [pick, setPick] = useState<(typeof STRATA)[number]>("1");
  const copy =
    locale === "en"
      ? {
          hint: "Press a stratum",
          labels: { "0": "Stratum 0", "1": "Stratum 1", "2": "Stratum 2", "16": "Stratum 16" },
          lines: {
            "0": "Atomic clock or GPS. Most accurate. A router is not wired straight to stratum 0.",
            "1": "The NTP server that takes time directly from stratum 0. This is the top server a network uses.",
            "2": "A router or switch that learned time from a stratum 1 server. ntp server points here or higher.",
            "16": "Unsynchronized. The clock is not valid. show ntp status will not say synchronized.",
          },
        }
      : {
          hint: "Stratum을 누른다",
          labels: { "0": "Stratum 0", "1": "Stratum 1", "2": "Stratum 2", "16": "Stratum 16" },
          lines: {
            "0": "원자시계 또는 GPS. 가장 정확하다. 라우터에 선을 직접 꽂지 않는다.",
            "1": "Stratum 0에서 시간을 직접 받은 NTP 서버. 네트워크가 쓰는 최상위 서버다.",
            "2": "Stratum 1에서 시간을 받은 라우터·스위치. ntp server는 이 서버나 더 위를 가리킨다.",
            "16": "동기화 실패, Unsynchronized. 시계가 유효하지 않다. show ntp status가 synchronized가 아니다.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {STRATA.map((item) => (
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

const RECORDS = ["a", "aaaa", "cname", "mx"] as const;

export function DnsBench() {
  const { locale } = useLocale();
  const [pick, setPick] = useState<(typeof RECORDS)[number]>("a");
  const copy =
    locale === "en"
      ? {
          hint: "Press a DNS record",
          labels: { a: "A", aaaa: "AAAA", cname: "CNAME", mx: "MX" },
          lines: {
            a: "Name to IPv4. cisco.com → 198.51.100.45. Lookup is usually UDP 53.",
            aaaa: "Name to IPv6. cisco.com → 2001:db8::1. Four A's, not one.",
            cname: "Alias to the real name. www.cisco.com → cisco.com. Then an A or AAAA finishes the lookup.",
            mx: "Mail exchanger. The server that accepts mail for the domain.",
          },
        }
      : {
          hint: "DNS 레코드를 누른다",
          labels: { a: "A", aaaa: "AAAA", cname: "CNAME", mx: "MX" },
          lines: {
            a: "이름 → IPv4. cisco.com → 198.51.100.45. 조회는 주로 UDP 53.",
            aaaa: "이름 → IPv6. cisco.com → 2001:db8::1. A가 네 개다.",
            cname: "별명 → 진짜 이름. www.cisco.com → cisco.com. 그다음 A나 AAAA가 주소를 끝낸다.",
            mx: "메일 교환기. 그 도메인의 메일을 받는 서버.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {RECORDS.map((item) => (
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

const SNMP = ["get", "set", "trap", "inform"] as const;

export function SnmpBench() {
  const { locale } = useLocale();
  const [pick, setPick] = useState<(typeof SNMP)[number]>("get");
  const copy =
    locale === "en"
      ? {
          hint: "Press an SNMP operation",
          labels: { get: "GET", set: "SET", trap: "TRAP", inform: "INFORM" },
          lines: {
            get: "The manager asks the agent for a value. UDP 161. The answer comes back to the manager.",
            set: "The manager changes a setting on the agent. Also UDP 161. Needs a read-write community or v3 write access.",
            trap: "The agent tells the manager by itself, for example an interface down. UDP 162. No acknowledgment.",
            inform: "The agent notifies, and the manager acknowledges. More reliable than a trap.",
          },
        }
      : {
          hint: "SNMP 동작을 누른다",
          labels: { get: "GET", set: "SET", trap: "TRAP", inform: "INFORM" },
          lines: {
            get: "매니저가 에이전트에게 값을 묻는다. UDP 161. 답이 매니저에게 돌아온다.",
            set: "매니저가 에이전트 설정을 바꾼다. 역시 UDP 161. RW 커뮤니티나 v3 쓰기 권한이 필요하다.",
            trap: "에이전트가 스스로 알린다. 예: 인터페이스 다운. UDP 162. 확인 응답이 없다.",
            inform: "에이전트가 알린 뒤 매니저가 받았다고 답한다. TRAP보다 믿을 수 있다.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {SNMP.map((item) => (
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

const SEV = ["0", "4", "5", "7"] as const;

export function SeverityBench() {
  const { locale } = useLocale();
  const [pick, setPick] = useState<(typeof SEV)[number]>("4");
  const copy =
    locale === "en"
      ? {
          hint: "Press a syslog severity",
          labels: { "0": "0 Emergency", "4": "4 Warning", "5": "5 Notification", "7": "7 Debugging" },
          lines: {
            "0": "System unusable. Smallest number, most severe. logging trap 4 still sends this.",
            "4": "Warning. logging trap 4 sends 0 through 4 and stops before Notification.",
            "5": "Notification. A normal change such as interface up/down. logging trap 4 does not send it.",
            "7": "Debugging. The most detailed and the least severe. Not sent by logging trap 4.",
          },
        }
      : {
          hint: "Syslog 등급을 누른다",
          labels: { "0": "0 Emergency", "4": "4 Warning", "5": "5 Notification", "7": "7 Debugging" },
          lines: {
            "0": "장비를 쓸 수 없음. 번호가 작을수록 심각하다. logging trap 4도 이 등급은 보낸다.",
            "4": "Warning. logging trap 4는 0~4를 보내고 Notification 앞에서 멈춘다.",
            "5": "Notification. 인터페이스 up/down 같은 정상 변화. logging trap 4는 보내지 않는다.",
            "7": "Debugging. 가장 상세하고 가장 덜 심각하다. logging trap 4는 보내지 않는다.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {SEV.map((item) => (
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

const QOS = ["mark", "llq", "police", "shape"] as const;

export function QosBench() {
  const { locale } = useLocale();
  const [pick, setPick] = useState<(typeof QOS)[number]>("mark");
  const copy =
    locale === "en"
      ? {
          hint: "Press a QoS tool",
          labels: { mark: "Marking", llq: "LLQ", police: "Policing", shape: "Shaping" },
          lines: {
            mark: "Classification decides the traffic. Marking writes the label. Layer 2 is CoS, Layer 3 is DSCP. Voice is EF, DSCP 46.",
            llq: "The low-latency queue sends voice first. Video such as AF41 is prioritized next. Bulk data waits as best effort.",
            police: "Traffic over the rate is dropped. Policing does not keep a buffer for the excess.",
            shape: "Traffic over the rate waits in a buffer and leaves smoothly. Shaping delays instead of dropping.",
          },
        }
      : {
          hint: "QoS 도구를 누른다",
          labels: { mark: "마킹", llq: "LLQ", police: "Policing", shape: "Shaping" },
          lines: {
            mark: "분류가 트래픽을 가리고, 마킹이 꼬리표를 적는다. L2는 CoS, L3는 DSCP. 음성은 EF, DSCP 46.",
            llq: "저지연 대기열이 음성을 가장 먼저 보낸다. 영상 AF41은 그다음, 대량 데이터는 Best Effort로 기다린다.",
            police: "속도 한계를 넘으면 초과분을 버린다. Policing은 초과분을 버퍼에 담지 않는다.",
            shape: "속도 한계를 넘으면 버퍼에 담았다가 부드럽게 내보낸다. 버리지 않고 늦춘다.",
          },
        };
  return (
    <div className="space-y-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
      <p className="text-sm font-semibold">{copy.hint}</p>
      <div className="flex flex-wrap gap-2">
        {QOS.map((item) => (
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
