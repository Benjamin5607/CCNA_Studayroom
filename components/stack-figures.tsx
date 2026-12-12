"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocale, type Locale } from "@/lib/locale";

function packCopy(locale: Locale) {
  const ko = {
    inside: "보내는 PC 안에서의 포장",
    border: "경계를 지날 때",
    pdu: "지금 PDU",
    prev: "이전",
    next: "다음 포장",
    fcsReplace: "새 프레임의 FCS를 다시 계산한다",
    ethReplace: "이더넷 헤더를 벗기고, 다음 링크의 MAC으로 다시 붙인다",
    steps: [
      {
        title: "편지가 생긴다",
        body: "응용 계층의 데이터다. 5계층과 6계층의 형식·대화도 이 데이터에 포함된다고 보면 된다. 아직 주소 헤더는 없다.",
        pdu: "Data",
      },
      {
        title: "호수를 붙인다",
        body: "전송 계층이 TCP 헤더를 붙인다. 목적지 포트 443, 출발지 포트는 호스트가 고른 임시 포트다. 큰 데이터라면 여기서 여러 세그먼트로 잘린다.",
        pdu: "Segment",
      },
      {
        title: "도로명을 붙인다",
        body: "네트워크 계층이 IP 헤더를 붙인다. 출발지 192.168.1.10, 목적지 8.8.8.8. 이 IP 쌍은 목적지에 도착할 때까지 유지된다. NAT가 없다면.",
        pdu: "Packet",
      },
      {
        title: "동네 주소와 점검표를 붙인다",
        body: "데이터 링크 계층이 이더넷 헤더와 FCS를 붙인다. 목적지 MAC은 8.8.8.8의 MAC이 아니다. 같은 LAN에서 다음으로 받을 장치, 기본 게이트웨이의 MAC이다.",
        pdu: "Frame",
      },
      {
        title: "비트로 흘린다",
        body: "물리 계층이 프레임을 전기 신호, 빛, 전파로 바꾼다. 케이블이나 공기를 지난 비트는 다음 장치의 1계층이 다시 받는다.",
        pdu: "Bits",
      },
      {
        title: "라우터에서 포장을 갈아 끼운다",
        body: "라우터는 FCS를 확인하고 이더넷 헤더를 벗긴 뒤 IP를 본다. 어느 인터페이스로 나갈지 정하고, 그 링크의 다음 홉 MAC으로 새 프레임을 만든다. IP 헤더의 목적지는 그대로 8.8.8.8이다.",
        pdu: "새 Frame",
      },
    ],
    bands: [
      { id: "eth", label: "이더넷 헤더 · 다음 홉 MAC", show: 3, tint: "#d4c6f2", link: true },
      { id: "ip", label: "IP 헤더 · 192.168.1.10 → 8.8.8.8", show: 2, tint: "#b7e2f4", link: false },
      { id: "tcp", label: "TCP 헤더 · 포트 443", show: 1, tint: "#b7ddb0", link: false },
      { id: "data", label: "Data · 전할 내용", show: 0, tint: "#f7c5d4", link: false },
      { id: "fcs", label: "FCS · 손상 검사", show: 3, tint: "#d4c6f2", link: true },
    ],
  };
  const en = {
    inside: "Packing inside the sending PC",
    border: "Crossing a border",
    pdu: "PDU now",
    prev: "Back",
    next: "Next wrapper",
    fcsReplace: "The new frame's FCS is calculated again",
    ethReplace: "The Ethernet header comes off and a new one is built with the next link's MAC",
    steps: [
      {
        title: "The letter appears",
        body: "This is application data. Treat the format and the dialog of Layers 5 and 6 as included in this data. There is no address header yet.",
        pdu: "Data",
      },
      {
        title: "A room number is added",
        body: "The transport layer adds a TCP header. Destination port 443, and a temporary source port the host chose. A large payload is cut into several segments here.",
        pdu: "Segment",
      },
      {
        title: "A street address is added",
        body: "The network layer adds an IP header. Source 192.168.1.10, destination 8.8.8.8. That IP pair stays until the packet arrives, unless NAT rewrites it.",
        pdu: "Packet",
      },
      {
        title: "A neighborhood address and a checklist",
        body: "The data-link layer adds an Ethernet header and an FCS. The destination MAC is not 8.8.8.8's MAC. It is the next device on this LAN, the default gateway's MAC.",
        pdu: "Frame",
      },
      {
        title: "It flows as bits",
        body: "The physical layer turns the frame into electrical signals, light, or radio. The next device's Layer 1 receives those bits after the cable or the air.",
        pdu: "Bits",
      },
      {
        title: "The router changes the wrapping",
        body: "The router checks the FCS, strips the Ethernet header, and reads the IP. It picks the exit interface and builds a new frame for that link's next-hop MAC. The IP header's destination is still 8.8.8.8.",
        pdu: "New frame",
      },
    ],
    bands: [
      { id: "eth", label: "Ethernet header · next-hop MAC", show: 3, tint: "#d4c6f2", link: true },
      { id: "ip", label: "IP header · 192.168.1.10 → 8.8.8.8", show: 2, tint: "#b7e2f4", link: false },
      { id: "tcp", label: "TCP header · port 443", show: 1, tint: "#b7ddb0", link: false },
      { id: "data", label: "Data · what you are sending", show: 0, tint: "#f7c5d4", link: false },
      { id: "fcs", label: "FCS · damage check", show: 3, tint: "#d4c6f2", link: true },
    ],
  };
  return locale === "en" ? en : ko;
}

function protocolCopy(locale: Locale) {
  const notes = {
    ko: [
      "웹 페이지를 주고받는 응용. TCP 80번이 기본이다.",
      "이름을 IP로 바꾼다. 주로 UDP 53, 응답이 크면 TCP 53도 쓴다.",
      "IP 설정을 빌려 준다. 계층은 응용이고, 전송은 UDP 67/68이다.",
      "연결, 순서, 재전송, 흐름 제어. PDU 이름은 세그먼트.",
      "포트는 쓰지만 연결과 재전송은 없다. PDU 이름은 데이터그램.",
      "패킷의 논리 주소와 전달. 라우터가 이 헤더를 본다.",
      "오류와 진단. ping이 여기를 쓴다. 응용 포트로 구분하지 않는다.",
      "LAN의 프레임. MAC과 FCS가 여기 있다.",
      "IP를 같은 링크의 MAC으로 바꾼다. 네트워크와 데이터 링크의 경계로 기억하면 된다. 어느 한 층의 대표 프로토콜 칸에 억지로 넣지 말 것.",
    ],
    en: [
      "The application that exchanges web pages. TCP 80 is the default.",
      "Turns a name into an IP. Mostly UDP 53, and TCP 53 when the answer is large.",
      "Lends an IP configuration. The layer is Application, and the transport is UDP 67/68.",
      "Connection, order, retransmission, and flow control. The PDU name is segment.",
      "It uses ports, but there is no connection and no retransmission. The PDU name is datagram.",
      "A packet's logical address and delivery. A router reads this header.",
      "Errors and diagnostics. ping uses this. It is not identified by an application port.",
      "The LAN frame. The MAC and the FCS live here.",
      "Turns an IP into the MAC on the same link. Remember it as the border between Network and Data Link. Do not force it into one layer's protocol box.",
    ],
  };
  const names = ["HTTP", "DNS", "DHCP", "TCP", "UDP", "IP", "ICMP", "Ethernet", "ARP"];
  const places = ["Application", "Application", "Application", "Transport", "Transport", "Internet", "Internet", "Network Access", locale === "en" ? "Border" : "경계"];
  return names.map((name, index) => ({
    name,
    place: places[index],
    note: notes[locale][index],
  }));
}

export function EncapsulationWalk() {
  const { locale } = useLocale();
  const copy = packCopy(locale);
  const [step, setStep] = useState(0);
  const current = copy.steps[step];

  return (
    <div id="fig-pack" className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="rounded-2xl bg-[#f7f1e6] p-4">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground">
          {step < 5 ? copy.inside : copy.border}
        </p>
        <ol className="mt-3 space-y-2">
          {copy.bands.map((band) => {
            const replaced = step === 5 && band.link;
            const visible = step >= band.show && !replaced;
            const replacement = band.id === "fcs" ? copy.fcsReplace : copy.ethReplace;
            return (
              <li
                key={band.id}
                className="rounded-xl px-3 py-2 text-sm leading-5"
                style={{
                  background: visible || replaced ? band.tint : "transparent",
                  outline: "1px solid #e3d5c0",
                  opacity: visible || replaced ? 1 : 0.35,
                }}
              >
                {replaced ? replacement : band.label}
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-sm font-semibold">
          {copy.pdu}: {current.pdu}
        </p>
      </div>
      <div className="flex flex-col rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
        <p className="text-xs font-medium text-muted-foreground">
          {step + 1} / {copy.steps.length}
        </p>
        <h3 className="mt-1 text-xl font-bold">{current.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-7">{current.body}</p>
        <div className="mt-4 flex gap-2">
          <Button type="button" variant="outline" disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))}>
            {copy.prev}
          </Button>
          <Button
            type="button"
            disabled={step === copy.steps.length - 1}
            onClick={() => setStep((value) => Math.min(copy.steps.length - 1, value + 1))}
          >
            {copy.next}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function ProtocolMap() {
  const { locale } = useLocale();
  const protocols = protocolCopy(locale);
  const [name, setName] = useState(protocols[0].name);
  const picked = protocols.find((item) => item.name === name) ?? protocols[0];

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="overflow-hidden rounded-2xl ring-1 ring-foreground/10">
        <table className="w-full text-sm">
          <thead className="bg-secondary text-left">
            <tr>
              <th className="px-3 py-2 font-semibold">TCP/IP</th>
              <th className="px-3 py-2 font-semibold">OSI</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Application", "5 · 6 · 7"],
              ["Transport", "4"],
              ["Internet", "3"],
              ["Network Access", "2 · 1"],
            ].map(([tcp, osi]) => (
              <tr key={tcp} className="border-t border-border">
                <td className="px-3 py-3 font-semibold">{tcp}</td>
                <td className="px-3 py-3">{osi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <div className="flex flex-wrap gap-2">
          {protocols.map((item) => (
            <Button
              key={item.name}
              type="button"
              size="sm"
              variant={picked.name === item.name ? "default" : "outline"}
              onClick={() => setName(item.name)}
            >
              {item.name}
            </Button>
          ))}
        </div>
        <div className="mt-3 rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground">{picked.name}</p>
          <p className="mt-1 text-lg font-bold">{picked.place}</p>
          <p className="mt-2 text-sm leading-6">{picked.note}</p>
        </div>
      </div>
    </div>
  );
}
