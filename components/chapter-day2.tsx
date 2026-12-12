import { ArpWalk, CableMatch, FaultBench, FramePlate, SwitchBench } from "@/components/day2-labs";
import { Flashcards, Quiz } from "@/components/quiz-panel";
import { Figure, Note } from "@/components/textbook";
import { cards, questions } from "@/lib/day2";

export function ChapterDay2() {
  return (
    <article className="min-w-0 space-y-14">
      <header id="open" className="rounded-[28px] bg-paper px-5 py-7 ring-1 ring-foreground/10 sm:px-8">
        <p className="text-sm font-semibold tracking-wide text-[#9a4e10]">CCNA 200-301 · 2일차</p>
        <h1 className="mt-2 text-3xl leading-tight font-bold sm:text-5xl">프레임, ARP, 그리고 선</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-foreground/80">
          오늘은 1·2계층에 번호를 붙인다. 이더넷 프레임의 칸과 바이트, MAC이라는 이름표, IP를 MAC으로 바꾸는 ARP,
          스위치가 출석부로 하는 다섯 가지 일, 구리선·광케이블·PoE, 그리고 그 상태를 읽는 CLI다.
        </p>
        <Figure
          id="fig-ethernet"
          src="/figures/ethernet-arp.jpg"
          alt="이더넷 프레임을 편지 봉투로 그린 그림. 프리앰블, 목적지 MAC, 출발지 MAC, 타입, 데이터, FCS가 표시되고, MAC AA:BB:CC:11:22:33과 ARP 요청·응답의 교실 장면이 이어진다."
          caption="프레임은 봉투, MAC은 바뀌지 않는 이름표, ARP는 이름표를 물어 보는 출석이다."
        />
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["프레임", "헤더 14, 데이터 46~1500, FCS 4. 전체는 64~1518바이트."],
            ["ARP", "요청은 브로드캐스트, 응답은 유니캐스트. 다른 동네면 게이트웨이를 묻는다."],
            ["선", "구리 100m, 싱글모드는 레이저로 멀리, PoE는 랜선에 전기를 같이 보낸다."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-secondary px-4 py-3">
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm leading-6 text-foreground/80">{body}</p>
            </div>
          ))}
        </div>
      </header>

      <section id="frame" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">01</p>
        <h2 className="text-3xl font-bold">이더넷 프레임과 MAC</h2>
        <p className="max-w-2xl leading-8">
          랜선으로 나가는 데이터는 이더넷 프레임이라는 봉투에 들어간다. 봉투 겉의 MAC 주소는 그 장치의 이름표다.
          48비트, 16진수 12자리다. AA:BB:CC:11:22:33처럼 쓰고, 카드에 구워진 뒤에는 함부로 바뀌지 않는다고 외운다.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">앞 24비트, OUI</h3>
            <p className="mt-2 text-sm leading-7">
              어느 회사가 만들었는지 나타내는 공장 코드다. 시스코, 애플, 삼성처럼 제조사가 여기에 드러난다.
            </p>
          </div>
          <div className="rounded-2xl bg-paper px-4 py-4 ring-1 ring-foreground/10">
            <h3 className="font-bold">뒤 24비트, NIC</h3>
            <p className="mt-2 text-sm leading-7">
              그 공장이 붙인 기기 고유 번호다. 브로드캐스트로 반 전체를 부를 때만 FF:FF:FF:FF:FF:FF를 쓴다.
            </p>
          </div>
        </div>
        <FramePlate />
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[36rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                <th className="px-3 py-2 font-semibold">필드</th>
                <th className="px-3 py-2 font-semibold">크기</th>
                <th className="px-3 py-2 font-semibold">오늘 기억할 것</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Preamble + SFD", "7B + 1B", "시작 신호. 프레임 크기에서는 보통 제외"],
                ["Destination MAC", "6 Bytes", "스위치가 길을 고를 때 보는 주소"],
                ["Source MAC", "6 Bytes", "스위치가 들어온 포트에 적는 주소"],
                ["Type / Length", "2 Bytes", "0x0800 IPv4, 0x0806 ARP, 0x86DD IPv6"],
                ["Data", "46 ~ 1500 Bytes", "내용물. 최대 1500이 MTU"],
                ["FCS", "4 Bytes", "CRC. 틀리면 프레임을 버린다"],
              ].map(([name, size, note]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{size}</td>
                  <td className="px-3 py-3">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Note tone="exam" title="시험에 나오는 덧셈">
          헤더 14바이트 + 데이터 46~1500바이트 + FCS 4바이트 = 최소 64바이트, 최대 1518바이트.
          VLAN 802.1Q 태그 4바이트가 붙으면 최대는 1522바이트다.
        </Note>
        <Note tone="trap" title="함정">
          프리앰블과 SFD를 더해 72바이트나 1526바이트로 답하지 않는다. 그 8바이트는 신호를 맞추는 구간이라 프레임 길이에서 보통 뺀다.
        </Note>
      </section>

      <section id="arp" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">02</p>
        <h2 className="text-3xl font-bold">ARP, 교실 출석</h2>
        <p className="max-w-2xl leading-8">
          IP는 아는데 바로 옆 장치의 MAC을 모를 때 ARP를 쓴다. 요청은 확성기고, 응답은 귓속말이다.
          알아낸 쌍은 ARP 캐시에 남아서 다음에 또 묻지 않게 한다.
        </p>
        <ArpWalk />
        <Note tone="trap" title="다른 동네로 보낼 때">
          목적지 IP가 같은 서브넷이 아니면 그 서버의 MAC을 찾지 않는다. 우리 쪽 출구인 기본 게이트웨이의 MAC을 ARP로 물어 본다.
          라우터를 넘어가면 MAC은 구간마다 바뀌고, 출발지 IP와 목적지 IP는 끝까지 유지된다.
        </Note>
        <Note tone="keep" title="1일차와 같은 문장">
          목적지 IP는 끝까지 가고, 목적지 MAC은 매 링크의 다음 장치로 바뀐다. 오늘은 그 다음 장치의 MAC을 누가 알려 주는지까지 답하면 된다.
        </Note>
      </section>

      <section id="switch" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">03</p>
        <h2 className="text-3xl font-bold">스위치의 다섯 가지 동작</h2>
        <p className="max-w-2xl leading-8">
          스위치는 MAC 주소 테이블, CAM 테이블이라는 출석부를 들고 아래 다섯 가지만 한다.
          포트 네 개짜리 그림에서 동작을 누르면 어디가 켜지는지 본다.
        </p>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[36rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                <th className="px-3 py-2 font-semibold">동작</th>
                <th className="px-3 py-2 font-semibold">언제</th>
                <th className="px-3 py-2 font-semibold">결과</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Learning", "프레임이 들어올 때", "출발지 MAC과 들어온 포트를 적는다"],
                ["Flooding", "목적지를 모르거나 브로드캐스트", "들어온 포트를 뺀 모든 포트로 뿌린다"],
                ["Forwarding", "목적지 MAC이 테이블에 있을 때", "그 포트 하나로만 보낸다"],
                ["Filtering", "출발지와 목적지가 같은 포트", "다른 포트로 내보내지 않는다"],
                ["Aging", "오래 소식이 없을 때", "시스코 기본 300초 뒤 항목을 지운다"],
              ].map(([name, when, result]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{when}</td>
                  <td className="px-3 py-3">{result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SwitchBench />
        <Note tone="exam" title="시험에 나오는 문장">
          학습은 출발지 MAC이다. 목적지를 모를 때의 플러딩과, 목적지를 알 때의 포워딩을 같은 말로 쓰지 않는다.
          에이징의 시스코 기본값은 300초다.
        </Note>
      </section>

      <section id="media" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">04</p>
        <h2 className="text-3xl font-bold">케이블과 PoE</h2>
        <p className="max-w-2xl leading-8">
          구리선은 RJ-45로 끝나고 100m를 넘기 어렵다. 빛은 전기 간섭을 받지 않고 더 멀리 간다.
          PoE는 그 구리선 하나에 데이터와 전기를 같이 실어 천장 AP, IP 전화기, 카메라에 콘센트 없이 전원을 준다.
        </p>
        <Figure
          id="fig-cables"
          src="/figures/cables-poe.jpg"
          alt="UTP 스트레이트와 크로스오버, 싱글모드와 멀티모드 광케이블 단면, PoE 스위치가 IP 전화기·무선 AP·카메라에 데이터와 전기를 함께 보내는 안내 그림."
          caption="왼쪽 위는 구리선의 핀, 가운데는 빛의 코어, 아래는 랜선 하나로 전원을 주는 PoE다."
        />
        <h3 className="pt-2 text-xl font-bold">구리선, UTP</h3>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[36rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                <th className="px-3 py-2 font-semibold">이름</th>
                <th className="px-3 py-2 font-semibold">속도</th>
                <th className="px-3 py-2 font-semibold">오늘 기억할 것</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["10BASE-T", "10 Mbps", "구리, RJ-45, 최대 100m"],
                ["100BASE-TX", "100 Mbps", "Fast Ethernet. 역시 최대 100m"],
                ["1000BASE-T", "1 Gbps", "4쌍 8가닥을 모두 쓴다. Gigabit Ethernet"],
              ].map(([name, speed, note]) => (
                <tr key={name} className="border-t border-border">
                  <td className="px-3 py-3 font-semibold">{name}</td>
                  <td className="px-3 py-3">{speed}</td>
                  <td className="px-3 py-3">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <CableMatch />
        <h3 className="pt-2 text-xl font-bold">광케이블</h3>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                <th className="px-3 py-2 font-semibold"> </th>
                <th className="px-3 py-2 font-semibold">싱글모드 SMF</th>
                <th className="px-3 py-2 font-semibold">멀티모드 MMF</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["색 / 광원", "노란색 / 레이저", "주황·아쿠아 / LED"],
                ["코어", "약 9µm, 빛이 직진", "50µm 또는 62.5µm, 빛이 반사"],
                ["거리", "수 km ~ 40km 이상, 건물 사이·WAN", "약 550m까지, 건물 안·데이터센터"],
                ["가격", "비싸다", "상대적으로 싸다"],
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
        <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
          광케이블은 전기 간섭을 받지 않는다. 3km처럼 550m를 넘는 구간을 물으면 싱글모드와 레이저다.
        </p>
        <h3 className="pt-2 text-xl font-bold">PoE, 랜선 위의 전기</h3>
        <div className="max-w-full overflow-x-auto rounded-2xl ring-1 ring-foreground/10">
          <table className="w-full min-w-[40rem] bg-paper text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                <th className="px-3 py-2 font-semibold">표준</th>
                <th className="px-3 py-2 font-semibold">이름</th>
                <th className="px-3 py-2 font-semibold">스위치가 넣는 최대</th>
                <th className="px-3 py-2 font-semibold">장치가 보장받는 전력</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["IEEE 802.3af", "PoE", "15.4 W", "12.95 W"],
                ["IEEE 802.3at", "PoE+", "30 W", "25.5 W"],
                ["IEEE 802.3bt", "PoE++ Type 3 / 4", "60 W / 100 W", "51 W / 71 W"],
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
        <Note tone="keep" title="두 열을 섞지 않기">
          왼쪽 전력은 스위치(PSE)가 선에 넣는 최대이고, 오른쪽은 장치(PD)가 실제로 보장받는 값이다.
          802.3at을 물으면 30W와 25.5W 중 질문이 스위치인지 장치인지를 먼저 본다.
        </Note>
      </section>

      <section id="cli" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">05</p>
        <h2 className="text-3xl font-bold">오늘 칠 명령</h2>
        <p className="max-w-2xl leading-8">
          <span className="font-semibold">#</span> 프롬프트는 조회다. <span className="font-semibold">(config-if)#</span>는 그 인터페이스의 설정이다.
          속도, 듀플렉스, Auto-MDIX는 인터페이스 안에서 넣고, 테이블과 오류는 show로 읽는다.
        </p>
        <pre className="overflow-x-auto rounded-2xl bg-paper px-4 py-4 text-sm leading-7 ring-1 ring-foreground/10">{`R1# show arp
SW1# show mac address-table

SW1# show interfaces g0/1
SW1# show interfaces status
SW1# show power inline

SW1(config)# interface g0/1
SW1(config-if)# speed 1000
SW1(config-if)# duplex full
SW1(config-if)# mdix auto`}</pre>
        <div className="grid gap-3 md:grid-cols-2">
          {[
            ["show arp", "IP와 MAC이 어떻게 묶여 있는지 본다."],
            ["show mac address-table", "스위치가 어느 포트에서 어떤 MAC을 배웠는지 본다."],
            ["show interfaces g0/1", "속도, 듀플렉스, CRC, collision, runts를 한 포트에서 본다."],
            ["show interfaces status", "모든 포트의 연결, VLAN, 듀플렉스, 속도를 한눈에 본다."],
            ["speed / duplex", "1000과 full처럼 고정한다. 양쪽이 다르면 late collision과 CRC가 난다."],
            ["show power inline", "포트마다 PoE로 몇 W를 주고 있는지 본다."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl bg-paper px-4 py-3 ring-1 ring-foreground/10">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-6">{body}</p>
            </div>
          ))}
        </div>
        <FaultBench />
        <Note tone="exam" title="오류 칸을 원인으로 읽기">
          Runts는 64바이트 미만이라 충돌이나 듀플렉스 불일치를 떠올린다. Giants는 1518바이트를 넘긴 프레임이다.
          CRC와 input error는 케이블, 노이즈, 듀플렉스 불일치다. up/down은 선은 꽂혔는데 2계층이 안 올라온 상태이고,
          administratively down/down은 shutdown이라 no shutdown으로 연다.
        </Note>
      </section>

      <section id="quiz" className="space-y-4">
        <p className="text-xs font-bold tracking-wide text-muted-foreground">06</p>
        <h2 className="text-3xl font-bold">확인하고 닫기</h2>
        <p className="max-w-2xl leading-8">
          카드를 누르면 뒷면이 나온다. 열두 문제는 오늘 숫자와 방향으로만 풀린다. 고른 뒤에는 왜 그 답이 되는지 먼저 읽고 넘어간다.
        </p>
        <Flashcards deck={cards} />
        <Quiz
          bank={questions}
          day="day2"
          scoreLabel="2일차 점수"
          perfect="이번 라운드를 모두 맞혔다. 64~1518, 게이트웨이 MAC, 300초만 내일 한 번 더 말하면 된다."
          again="틀린 문항의 해설이 오늘 장의 핵심이다. 오답만 다시 풀면 그 문장이 남는다."
        />
      </section>
    </article>
  );
}
