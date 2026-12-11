"use client";

import { useState } from "react";

type Layer = {
  n: number;
  en: string;
  ko: string;
  pdu: string;
  tint: string;
  ink: string;
  analogy: string;
  job: string;
  address: string;
  device: string;
  examples: string;
  exam: string;
};

const LAYERS: Layer[] = [
  {
    n: 7,
    en: "Application",
    ko: "응용",
    pdu: "Data",
    tint: "#f7c5d4",
    ink: "#6d2940",
    analogy: "편지와 선물. 사람이 전할 내용을 만든다.",
    job: "사용자와 맞닿은 서비스다. 애플리케이션이 네트워크에 일을 시킨다.",
    address: "응용마다 다르다. 포트 번호 자체는 여기가 아니라 4계층이다.",
    device: "호스트의 애플리케이션",
    examples: "HTTP, HTTPS, DNS, DHCP, FTP, SMTP, SSH, SNMP",
    exam: "DHCP는 IP를 나눠 주지만 계층은 응용이다. UDP 67번과 68번을 탄다.",
  },
  {
    n: 6,
    en: "Presentation",
    ko: "표현",
    pdu: "Data",
    tint: "#f8d0b0",
    ink: "#7a3d12",
    analogy: "포장과 번역. 형식을 맞추고, 누르고, 봉한다.",
    job: "데이터의 형식 변환, 압축, 암호화라는 역할로 설명한다.",
    address: "별도 주소 없음",
    device: "호스트의 표현 기능",
    examples: "JPEG, MPEG, ASCII처럼 형식의 예로 자주 나온다",
    exam: "시험의 정답은 형식·압축·암호화다. 오늘날 TLS가 코드상 어디에 있는지는 그 문장과 별개로 둔다.",
  },
  {
    n: 5,
    en: "Session",
    ko: "세션",
    pdu: "Data",
    tint: "#f8e7a2",
    ink: "#6a5310",
    analogy: "여보세요. 대화를 열고, 끊기지 않게 붙들고, 끝나면 닫는다.",
    job: "대화의 시작, 유지, 종료, 동기화를 맡는다고 설명한다.",
    address: "별도 주소 없음",
    device: "호스트",
    examples: "역할 중심으로 출제된다. 특정 포트보다 '세션 관리'라는 말이 힌트다.",
    exam: "TCP 3-way handshake는 세션 계층이 아니다. 그것은 4계층 TCP의 일이다.",
  },
  {
    n: 4,
    en: "Transport",
    ko: "전송",
    pdu: "Segment / Datagram",
    tint: "#b7ddb0",
    ink: "#1d5a32",
    analogy: "큰 짐을 호수표가 붙은 작은 상자로 자른다. 호수가 포트 번호다.",
    job: "세그먼트로 나누고, 포트로 응용을 고르고, TCP라면 신뢰와 흐름 제어를 더한다.",
    address: "포트 번호. 예: 80, 443",
    device: "호스트. 방화벽이 포트를 보기도 한다.",
    examples: "TCP, UDP",
    exam: "TCP의 PDU는 세그먼트, UDP의 PDU는 데이터그램. 보기에서 L4 PDU를 세그먼트로만 묻는 경우가 많다.",
  },
  {
    n: 3,
    en: "Network",
    ko: "네트워크",
    pdu: "Packet",
    tint: "#b7e2f4",
    ink: "#0f4c6e",
    analogy: "상자에 도로명 주소를 붙인다. 출발지와 목적지 IP다.",
    job: "서로 다른 네트워크 사이로 패킷의 길을 고른다.",
    address: "IP 주소. 그림의 예는 192.168.1.10에서 8.8.8.8로.",
    device: "라우터",
    examples: "IPv4, IPv6, ICMP",
    exam: "라우터는 이 계층의 주소를 본다. 브로드캐스트를 다른 네트워크로 넘기지 않는다.",
  },
  {
    n: 2,
    en: "Data Link",
    ko: "데이터 링크",
    pdu: "Frame",
    tint: "#d4c6f2",
    ink: "#3d2f78",
    analogy: "같은 동네 배달. MAC 꼬리표를 붙이고, 도착 점검표(FCS)를 넣는다.",
    job: "한 링크 안에서 프레임을 전달하고, 오류 검출용 FCS를 확인한다.",
    address: "MAC 주소. 그림의 예는 AA:BB:CC…",
    device: "스위치, 브리지, NIC",
    examples: "이더넷, Wi-Fi(802.11)",
    exam: "상위 LLC와 하위 MAC, 두 부계층으로도 나눈다. 스위치가 보는 것은 MAC이다.",
  },
  {
    n: 1,
    en: "Physical",
    ko: "물리",
    pdu: "Bits",
    tint: "#b7e6d4",
    ink: "#0f5a48",
    analogy: "전선 위의 0과 1. 전기, 빛, 전파로 바뀐다.",
    job: "비트를 신호로 실어 나른다. 케이블, 커넥터, 전압, 전파가 여기다.",
    address: "주소 없음",
    device: "케이블, 허브, 리피터, NIC의 물리 부분",
    examples: "구리 UTP, 광섬유, 무선",
    exam: "허브는 주소를 모르므로 여기 속한다. 신호를 모든 포트로 재생할 뿐이다.",
  },
];

const WRAPS = [
  { id: "data", label: "Data", hint: "편지", from: 7 },
  { id: "segment", label: "Segment", hint: "포트 80 / 443", from: 4 },
  { id: "packet", label: "Packet", hint: "IP", from: 3 },
  { id: "frame", label: "Frame", hint: "MAC + FCS", from: 2 },
  { id: "bits", label: "Bits", hint: "0과 1", from: 1 },
];

export function OsiPlate() {
  const [current, setCurrent] = useState(7);
  const layer = LAYERS.find((item) => item.n === current) ?? LAYERS[0];

  return (
    <div id="fig-osi" className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <ol className="space-y-2">
        {LAYERS.map((item) => {
          const active = item.n === current;
          return (
            <li key={item.n}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => setCurrent(item.n)}
                className="grid w-full grid-cols-[auto_1fr] items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-transform outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:grid-cols-[auto_7.5rem_1fr]"
                style={{
                  background: item.tint,
                  boxShadow: active ? "inset 0 0 0 2px #1d1a16" : undefined,
                }}
              >
                <span className="font-bold tabular-nums" style={{ color: item.ink }}>
                  L{item.n}
                </span>
                <span className="font-semibold" style={{ color: item.ink }}>
                  {item.ko}
                  <span className="mt-0.5 block text-xs font-medium opacity-80">
                    {item.en}
                  </span>
                </span>
                <span className="col-span-2 text-sm leading-5 text-foreground/80 sm:col-span-1">
                  {item.analogy}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="space-y-4">
        <div className="rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            L{layer.n} · PDU {layer.pdu}
          </p>
          <h3 className="mt-1 text-2xl font-bold">
            {layer.ko} 계층
          </h3>
          <dl className="mt-3 space-y-2 text-sm leading-6">
            <div>
              <dt className="font-semibold">하는 일</dt>
              <dd>{layer.job}</dd>
            </div>
            <div>
              <dt className="font-semibold">주소</dt>
              <dd>{layer.address}</dd>
            </div>
            <div>
              <dt className="font-semibold">장비</dt>
              <dd>{layer.device}</dd>
            </div>
            <div>
              <dt className="font-semibold">시험에서 보이는 이름</dt>
              <dd>{layer.examples}</dd>
            </div>
          </dl>
          <p className="mt-3 rounded-xl bg-amber-100/80 px-3 py-2 text-sm leading-6 text-amber-950">
            {layer.exam}
          </p>
        </div>
        <div className="rounded-2xl bg-[#f7f1e6] p-4">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">
            아래로 갈수록 포장이 하나 더 생긴다
          </p>
          <ol className="mt-3 space-y-2">
            {WRAPS.map((wrap) => {
              const on = layer.n <= wrap.from;
              return (
                <li
                  key={wrap.id}
                  className="rounded-xl px-3 py-2 text-sm"
                  style={{
                    background: on ? "#fffdf8" : "transparent",
                    outline: on ? "1px solid #e3d5c0" : "1px dashed #e3d5c0",
                    opacity: on ? 1 : 0.45,
                  }}
                >
                  <span className="font-semibold">{wrap.label}</span>
                  <span className="ml-2 text-muted-foreground">{wrap.hint}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
