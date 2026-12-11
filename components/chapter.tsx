import type { ReactNode } from "react";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DeviceLab } from "@/components/device-lab";
import { OsiPlate } from "@/components/osi-plate";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { EncapsulationWalk, ProtocolMap } from "@/components/stack-figures";

// Unoptimized next/image leaves a string src as written. On GitHub Pages the
// site lives under /CCNA_Studayroom, so public files need that prefix or the
// browser requests them from the domain root and gets a 404.
function figureSrc(src: string) {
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
};

function Figure({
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
      />
      <figcaption className="mt-2 text-sm leading-6 text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

function Note({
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

export function Chapter() {
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#9a4e10]">CCNA 200-301 · 1일차</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">
          네트워크가 연결되는 방식
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">
          오늘은 주소와 계층의 뼈대만 고정한다. 허브, 스위치, 라우터가 길을 어떻게 나누는지,
          그리고 편지 한 통이 비트로 바뀌기까지 포장이 어떻게 겹치는지를 말할 수 있으면 된다.
        </p>
        <Figure
          id="fig-cover"
          src="/figures/cover-network.jpg"
          alt="책상 위의 컴퓨터와 노트북, 전화기에서 나온 데이터 선물이 청록색 스위치와 보라색 라우터를 지나 세 채의 집으로 이어진다."
          caption="오늘 장의 그림. 끝 장치가 만든 데이터는 스위치와 라우터를 지나 다른 장소로 간다."
        />
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["장비", "허브는 반복하고, 스위치는 MAC을 보고, 라우터는 IP를 본다."],
            ["도메인", "충돌은 포트가 나누고, 함성은 라우터와 VLAN이 나눈다."],
            ["포장", "Data, Segment, Packet, Frame, Bits. 내려가며 붙고 올라가며 벗긴다."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="bones" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">01</p>
        <h2 className="text-3xl font-bold">네트워크의 뼈대</h2>
        <p className="max-w-2xl leading-8">
          네트워크는 장치들이 데이터를 주고받도록 이어 둔 길이다. Cisco 자료는 그 길을 세 덩이로 자른다.
          데이터를 만드는 끝 장치, 길을 고르고 걸러 내는 중계 장비, 신호가 지나가는 매체다.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["끝 장치", "PC, 서버, 프린터, IP 폰, 전화기. 데이터를 만들거나 받는다."],
            ["중계 장비", "스위치, 라우터, 방화벽, 무선 AP. 경로를 정하고 재생하고 걸러 낸다."],
            ["매체", "구리 케이블, 광섬유, 무선. 비트가 전기, 빛, 전파로 지나가는 길이다."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
        <p className="max-w-2xl leading-8">
          무선 AP는 대체로 무선과 유선을 잇는 2계층 다리에 가깝다. 방화벽은 허락한 흐름만 통과시킨다.
          둘 다 오늘은 이름과 자리만 알아 두면 된다. 집이나 작은 사무실에서는 라우터 한 대가 LAN과 인터넷의 경계를 겸하는 경우가 많다.
        </p>

        <h3 className="pt-4 text-xl font-bold">얼마나 넓은가</h3>
        <Figure
          id="fig-lanwan"
          src="/figures/lan-wan.jpg"
          alt="왼쪽은 한 사무실의 컴퓨터 네 대가 스위치 하나에 모인 모습이고, 오른쪽은 구름 너머 두 도시를 라우터 두 대가 점선으로 잇는다."
          caption="왼쪽은 한 장소 안의 LAN이다. 오른쪽은 멀리 떨어진 네트워크를 잇는 WAN이다."
        />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[36rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                <th className="px-3 py-2 font-semibold">이름</th>
                <th className="px-3 py-2 font-semibold">범위</th>
                <th className="px-3 py-2 font-semibold">오늘 기억할 것</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["PAN", "사람 주위", "블루투스 이어폰처럼 개인 장치끼리의 연결"],
                ["LAN", "방, 층, 건물", "기관이 직접 관리한다. 보통 이더넷 스위치가 중심이다"],
                ["WLAN", "LAN의 무선 구간", "AP가 무선 단말과 유선 LAN을 잇는다"],
                ["MAN / 캠퍼스", "도시나 학교 부지", "여러 LAN을 자기 구역 안에서 묶는다"],
                ["WAN", "도시와 도시, 사이트와 사이트", "통신사업자 회선이 흔하고, 경계에는 라우터가 선다"],
              ].map(([name, scope, note]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{scope}</td>
                  <td className="px-3 py-3">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
          인터넷은 네트워크들의 네트워크다. 인트라넷은 기관 내부만의 망이고, 엑스트라넷은 그 일부를 협력사에 열어 둔 망이다.
        </p>

        <h3 className="pt-4 text-xl font-bold">어떤 모양인가</h3>
        <Figure
          id="fig-topo"
          src="/figures/topologies.jpg"
          alt="컴퓨터 아이콘으로 그린 다섯 가지 연결 모양. 왼쪽부터 한 줄 케이블, 고리, 중앙 장비에 모인 별, 모두가 서로 연결된 그물, 별 두 개가 이어진 모양이다."
          caption="왼쪽부터 버스, 링, 스타, 풀 메시, 확장 스타다. 이름표는 그림 밖에 두었다."
        />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                <th className="px-3 py-2 font-semibold">토폴로지</th>
                <th className="px-3 py-2 font-semibold">모양</th>
                <th className="px-3 py-2 font-semibold">고장과 시험 포인트</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["버스", "한 줄 케이블에 장치가 매단다", "케이블이 끊기거나 종단이 빠지면 전체가 영향을 받는다. 레거시다"],
                ["링", "장치가 고리로 이웃과 연결된다", "토큰 링은 레거시. 한 지점의 단절이 고리 전체의 문제가 될 수 있다"],
                ["스타", "모두 중앙 장비로 모인다", "현대 LAN의 기본. 링크 하나가 죽으면 그 장치만 떨어진다. 중앙 장비가 죽으면 전체가 멈춘다"],
                ["풀 메시", "모두가 서로 직접 연결된다", "링크 수는 n(n-1)/2. 6대면 15개. 중복 경로가 생긴다"],
                ["부분 메시 / 확장 스타", "필요한 곳만 잇거나, 스타를 스타에 붙인다", "WAN은 부분 메시가 흔하고, 캠퍼스는 확장 스타가 흔하다"],
              ].map(([name, shape, note]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{shape}</td>
                  <td className="px-3 py-3">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note tone="trap" title="함정">
          스타에서 가장자리 케이블 하나가 끊기면 네트워크 전체가 죽지 않는다. 그 장치만 끊긴다.
          전체가 멈추는 고장은 중앙 스위치나 버스의 간선 쪽 이야기다.
        </Note>
      </section>

      <section id="devices" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">허브, 스위치, 라우터</h2>
        <p className="max-w-2xl leading-8">
          같은 건물 안에서도 길은 여러 겹이다. 허브는 들은 것을 모두 따라 하고, 스위치는 누구에게 줄 편지인지 보고,
          라우터는 다른 동네로 나갈 편지인지 본다. 아래 그림은 그 비유다. 포트와 주소의 정확한 동작은 그 다음 실험실에서 확인한다.
        </p>
        <Figure
          id="fig-metaphor"
          src="/figures/device-metaphors.jpg"
          alt="왼쪽은 확성기를 단 주황 허브가 컴퓨터 여러 대에 동시에 소리를 내고, 가운데는 청록 스위치가 한 대의 컴퓨터로만 화살표를 보내며, 오른쪽은 보라 장비와 담장 사이로 소포 하나만 건넌다."
          caption="허브는 메아리, 스위치는 필요한 곳으로만 보내는 정리, 라우터는 경계를 지키는 창구다."
        />
        <Figure
          id="fig-shout"
          src="/figures/shout-and-delivery.jpg"
          alt="왼쪽 사무실에서는 의자에 올라간 사람이 확성기를 들어 모두가 듣고, 오른쪽에서는 배달원이 한 사람에게만 리본 상자를 건네고 나머지 사람은 자기 일을 한다."
          caption="왼쪽이 브로드캐스트, 오른쪽이 유니캐스트다. 함성이 어디까지 가는지가 브로드캐스트 도메인이다."
        />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[44rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                <th className="px-3 py-2 font-semibold"> </th>
                <th className="px-3 py-2 font-semibold">허브</th>
                <th className="px-3 py-2 font-semibold">스위치</th>
                <th className="px-3 py-2 font-semibold">라우터</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["계층", "1 Physical", "2 Data Link", "3 Network"],
                ["보는 것", "주소를 보지 않음", "MAC", "IP"],
                ["유니캐스트", "모든 포트로 반복", "목적지 포트만, 모르면 플러딩", "라우팅 테이블의 다음 홉"],
                ["충돌 도메인", "장비 전체 1개", "포트마다 1개", "인터페이스마다 1개"],
                ["브로드캐스트", "1개, 모두 들음", "VLAN 하나면 1개", "인터페이스마다 분리"],
                ["오늘 현장", "거의 쓰지 않음", "LAN의 기본", "네트워크와 네트워크의 경계"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-border">
                  {row.map((cell, index) => (
                    <td key={cell} className={`px-3 py-3 ${index === 0 ? "font-semibold" : ""}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note tone="exam" title="시험에 나오는 문장">
          스위치는 프레임이 들어온 포트에 출발지 MAC을 적는다. 목적지가 테이블에 있으면 그 포트로만 보내고,
          없으면 들어온 포트를 뺀 모든 포트로 흘린다. 브로드캐스트 MAC은 FF:FF:FF:FF:FF:FF이고, 이것도 같은 VLAN 전체로 나간다.
        </Note>
        <p className="max-w-2xl leading-8">
          허브는 반이중이라 한 번에 한 방향만 말하고, 동시에 말하면 충돌한다. 스위치 포트는 보통 전이중이라 보내고 받는 일이 겹쳐도 충돌이 나지 않는다.
          그래도 개수를 셀 때는 스위치 포트 하나당 충돌 도메인 하나다. 라우터의 각 인터페이스도 서로 다른 네트워크에 속하고, 그 경계에서 함성이 멈춘다.
          다른 네트워크로 나갈 때 호스트가 패킷을 맡기는 주소가 기본 게이트웨이다.
        </p>
        <Note tone="keep" title="실험 전에">
          보라색 면은 브로드캐스트 도메인, 주황 점선은 충돌 도메인이다. 라우터 그림의 왼쪽은 네트워크 A, 오른쪽은 네트워크 B로 단순화했다.
          보내기를 누르면 같은 A→C 문장이 세 장비에서 어떻게 다르게 끝나는지 본다.
        </Note>
        <DeviceLab />
        <Accordion>
          <AccordionItem value="more-devices">
            <AccordionTrigger>한 걸음만 더. VLAN, 허브를 스위치에 꽂는 경우, L3 스위치</AccordionTrigger>
            <AccordionContent>
              <p>
                VLAN은 스위치 하나를 여러 브로드캐스트 도메인으로 나누는 방법이다. 설정 전에는 VLAN이 하나라고 보고 브로드캐스트 도메인을 1로 센다.
              </p>
              <p>
                스위치 포트에 허브를 꽂으면, 그 허브에 달린 장치들은 그 포트의 충돌 도메인을 함께 쓴다. 스위치가 충돌을 없애는 범위는 자기 포트까지다.
              </p>
              <p>
                L3 스위치는 프레임도 스위칭하고 패킷도 라우팅한다. VLAN과 VLAN 사이를 라우터가 없이 이을 수 있다. 오늘의 기본 도식은 여전히 스위치는 2계층, 라우터는 3계층이다.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <section id="osi" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">OSI 7계층과 소포</h2>
        <p className="max-w-2xl leading-8">
          큰 일을 층으로 나누면 각 층은 자기 일만 하고 아래층에 맡긴다. 보내는 쪽은 7에서 1로 포장하고, 받는 쪽은 1에서 7로 포장을 푼다.
          같은 층의 헤더는 상대편 같은 층이 읽는다. 위 층의 PDU는 아래 층의 내용물이 된다.
        </p>
        <Figure
          id="fig-trays"
          src="/figures/osi-trays.jpg"
          alt="분홍, 살구, 노랑, 연두, 하늘, 보라, 민트 순서로 쌓인 일곱 개의 둥근 쟁반. 맨 위에는 분홍 선물 상자가 있고, 맨 아래에서는 빛이 랜 케이블로 떨어진다."
          caption="위층은 사람이 읽는 선물이고, 맨 아래층에서 비트가 선으로 떨어진다. 아래 층을 누르면 그 층의 일만 남는다."
          className="mx-auto max-w-sm"
        />
        <OsiPlate />
        <Note tone="keep" title="PDU 암기">
          위에서부터 Data, Data, Data, Segment, Packet, Frame, Bits.
          데이터라는 말이 세 번 나온 뒤에 세그먼트, 패킷, 프레임, 비트다. UDP만 따로 물으면 데이터그램이라고 답한다.
        </Note>
      </section>

      <section id="tcpip" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">TCP/IP와 포장</h2>
        <p className="max-w-2xl leading-8">
          역할 설명은 OSI로 하고, 실제 프로토콜 이름은 TCP/IP로 말하는 경우가 많다. 둘을 포개지 못하면 같은 사실을 두 문제로 틀린다.
          Cisco의 TCP/IP 모델은 네 층이다.
        </p>
        <ProtocolMap />
        <p className="max-w-2xl leading-8">
          포스터의 주소 그대로, 192.168.1.10이 8.8.8.8의 443번으로 무언가를 보낸다고 하자.
          포장은 편지에서 시작해 포트, IP, MAC 순으로 붙는다. 다음 포장을 누르며 한 겹씩 본다.
        </p>
        <Figure
          id="fig-packing"
          src="/figures/packing-layers.jpg"
          alt="흰 봉투가 분홍 상자로 들어가고, 주황 리본이 묶인 뒤 초록 상자, 파란 상자, 점검표가 있는 보라 상자로 커지며, 마지막에 빛으로 바뀌어 케이블로 들어간다."
          caption="편지, 포장, 꼬리표, 주소, 점검표, 그리고 선 위의 빛. 캡슐화를 순서만 남긴 그림이다."
          className="mx-auto max-w-sm"
        />
        <EncapsulationWalk />
        <div className="grid gap-3 md:grid-cols-4">
          {[
            ["PC", "목적지 IP는 8.8.8.8. 목적지 MAC은 게이트웨이."],
            ["스위치", "MAC만 보고 프레임을 게이트웨이 포트로 전달한다."],
            ["라우터", "IP를 보고 나가는 길을 고른 뒤, 새 MAC으로 프레임을 다시 만든다."],
            ["서버", "비트에서 프레임, 패킷, 세그먼트 순으로 벗겨 443번 응용이 읽는다."],
          ].map(([title, body], index) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <p className="text-xs font-semibold text-muted-foreground">홉 {index + 1}</p>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
        <Note tone="exam" title="오늘 가장 중요한 한 문장">
          목적지 IP는 끝까지 가고, 목적지 MAC은 매 링크의 다음 장치로 바뀐다.
        </Note>
      </section>

      <section id="address" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">05</p>
        <h2 className="text-3xl font-bold">주소 두 장, MAC과 IP</h2>
        <p className="max-w-2xl leading-8">
          같은 책상 위를 건네는 일과, 다른 도시로 부치는 일은 주소가 다르다. MAC은 이 링크의 다음 문이고, IP는 최종 수신인의 네트워크 주소다.
        </p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                <th className="px-3 py-2 font-semibold"> </th>
                <th className="px-3 py-2 font-semibold">MAC</th>
                <th className="px-3 py-2 font-semibold">IPv4</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["길이", "48비트, 16진수 12자리", "32비트, 10진수 4칸"],
                ["예시", "AA:BB:CC:11:22:33", "192.168.1.10"],
                ["누가 보나", "같은 링크의 스위치", "경로를 고르는 라우터"],
                ["범위", "한 홉", "출발지에서 목적지까지"],
                ["브로드캐스트", "FF:FF:FF:FF:FF:FF", "그 서브넷의 브로드캐스트 주소. 계산은 다음 날"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-border">
                  {row.map((cell, index) => (
                    <td key={cell} className={`px-3 py-3 ${index === 0 ? "font-semibold" : ""}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">첫 옥텟의 마지막 비트</h3>
            <p className="mt-2 text-sm leading-7">
              MAC 첫 바이트의 최하위 비트가 0이면 유니캐스트, 1이면 멀티캐스트다. 그래서 첫 옥텟이 짝수면 유니캐스트, 홀수면 멀티캐스트로 보여도 된다.
              모두 1인 주소만 브로드캐스트다.
            </p>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-secondary px-3 py-3 text-sm leading-6">{`AA = 10101010  ← 끝 비트 0, 유니캐스트
01 = 00000001  ← 끝 비트 1, 멀티캐스트
FF = 11111111  ← 전부 1, 브로드캐스트`}</pre>
            <p className="mt-3 text-sm leading-7">
              앞 24비트는 제조사를 나타내는 OUI이고, 뒤 24비트는 그 제조사가 붙인 번호다. NIC에 구워진 주소를 BIA라고 부른다.
            </p>
          </div>
          <div id="fig-frame" className="rounded-2xl bg-paper p-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">이더넷 프레임에서 스위치가 읽는 칸</h3>
            <ol className="mt-3 grid gap-2 text-sm">
              {[
                ["목적지 MAC", "6바이트", "누구에게 건넬지"],
                ["출발지 MAC", "6바이트", "스위치가 테이블에 적는 값"],
                ["Type", "2바이트", "0x0800은 IPv4, 0x0806은 ARP, 0x86DD는 IPv6"],
                ["데이터", "46–1500바이트", "IP 패킷이 여기 들어간다"],
                ["FCS", "4바이트", "손상 여부. 틀리면 프레임을 버린다"],
              ].map(([name, size, note]) => (
                <li key={name} className="rounded-xl bg-secondary px-3 py-2">
                  <span className="font-semibold">{name}</span>
                  <span className="ml-2 text-muted-foreground">{size}</span>
                  <span className="mt-0.5 block leading-6">{note}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              프레임 앞의 preamble과 SFD는 신호를 맞추는 비트열이다. 주소 칸과 따로 기억한다.
            </p>
          </div>
        </div>
        <Note tone="keep" title="숫자만 오늘치">
          1바이트는 8비트이고 옥텟이라고도 부른다. IPv4 한 칸은 0부터 255까지, 8비트다.
          192.168.1.10의 192는 11000000이다. 192.168.0.0/16은 사설 주소 대역의 하나이고, 8.8.8.8은 그 바깥의 공인 주소다.
          마스크로 네트워크와 호스트를 자르는 계산은 2일차에 둔다.
        </Note>
        <Accordion>
          <AccordionItem value="day2">
            <AccordionTrigger>오늘 일부러 열지 않는 것</AccordionTrigger>
            <AccordionContent>
              <p>서브넷 마스크로 네트워크 주소와 호스트 수를 계산하는 일.</p>
              <p>VLAN을 만들어 브로드캐스트 도메인을 스위치 안에서 나누는 설정.</p>
              <p>TCP 3-way handshake, 순서 번호, 윈도우.</p>
              <p>라우터와 스위치 CLI에서 인터페이스 주소를 넣고 MAC 테이블을 확인하는 명령.</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <section id="quiz" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">06</p>
        <h2 className="text-3xl font-bold">확인하고 닫기</h2>
        <p className="max-w-2xl leading-8">
          카드를 누르면 뒷면이 나온다. 그 다음 열두 문제는 오늘 문장만으로 풀린다. 고른 뒤에는 왜 그 답이 되는지 먼저 읽고 넘어간다.
        </p>
        <Flashcards />
        <Quiz />
      </section>
    </article>
  );
}
