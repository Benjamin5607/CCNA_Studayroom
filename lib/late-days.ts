import type { Locale } from "@/lib/locale";
import type { BenchItem } from "@/components/press-bench";

export type LateDay = "day13" | "day14" | "day15" | "day16" | "day17" | "day18" | "day19" | "day20" | "day21";

export type LateSection = {
  id: string;
  title: string;
  body: string;
  table?: { head: string[]; rows: string[][] };
  cards?: [string, string][];
  commands?: string;
  bench?: { hint: { ko: string; en: string }; items: BenchItem[] };
  links?: { href: string; label: string }[];
};

export type LateCopy = {
  eyebrow: string;
  title: string;
  lede: string;
  figure: string;
  mapAlt: string;
  mapCaption: string;
  cards: [string, string][];
  sections: LateSection[];
  trapTitle: string;
  trap: string;
  quizTitle: string;
  quizBody: string;
  reviewTitle?: string;
  reviewBody?: string;
  reviewPrintNote?: string;
};

const sshCli = `R1(config)# hostname R1
R1(config)# ip domain-name cisco.local
R1(config)# crypto key generate rsa modulus 2048
R1(config)# ip ssh version 2
R1(config)# username admin privilege 15 secret StrongPass123!
R1(config)# line vty 0 15
R1(config-line)# transport input ssh
R1(config-line)# login local
R1(config-line)# exec-timeout 5 0
R1(config)# enable secret AdminSecret99!
R1(config)# service password-encryption
R1(config)# banner motd # Authorized Access Only! #
R1# show ip ssh
R1# show ssh`;

const ko: Record<LateDay, LateCopy> = {
  day13: {
    eyebrow: "CCNA 200-301 · 13일차",
    title: "일기장 자물쇠, 엽서와 금고, 중앙 경비실",
    lede: "어제까지는 IP 서비스였다. 오늘부터 시험의 약 15%인 보안 기초다. 비밀을 지키고, 내용을 확인하고, 필요할 때 쓰게 하고, 장비에는 SSH와 AAA로 들어간다.",
    figure: "/figures/security-cia.jpg",
    mapAlt: "CIA 세 약속, Telnet TCP 23과 SSH TCP 22, TACACS+ TCP 49와 RADIUS UDP 1812/1813 그림.",
    mapCaption: "Telnet은 23번 엽서, SSH는 22번 금고. TACACS+는 패킷 전체, RADIUS는 비밀번호만 잠근다.",
    cards: [
      ["CIA", "기밀성, 무결성, 가용성. 보안의 세 약속."],
      ["SSH", "TCP 22, 암호화. Telnet TCP 23은 평문."],
      ["AAA", "누구, 어디까지, 무엇을 했는지. TACACS+와 RADIUS."],
    ],
    sections: [
      {
        id: "cia",
        title: "CIA, 일기장을 지키는 세 약속",
        body: "기밀성은 허락받은 사람만 보게 잠그는 것이다. SSH, AES, VPN이 그 자물쇠다. 무결성은 가는 길에 글자가 바뀌지 않았는지 도장으로 확인하는 것이다. 해시 SHA-256이 그 도장이다. 가용성은 필요할 때 서버가 열려 있게 지키는 것이다. HSRP 이중화와 DDoS 방어가 여기에 들어간다.",
        table: {
          head: ["말", "쉬운 뜻", "예"],
          rows: [
            ["Vulnerability", "안 잠기는 뒷문", "고치지 않은 약점"],
            ["Threat", "빈집을 노리는 도둑", "아직 들어오지 않은 위험"],
            ["Exploit", "그 문을 실제로 여는 행동", "약점을 쓰는 공격"],
            ["Phishing", "가짜 편지로 비밀번호를 받음", "문자 Smishing, 전화 Vishing, 임원 표적 Spear"],
            ["MitM", "쪽지를 중간에서 훔쳐보거나 바꿈", "ARP spoofing"],
            ["DoS / DDoS", "가짜 손님으로 가게를 막음", "좀비 PC 묶음이 Botnet. 가용성 파괴"],
          ],
        },
        cards: [
          ["Virus / Worm / Trojan", "바이러스는 사람이 파일을 열어야 퍼진다. 웜은 혼자 네트워크를 탄다. 트로이 목마는 착한 척하다 뒷문을 연다. 파일을 잠그고 돈을 요구하면 랜섬웨어다."],
          ["비밀번호 공격", "사전에 있는 단어를 넣는 것이 Dictionary. aaaa부터 무작위로 다 치는 것이 Brute-force다."],
        ],
        bench: {
          hint: { ko: "약속을 누른다", en: "Press a promise" },
          items: [
            { id: "c", label: { ko: "기밀성", en: "Confidentiality" }, line: { ko: "허락받은 사람만 본다. SSH, AES, VPN.", en: "Only authorized people can read it. SSH, AES, VPN." } },
            { id: "i", label: { ko: "무결성", en: "Integrity" }, line: { ko: "내용이 바뀌지 않았는지 해시로 확인한다. SHA-256.", en: "A hash such as SHA-256 checks that the content did not change." } },
            { id: "a", label: { ko: "가용성", en: "Availability" }, line: { ko: "필요할 때 쓸 수 있다. HSRP, DDoS 방어.", en: "The service is up when you need it. HSRP and DDoS defense." } },
          ],
        },
      },
      {
        id: "ssh",
        title: "Telnet 엽서와 SSH 금고",
        body: "멀리서 라우터를 고칠 때 Telnet은 TCP 23이고 비밀번호가 그대로 보인다. SSH는 TCP 22이고 대화 전체를 암호화한다. 시험과 실무는 SSH version 2다. enable password는 평문이고, enable secret은 해시로 저장되며 둘 다 있으면 secret이 이긴다. service password-encryption은 콘솔·VTY 비밀번호를 Type 7로 가리지만 Type 7은 약하다.",
        table: {
          head: ["항목", "Telnet", "SSH"],
          rows: [
            ["포트", "TCP 23", "TCP 22"],
            ["내용", "평문", "암호화"],
            ["버전", "쓰지 않는다", "version 2"],
          ],
        },
        bench: {
          hint: { ko: "원격 접속을 누른다", en: "Press a remote tool" },
          items: [
            { id: "telnet", label: { ko: "Telnet 23", en: "Telnet 23" }, line: { ko: "엽서처럼 누구나 읽는다. 운영에서는 끈다.", en: "Anyone on the path can read it. Turn it off in production." } },
            { id: "ssh", label: { ko: "SSH 22", en: "SSH 22" }, line: { ko: "금고처럼 잠근다. transport input ssh.", en: "The session is locked. Use transport input ssh." } },
          ],
        },
      },
      {
        id: "aaa",
        title: "AAA, 중앙 경비실",
        body: "라우터가 200대여도 비밀번호는 한곳에서 바꾼다. Authentication은 너 누구니, Authorization은 어디까지 들어가니, Accounting은 들어가서 무엇을 했니다. aaa new-model을 켜면 AAA가 로컬 로그인보다 먼저 동작한다. 서버가 죽었을 때를 위해 맨 끝에 local을 붙인다.",
        table: {
          head: ["항목", "TACACS+", "RADIUS"],
          rows: [
            ["주인", "Cisco", "공개 표준 IETF"],
            ["포트", "TCP 49", "UDP 1812 인증·인가, 1813 계정. 옛 포트 1645/1646"],
            ["암호화", "패킷 전체", "비밀번호만"],
            ["AAA", "셋을 나눔. 명령어 단위 제어", "인증과 인가를 묶음"],
            ["쓰는 곳", "라우터·스위치 관리자", "Wi-Fi 802.1X, VPN 사용자"],
          ],
        },
        commands: "aaa new-model\naaa authentication login default group tacacs+ local",
        bench: {
          hint: { ko: "경비 질문을 누른다", en: "Press an AAA question" },
          items: [
            { id: "authn", label: { ko: "Authentication", en: "Authentication" }, line: { ko: "너 누구니? 아이디와 비밀번호.", en: "Who are you? Username and password." } },
            { id: "authz", label: { ko: "Authorization", en: "Authorization" }, line: { ko: "어디까지 들어가도 되니? 쓸 수 있는 명령.", en: "What are you allowed to do?" } },
            { id: "acct", label: { ko: "Accounting", en: "Accounting" }, line: { ko: "들어가서 무엇을 했니? 시간과 명령 기록.", en: "What did you do? Time and commands are logged." } },
          ],
        },
      },
      {
        id: "policy",
        title: "문 잠그기와 비밀번호 약속",
        body: "보안 프로그램은 세 가지를 같이 한다. 사용자 인식은 가짜 메일과 모르는 USB를 알아보는 것이다. 교육은 비밀번호를 친구에게 말하지 않게 반복해서 가르치는 것이다. 물리 접근 통제는 서버실 문, 출입 배지, 잠긴 랙이다. 비밀번호 정책은 길이, 대문자와 숫자와 기호, 만료, 예전 비밀번호 재사용 금지를 정한다. 비밀번호만으로는 부족할 때 MFA, 인증서, 생체인식을 쓴다. MFA는 아는 것인 비밀번호와 가진 것인 휴대폰처럼 서로 다른 두 가지를 요구한다. 장비에 들어가는 문도 같이 외운다. 콘솔은 케이블로 바로 붙고, Telnet TCP 23과 HTTP TCP 80은 평문이며, SSH TCP 22와 HTTPS TCP 443은 암호화된다. 클라우드 관리는 컨트롤러 화면으로 장비를 다룬다.",
        table: {
          head: ["말", "쉬운 뜻", "예"],
          rows: [
            ["Awareness", "가짜를 알아보기", "피싱 메일 신고"],
            ["Training", "규칙을 반복해서 배우기", "비밀번호를 나누지 않기"],
            ["Physical access", "사람이 장비에 못 가게", "서버실 문, 배지, 잠긴 랙"],
            ["MFA", "서로 다른 확인 두 가지", "비밀번호와 휴대폰 코드"],
            ["Certificate / biometric", "비밀번호 대신 쓰는 확인", "인증서, 지문"],
          ],
        },
        bench: {
          hint: { ko: "약속을 누른다", en: "Press a control" },
          items: [
            { id: "aware", label: { ko: "인식과 교육", en: "Awareness" }, line: { ko: "가짜 메일을 알아보고, 비밀번호를 나누지 않게 배운다.", en: "People learn to spot a fake message and not to share a password." } },
            { id: "door", label: { ko: "물리 통제", en: "Physical access" }, line: { ko: "서버실 문과 배지가 장비를 지킨다.", en: "A locked room and a badge keep people away from the gear." } },
            { id: "mfa", label: { ko: "MFA", en: "MFA" }, line: { ko: "비밀번호와 휴대폰처럼 서로 다른 두 가지.", en: "Two different proofs, such as a password and a phone code." } },
          ],
        },
      },
      {
        id: "cli",
        title: "SSH 다섯 단계",
        body: "RSA 키를 만들기 전에 hostname과 ip domain-name이 필요하다. SSH v2는 최소 768비트이고, 시험과 실무는 1024 또는 2048이다. VTY에는 SSH만 허용하고 login local을 쓴다. 가까운 랩은 SSH 원격 접속이다.",
        commands: sshCli,
        cards: [
          ["enable secret", "해시로 저장. enable password보다 항상 우선."],
          ["service password-encryption", "Type 7. 약한 가림막이라 중요한 계정은 secret."],
          ["transport input ssh", "Telnet을 막고 SSH만 받는다."],
          ["group tacacs+ local", "중앙 서버가 죽으면 로컬 계정으로 들어간다."],
        ],
      },
      {
        id: "watch",
        title: "오늘의 강의",
        body: "여의도 공대 아저씨 강의로 오늘 그림을 한 번 더 본다.",
        links: [
          { href: "https://www.youtube.com/watch?v=J7Lg9QUWSkQ", label: "보안 기초와 CIA" },
          { href: "https://www.youtube.com/watch?v=E1vKnZK4jZs", label: "스푸핑, DoS, 중간자" },
          { href: "https://www.youtube.com/watch?v=ZcF3hwCl9xI", label: "악성코드" },
          { href: "https://www.youtube.com/watch?v=rZwCGIqvyz0", label: "SSH 실습" },
          { href: "https://www.youtube.com/watch?v=8y89brpZL2I", label: "AAA 이론" },
          { href: "https://www.youtube.com/watch?v=31JSEgCkQHY", label: "AAA 실습" },
        ],
      },
    ],
    trapTitle: "함정",
    trap: "Telnet 23과 HTTP 80은 평문, SSH 22와 HTTPS 443은 암호화. enable secret이 enable password를 이긴다. Type 7은 약하다. MFA는 서로 다른 확인 두 가지다. TACACS+는 TCP 49와 패킷 전체 암호화, RADIUS는 UDP 1812/1813과 비밀번호만 암호화. aaa new-model 뒤에는 local 백업을 남긴다.",
    quizTitle: "확인하고 닫기",
    quizBody: "카드와 12문제는 CIA, 공격 이름, SSH 22, enable secret, MFA, TACACS+와 RADIUS만 쓴다.",
    reviewTitle: "모의 오답 복습",
    reviewBody: "모의에서 틀린 항목 10줄과, 그 줄로 만든 영문 5문항이다. 화면에서만 풀고 인쇄물에는 넣지 않는다.",
    reviewPrintNote: "이 절은 화면 학습용이다. 인쇄하면 빠진다.",
  },
  day14: {
    eyebrow: "CCNA 200-301 · 14일차",
    title: "출입 명부를 든 경비원, ACL",
    lede: "ACL은 인터페이스 앞에서 명부 1번 줄부터 패킷을 대조하는 경비원이다. 처음 맞는 줄이 이기고, 끝까지 없으면 숨은 deny any가 막는다.",
    figure: "/figures/acl-guard.jpg",
    mapAlt: "ACL 첫 일치, 표준과 확장, 와일드카드, ip access-group과 access-class 그림.",
    mapCaption: "표준은 출발지만 보고 목적지 가까이, 확장은 출발지 가까이. 인터페이스는 access-group, VTY는 access-class.",
    cards: [
      ["First match", "위에서 아래로. 맞으면 멈춘다."],
      ["Implicit deny", "맨 끝의 숨은 deny any."],
      ["Wildcard", "0은 검사, 1은 무시. /24는 0.0.0.255."],
    ],
    sections: [
      {
        id: "rules",
        title: "명부는 위에서 아래로",
        body: "패킷이 들어오거나 나갈 때 ACL은 첫 줄부터 본다. 맞는 줄의 permit 또는 deny를 바로 실행하고 아래는 보지 않는다. deny만 있으면 숨은 deny any 때문에 전부 막힌다. 그래서 끝에 permit이 필요하다. 인터페이스 하나에는 프로토콜마다 inbound 하나, outbound 하나만 붙인다.",
        bench: {
          hint: { ko: "규칙을 누른다", en: "Press a rule" },
          items: [
            { id: "first", label: { ko: "첫 일치", en: "First match" }, line: { ko: "맞는 줄을 만나면 그 줄만 실행한다.", en: "The first matching line wins. Later lines are not read." } },
            { id: "deny", label: { ko: "숨은 deny", en: "Implicit deny" }, line: { ko: "아무 줄에도 안 맞으면 버린다. permit any를 끝에 둔다.", en: "No match means drop. End with a permit if other traffic should pass." } },
            { id: "one", label: { ko: "방향마다 하나", en: "One per direction" }, line: { ko: "한 인터페이스, 한 프로토콜, 한 방향에 ACL 하나.", en: "One ACL per interface, per protocol, per direction." } },
          ],
        },
      },
      {
        id: "kinds",
        title: "표준은 목적지 가까이, 확장은 출발지 가까이",
        body: "표준 ACL 번호는 1–99와 1300–1999이고 출발지 IP만 본다. 너무 일찍 두면 다른 목적지까지 막히므로 목적지 가까이에 둔다. 확장 ACL은 100–199와 2000–2699이고 출발지, 목적지, 프로토콜, 포트를 본다. 필요 없는 트래픽을 일찍 버리려고 출발지 가까이에 둔다.",
        table: {
          head: ["구분", "표준", "확장"],
          rows: [
            ["번호", "1–99, 1300–1999", "100–199, 2000–2699"],
            ["검사", "출발지 IP", "출발지, 목적지, 프로토콜, 포트"],
            ["위치", "목적지 가까이", "출발지 가까이"],
            ["쓰는 곳", "VTY, NAT 대상", "웹 80/443, SSH 22, ping"],
          ],
        },
      },
      {
        id: "wild",
        title: "와일드카드, host, any",
        body: "와일드카드는 255.255.255.255에서 서브넷 마스크를 뺀 값이다. 0인 비트는 반드시 같아야 하고, 1인 비트는 달라도 된다. host 10.1.1.5는 10.1.1.5 0.0.0.0이고, any는 0.0.0.0 255.255.255.255다.",
        table: {
          head: ["마스크", "와일드카드", "뜻"],
          rows: [
            ["/24 255.255.255.0", "0.0.0.255", "앞 세 칸만 검사"],
            ["/26 255.255.255.192", "0.0.0.63", "마지막 칸 64개 주소"],
            ["host", "0.0.0.0", "주소 하나"],
            ["any", "255.255.255.255", "모든 주소"],
          ],
        },
        bench: {
          hint: { ko: "마스크를 누른다", en: "Press a mask" },
          items: [
            { id: "24", label: { ko: "/24", en: "/24" }, line: { ko: "와일드카드 0.0.0.255.", en: "Wildcard 0.0.0.255." } },
            { id: "26", label: { ko: "/26", en: "/26" }, line: { ko: "와일드카드 0.0.0.63.", en: "Wildcard 0.0.0.63." } },
            { id: "host", label: { ko: "host", en: "host" }, line: { ko: "host 10.1.1.5 = 10.1.1.5 0.0.0.0.", en: "host 10.1.1.5 means 10.1.1.5 0.0.0.0." } },
          ],
        },
      },
      {
        id: "cli",
        title: "이름 있는 ACL과 VTY",
        body: "인터페이스에 붙일 때는 ip access-group, VTY에 붙일 때는 access-class다. 확인은 show access-lists와 show ip interface다. 가까운 랩은 이름 있는 ACL과 VTY다.",
        commands: `R1(config)# ip access-list extended BLOCK_WEB
R1(config-ext-nacl)# deny tcp 192.168.10.0 0.0.0.255 host 10.1.1.50 eq 80
R1(config-ext-nacl)# permit ip any any
R1(config)# interface g0/0
R1(config-if)# ip access-group BLOCK_WEB in
R1(config)# access-list 10 permit host 192.168.99.5
R1(config)# line vty 0 15
R1(config-line)# access-class 10 in
R1# show access-lists
R1# show ip interface g0/0`,
      },
    ],
    trapTitle: "함정",
    trap: "첫 일치가 이긴다. deny만 있으면 전부 막힌다. 표준은 목적지 가까이, 확장은 출발지 가까이. 인터페이스는 ip access-group, VTY는 access-class.",
    quizTitle: "확인하고 닫기",
    quizBody: "카드와 12문제는 첫 일치, 숨은 deny, 표준과 확장 위치, 와일드카드, access-group과 access-class만 쓴다.",
  },
  day15: {
    eyebrow: "CCNA 200-301 · 15일차",
    title: "스위치 문의 세 자물쇠",
    lede: "포트 보안은 허락된 MAC만 받고, DHCP snooping은 가짜 주소 나눠 주는 서버를 막고, DAI는 가짜 ARP를 막는다. 802.1X는 신분증을 확인하기 전에는 문을 열지 않는다.",
    figure: "/figures/l2-security.jpg",
    mapAlt: "포트 보안 위반 모드, DHCP snooping trust, DAI, 802.1X supplicant authenticator RADIUS 그림.",
    mapCaption: "포트 보안 기본은 MAC 1개와 shutdown. snooping을 켜면 모든 포트가 untrusted. DAI는 binding table을 본다.",
    cards: [
      ["Port security", "Access 포트. 기본 MAC 1, 위반은 shutdown."],
      ["DHCP snooping", "기본 untrusted. 서버 쪽만 trust."],
      ["DAI · 802.1X", "DAI는 snooping 표가 필요. 802.1X는 RADIUS."],
    ],
    sections: [
      {
        id: "portsec",
        title: "포트 보안, 신분증 한 장",
        body: "빈 벽 포트에 다른 노트북을 꽂는 일을 막는다. 반드시 switchport mode access 다음에 켠다. 기본 허용 MAC은 1개, 기본 위반은 shutdown이라 포트가 err-disabled가 된다. restrict는 막고 로그와 카운터를 남기며 포트는 켜 둔다. protect는 조용히 버리고 로그도 카운터도 없다. sticky는 지금 MAC을 배우고, 재부팅 뒤에도 남기려면 copy run start가 필요하다.",
        table: {
          head: ["위반", "버림", "로그", "카운터", "포트"],
          rows: [
            ["shutdown 기본", "예", "예", "예", "err-disabled"],
            ["restrict", "예", "예", "예", "켜 둠"],
            ["protect", "예", "아니오", "아니오", "켜 둠"],
          ],
        },
        bench: {
          hint: { ko: "위반 모드를 누른다", en: "Press a violation mode" },
          items: [
            { id: "shut", label: { ko: "shutdown", en: "shutdown" }, line: { ko: "기본값. 포트를 err-disabled로 끈다.", en: "Default. The port goes err-disabled." } },
            { id: "restrict", label: { ko: "restrict", en: "restrict" }, line: { ko: "버리고, 로그와 카운터를 남기고, 포트는 유지.", en: "Drop, log, count, and keep the port up." } },
            { id: "protect", label: { ko: "protect", en: "protect" }, line: { ko: "조용히 버린다. 로그도 카운터도 없다.", en: "Drop quietly. No log and no counter." } },
          ],
        },
      },
      {
        id: "snoop",
        title: "가짜 DHCP와 가짜 ARP",
        body: "DHCP snooping을 켜면 모든 포트가 untrusted다. 진짜 서버나 라우터 쪽 업링크에만 ip dhcp snooping trust를 준다. untrusted 포트의 Offer와 Ack는 버리고, 정상 임대는 binding table에 적는다. DAI는 그 표를 보고 IP와 MAC이 맞는지 검사한다. DAI보다 DHCP snooping이 먼저다. 업링크에는 ip arp inspection trust도 준다. 스위치가 라우터처럼 DHCP relay를 하면 option 82 때문에 실패할 수 있어 no ip dhcp snooping information option을 쓴다.",
        bench: {
          hint: { ko: "스누핑 규칙을 누른다", en: "Press a snooping rule" },
          items: [
            { id: "untrust", label: { ko: "기본 untrusted", en: "Untrusted" }, line: { ko: "켜는 순간 모든 포트가 믿지 않는 포트다.", en: "The moment snooping is on, every port is untrusted." } },
            { id: "trust", label: { ko: "업링크 trust", en: "Uplink trust" }, line: { ko: "진짜 DHCP 서버 방향만 trust.", en: "Trust only the path toward the real DHCP server." } },
            { id: "dai", label: { ko: "DAI", en: "DAI" }, line: { ko: "binding table의 IP-MAC 짝이 다르면 버린다.", en: "DAI drops an ARP reply that does not match the binding table." } },
          ],
        },
      },
      {
        id: "dot1x",
        title: "802.1X, 세 사람",
        body: "PC는 supplicant, 스위치는 authenticator, RADIUS 서버는 authentication server다. 인증이 끝나기 전에는 포트가 사용자 트래픽을 넘기지 않는다. RADIUS 인증 포트는 UDP 1812다.",
      },
      {
        id: "cli",
        title: "스위치 보안 명령",
        body: "포트 보안은 access 모드가 먼저다. 업링크만 trust한다. 가까운 랩은 포트 보안과 스누핑이다.",
        commands: `SW1(config)# interface g0/1
SW1(config-if)# switchport mode access
SW1(config-if)# switchport port-security
SW1(config-if)# switchport port-security maximum 2
SW1(config-if)# switchport port-security mac-address sticky
SW1(config-if)# switchport port-security violation restrict
SW1(config)# ip dhcp snooping
SW1(config)# ip dhcp snooping vlan 10
SW1(config)# no ip dhcp snooping information option
SW1(config)# ip arp inspection vlan 10
SW1(config)# interface g0/3
SW1(config-if)# ip dhcp snooping trust
SW1(config-if)# ip arp inspection trust`,
      },
    ],
    trapTitle: "함정",
    trap: "포트 보안은 access 포트에서만 켠다. 기본 위반은 shutdown. sticky는 저장해야 남는다. snooping의 기본은 untrusted. DAI는 DHCP snooping 표가 필요하다.",
    quizTitle: "확인하고 닫기",
    quizBody: "카드와 12문제는 위반 모드, sticky 저장, trust 포트, DAI 전제, 802.1X 세 역할만 쓴다.",
  },
  day16: {
    eyebrow: "CCNA 200-301 · 16일차",
    title: "비밀 터널, 문지기, 와이파이 자물쇠",
    lede: "VPN은 공용 인터넷 위에 암호화된 길을 만든다. 방화벽은 세션을 기억하고, IPS는 길 한가운데서 공격을 버린다. WPA2는 AES와 CCMP, WPA3 Personal은 SAE다.",
    figure: "/figures/vpn-firewall.jpg",
    mapAlt: "사이트 간 VPN과 원격 접속 VPN, IDS와 IPS, WPA2 AES CCMP와 WPA3 SAE 그림.",
    mapCaption: "ESP는 암호화와 인증, AH는 인증만. IKE는 UDP 500. IDS는 알림, IPS는 차단.",
    cards: [
      ["VPN", "사이트 간은 라우터끼리. 원격 접속은 노트북 앱."],
      ["IPS", "inline에서 버린다. IDS는 복사본을 보고 알린다."],
      ["WPA2 / WPA3", "WPA2는 AES+CCMP. WPA3 Personal은 SAE와 PMF."],
    ],
    sections: [
      {
        id: "vpn",
        title: "VPN, 인터넷 위의 비밀 길",
        body: "사이트 간 VPN은 본사 라우터와 지사 라우터가 IPsec 터널을 유지한다. PC마다 앱을 깔 필요가 없다. 원격 접속 VPN은 노트북의 클라이언트, 예를 들어 Cisco Secure Client가 방화벽이나 VPN 게이트웨이로 붙는다. SSL/TLS는 TCP 443을 자주 쓴다. ESP는 암호화와 인증을 같이 하고, AH는 인증만 한다. 키를 맞추는 IKE는 UDP 500이다. GRE는 터널을 싸지만 그 자체로는 암호화하지 않아서, 비밀이 필요하면 GRE over IPsec을 쓴다.",
        table: {
          head: ["말", "하는 일", "외울 값"],
          rows: [
            ["ESP", "암호화와 인증", "실무에서 주로 씀"],
            ["AH", "인증만, 암호화 없음", "내용이 보일 수 있음"],
            ["IKE", "키 교환", "UDP 500"],
          ],
        },
        bench: {
          hint: { ko: "VPN 말을 누른다", en: "Press a VPN term" },
          items: [
            { id: "esp", label: { ko: "ESP", en: "ESP" }, line: { ko: "내용을 숨기고, 바뀌었는지도 확인한다.", en: "ESP encrypts and authenticates." } },
            { id: "ah", label: { ko: "AH", en: "AH" }, line: { ko: "인증만 한다. 암호화는 하지 않는다.", en: "AH authenticates only. It does not encrypt." } },
            { id: "ike", label: { ko: "IKE 500", en: "IKE 500" }, line: { ko: "양쪽이 키를 맞추는 대화. UDP 500.", en: "IKE negotiates keys on UDP 500." } },
          ],
        },
      },
      {
        id: "fw",
        title: "ACL, 상태 방화벽, IPS",
        body: "ACL은 stateless라 패킷 하나만 본다. 전통 방화벽은 stateful이라 나간 연결의 응답을 기억해서 들여보낸다. NGFW는 여기에 앱 식별, IPS, 악성코드 확인을 더한다. IDS는 트래픽 복사본을 옆에서 보고 경고만 한다. IPS는 경로 한가운데 inline에 서서 공격 패킷을 버린다.",
        bench: {
          hint: { ko: "감시 장치를 누른다", en: "Press a sensor" },
          items: [
            { id: "ids", label: { ko: "IDS", en: "IDS" }, line: { ko: "복사본을 보고 알린다. 패킷을 막지는 못한다.", en: "IDS watches a copy and alerts. It does not drop the packet." } },
            { id: "ips", label: { ko: "IPS", en: "IPS" }, line: { ko: "길 한가운데서 공격 패킷을 바로 버린다.", en: "IPS sits inline and drops the attack." } },
            { id: "ngfw", label: { ko: "NGFW", en: "NGFW" }, line: { ko: "세션을 기억하고 앱과 악성코드까지 본다.", en: "An NGFW remembers sessions and can identify apps and malware." } },
          ],
        },
      },
      {
        id: "wlan",
        title: "WPA2와 WPA3",
        body: "WEP는 RC4와 고정 키라 쓰지 않는다. WPA는 TKIP다. WPA2의 데이터 암호화는 AES, 무결성은 CCMP다. Personal은 미리 나눈 키와 4-way handshake, Enterprise는 802.1X와 RADIUS다. WPA3 Personal은 SAE로 오프라인 사전 공격을 어렵게 하고 PMF가 필수다. WPA3는 GCMP도 쓴다. 대칭키 AES는 같은 키로 잠그고 열어 빠르다. 비대칭키 RSA는 공개키와 개인키로 키를 나누고 서명한다.",
        table: {
          head: ["규격", "암호화", "Personal", "Enterprise"],
          rows: [
            ["WPA2", "AES + CCMP", "PSK", "802.1X / RADIUS"],
            ["WPA3", "AES, GCMP", "SAE + PMF", "802.1X, 192-bit"],
          ],
        },
      },
      {
        id: "cli",
        title: "오늘 확인할 명령",
        body: "VPN 터널 설정은 CCNA에서 읽기 위주다. 원격 관리 실습은 SSH 랩으로 이어 간다. show crypto isakmp sa와 show crypto ipsec sa는 터널이 올라왔는지 보는 읽기 명령이다.",
        commands: `R1# show crypto isakmp sa
R1# show crypto ipsec sa
R1# show ip ssh`,
      },
    ],
    trapTitle: "함정",
    trap: "AH는 암호화하지 않는다. IKE는 UDP 500. IDS는 알림, IPS는 차단. WPA2는 AES+CCMP이지 TKIP가 아니다. WPA3 Personal은 SAE와 PMF.",
    quizTitle: "확인하고 닫기",
    quizBody: "카드와 12문제는 VPN 두 종류, ESP와 AH, IKE 500, IDS와 IPS, WPA2와 WPA3만 쓴다.",
  },
  day17: {
    eyebrow: "CCNA 200-301 · 17일차",
    title: "관제탑이 있는 네트워크",
    lede: "전통 장비는 저마다 길을 계산한다. SDN은 그 계산을 컨트롤러 한곳에 모으고, 스위치는 시키는 대로 패킷만 빨리 보낸다.",
    figure: "/figures/sdn-planes.jpg",
    mapAlt: "전통 네트워크와 SDN, 데이터·컨트롤·관리 평면, northbound REST와 southbound NETCONF, underlay overlay fabric 그림.",
    mapCaption: "Northbound는 앱에서 컨트롤러로 REST. Southbound는 컨트롤러에서 장비로 NETCONF, RESTCONF, OpenFlow.",
    cards: [
      ["세 평면", "데이터는 전달, 컨트롤은 계산, 관리는 SSH·SNMP."],
      ["API 방향", "위는 REST, 아래는 장비 프로토콜."],
      ["Fabric", "Underlay 도로 위에 Overlay VXLAN."],
    ],
    sections: [
      {
        id: "planes",
        title: "데이터, 컨트롤, 관리",
        body: "데이터 평면은 패킷을 포트에서 포트로 보낸다. CEF의 FIB와 MAC 테이블, ACL 검사가 여기다. 컨트롤 평면은 길을 계산한다. OSPF, STP, ARP, 라우팅 테이블이 여기다. 관리 평면은 사람이 들어가 설정하고 로그를 본다. SSH, SNMP, Syslog, NETCONF가 여기다. 자동화는 이 관리 평면의 반복 작업을 줄인다.",
        table: {
          head: ["평면", "하는 일", "예"],
          rows: [
            ["Data", "패킷 전달", "CEF, MAC, ACL"],
            ["Control", "길 계산", "OSPF, STP, ARP"],
            ["Management", "설정과 감시", "SSH, SNMP, Syslog"],
          ],
        },
        bench: {
          hint: { ko: "평면을 누른다", en: "Press a plane" },
          items: [
            { id: "data", label: { ko: "Data", en: "Data" }, line: { ko: "택배 트럭. 패킷을 실제로 실어 나른다.", en: "The data plane forwards the packet." } },
            { id: "control", label: { ko: "Control", en: "Control" }, line: { ko: "내비게이션. OSPF가 길을 계산한다.", en: "The control plane learns the path. OSPF lives here." } },
            { id: "mgmt", label: { ko: "Management", en: "Management" }, line: { ko: "리모컨. SSH와 SNMP로 장비를 다룬다.", en: "The management plane is SSH, SNMP, and syslog." } },
          ],
        },
      },
      {
        id: "sdn",
        title: "컨트롤러의 위와 아래",
        body: "Northbound는 컨트롤러 위의 앱이 REST API로 부탁하는 방향이다. Southbound는 컨트롤러가 아래 장비에 명령을 내리는 방향이다. OpenFlow, NETCONF, RESTCONF, SSH, SNMP가 southbound 예다. 전통 네트워크는 컨트롤 평면이 장비마다 흩어져 있고, SDN은 컨트롤러에 모은다.",
        bench: {
          hint: { ko: "방향을 누른다", en: "Press a direction" },
          items: [
            { id: "nb", label: { ko: "Northbound", en: "Northbound" }, line: { ko: "앱 → 컨트롤러. REST API.", en: "Apps talk northbound to the controller with REST." } },
            { id: "sb", label: { ko: "Southbound", en: "Southbound" }, line: { ko: "컨트롤러 → 장비. NETCONF, RESTCONF, OpenFlow.", en: "The controller talks southbound with NETCONF, RESTCONF, or OpenFlow." } },
          ],
        },
      },
      {
        id: "fabric",
        title: "Catalyst Center와 SD-Access",
        body: "Cisco Catalyst Center는 예전 이름 DNA Center다. Underlay는 실제 케이블과 IP 연결이다. Overlay는 그 위의 가상 터널이고, 데이터는 VXLAN, 위치는 LISP가 맡는다. Fabric은 underlay와 overlay를 합친 전체이고, TrustSec의 SGT 태그로 그룹 정책을 붙인다.",
        table: {
          head: ["말", "역할", "예"],
          rows: [
            ["Underlay", "물리 IP 도로", "OSPF, IS-IS"],
            ["Overlay", "가상 터널", "VXLAN, LISP"],
            ["Fabric", "둘을 합친 망", "SGT 정책"],
          ],
        },
      },
      {
        id: "cli",
        title: "오늘 확인할 명령",
        body: "컨트롤러 화면이 없어도 장비의 평면은 show로 읽는다. 자동화 전에도 SSH로 상태를 확인하는 습관은 같다.",
        commands: `R1# show ip cef
R1# show ip route
R1# show running-config
R1# show ip ssh`,
      },
    ],
    trapTitle: "함정",
    trap: "Northbound는 REST, southbound는 장비 쪽이다. 방향을 바꾸면 틀린다. 데이터 평면은 전달, 컨트롤 평면은 계산이다. Overlay의 데이터 캡슐은 VXLAN이다.",
    quizTitle: "확인하고 닫기",
    quizBody: "카드와 12문제는 세 평면, northbound와 southbound, underlay·overlay·fabric만 쓴다.",
  },
  day18: {
    eyebrow: "CCNA 200-301 · 18일차",
    title: "부탁하는 말, JSON, 설정 도구",
    lede: "REST는 HTTP로 컨트롤러에게 부탁하는 방법이다. JSON은 중괄호 데이터다. Ansible과 Terraform은 장비에 프로그램을 심지 않고 설정을 민다.",
    figure: "/figures/rest-json.jpg",
    mapAlt: "REST 메서드와 상태 코드, JSON 예시, Ansible Terraform Puppet Chef 비교 그림.",
    mapCaption: "POST 생성, GET 조회, PUT 전체, PATCH 일부, DELETE 삭제. Ansible은 YAML과 SSH, Terraform은 HCL과 state.",
    cards: [
      ["CRUD", "POST, GET, PUT/PATCH, DELETE."],
      ["JSON", "큰따옴표 키, 중괄호 객체, 대괄호 배열."],
      ["도구", "Ansible·Terraform은 agentless push."],
    ],
    sections: [
      {
        id: "rest",
        title: "REST와 상태 코드",
        body: "REST는 이전 요청을 기억하지 않는 stateless 대화다. 인증은 사용자 이름과 비밀번호를 보내는 Basic, 로그인 뒤 받은 토큰을 보내는 Bearer, 미리 나눠 준 API key가 시험에 나온다. 401은 인증이 안 된 것이고, 403은 누군지는 알지만 권한이 없는 것이다.",
        table: {
          head: ["동작", "메서드", "성공 코드"],
          rows: [
            ["Create", "POST", "201 Created"],
            ["Read", "GET", "200 OK"],
            ["Update", "PUT 전체, PATCH 일부", "200 OK"],
            ["Delete", "DELETE", "200 또는 204"],
          ],
        },
        cards: [
          ["400", "요청 문장이 잘못됨"],
          ["401 / 403", "인증 실패 / 권한 없음"],
          ["404 / 500", "없음 / 서버 오류"],
        ],
        bench: {
          hint: { ko: "메서드를 누른다", en: "Press a method" },
          items: [
            { id: "post", label: { ko: "POST", en: "POST" }, line: { ko: "새로 만든다. 성공하면 201.", en: "POST creates. Success is often 201." } },
            { id: "get", label: { ko: "GET", en: "GET" }, line: { ko: "읽기만 한다. 성공하면 200.", en: "GET reads and does not change the object. Success is 200." } },
            { id: "patch", label: { ko: "PATCH", en: "PATCH" }, line: { ko: "일부만 고친다. 전체 교체는 PUT.", en: "PATCH changes part. PUT replaces the whole object." } },
          ],
        },
      },
      {
        id: "data",
        title: "JSON, YAML, XML",
        body: "JSON은 키와 문자열을 큰따옴표로 감싸고 쉼표로 나눈다. 객체는 { }, 배열은 [ ]다. YAML은 Ansible playbook이고 들여쓰기와 하이픈을 쓰며 --- 로 시작할 수 있다. XML은 <tag>값</tag>처럼 여닫는 태그가 쌍이다.",
        commands: `{
  "interface": "Gi0/1",
  "vlans": [10, 20]
}`,
        bench: {
          hint: { ko: "형식을 누른다", en: "Press a format" },
          items: [
            { id: "json", label: { ko: "JSON", en: "JSON" }, line: { ko: "중괄호와 큰따옴표. REST 응답에 가장 많이 나온다.", en: "Braces and double quotes. The usual REST payload." } },
            { id: "yaml", label: { ko: "YAML", en: "YAML" }, line: { ko: "들여쓰기. Ansible playbook.", en: "Indentation. Ansible playbooks." } },
            { id: "xml", label: { ko: "XML", en: "XML" }, line: { ko: "여는 태그와 닫는 태그.", en: "Opening and closing tags." } },
          ],
        },
      },
      {
        id: "tools",
        title: "Ansible, Terraform, Puppet, Chef",
        body: "Ansible은 agent가 없고, 컨트롤러가 YAML playbook을 SSH나 NETCONF로 밀어 넣는다. Terraform도 agent가 없고 HCL로 인프라를 만들며 terraform.tfstate에 현재 상태를 적는다. Puppet과 Chef는 기본적으로 장비의 agent가 서버에서 설정을 당겨 온다. Puppet은 TCP 8140, Chef 서버는 TCP 10002를 외운다.",
        table: {
          head: ["도구", "Agent", "방향", "파일"],
          rows: [
            ["Ansible", "없음", "Push", "YAML"],
            ["Terraform", "없음", "Push", "HCL, state"],
            ["Puppet", "있음", "Pull", "Manifest"],
            ["Chef", "있음", "Pull", "Recipe"],
          ],
        },
      },
      {
        id: "cli",
        title: "오늘 확인할 명령",
        body: "자동화 도구가 들어가기 전에도 장비는 SSH를 받아야 한다. REST를 열기 전에 로컬 계정과 SSH를 확인한다.",
        commands: `R1# show ip ssh
R1# show running-config | include username
R1# show privilege`,
      },
    ],
    trapTitle: "함정",
    trap: "GET은 읽기, POST는 생성. 401은 인증, 403은 권한. JSON 키는 큰따옴표. Ansible과 Terraform은 agentless push. Puppet과 Chef는 agent pull.",
    quizTitle: "확인하고 닫기",
    quizBody: "카드와 12문제는 CRUD 메서드, 상태 코드, JSON, Ansible과 Terraform만 쓴다.",
  },
  day19: {
    eyebrow: "CCNA 200-301 · 19일차",
    title: "여러 대의 컴퓨터, 빌린 피자, 고장 찾기",
    lede: "하이퍼바이저는 한 기계 위에 여러 컴퓨터를 올린다. 클라우드는 어디까지 업체가 맡는지로 IaaS, PaaS, SaaS를 나눈다. 장애는 show 명령으로 원인을 좁힌다.",
    figure: "/figures/cloud-ai.jpg",
    mapAlt: "Type 1과 Type 2 하이퍼바이저, 컨테이너, VRF, IaaS PaaS SaaS, 예측 AI와 생성 AI 그림.",
    mapCaption: "Type 1은 하드웨어 바로 위. 컨테이너는 호스트 OS를 같이 쓴다. VRF는 라우터 하나에 라우팅 테이블 여러 개.",
    cards: [
      ["가상화", "Type 1은 베어메탈, Type 2는 일반 OS 위."],
      ["클라우드", "IaaS는 OS부터, SaaS는 로그인만."],
      ["장애", "OSPF MTU, EtherChannel 모드, ip routing, NAT overload."],
    ],
    sections: [
      {
        id: "virt",
        title: "하이퍼바이저, 컨테이너, VRF",
        body: "Type 1 하이퍼바이저는 ESXi나 KVM처럼 하드웨어 위에 바로 설치한다. Type 2는 VirtualBox처럼 Windows나 Mac 위의 앱이다. 컨테이너는 하이퍼바이저처럼 손님 OS를 통째로 올리지 않고, 호스트 OS의 커널을 나눠 쓰며 앱만 가볍게 격리한다. VRF는 라우터 하나 안에 서로 다른 라우팅 테이블을 여러 개 둔다. 같은 IP가 다른 VRF에 있어도 길이 섞이지 않는다.",
        bench: {
          hint: { ko: "가상화를 누른다", en: "Press a virtualization type" },
          items: [
            { id: "t1", label: { ko: "Type 1", en: "Type 1" }, line: { ko: "하드웨어 바로 위. 데이터센터.", en: "Runs on the hardware. Common in data centers." } },
            { id: "t2", label: { ko: "Type 2", en: "Type 2" }, line: { ko: "일반 OS 위의 앱. 개인 실습.", en: "Runs as an app on a normal OS. Common for a laptop lab." } },
            { id: "ctr", label: { ko: "Container", en: "Container" }, line: { ko: "손님 OS 없이 호스트 커널을 같이 쓴다.", en: "Shares the host kernel. No full guest OS." } },
            { id: "vrf", label: { ko: "VRF", en: "VRF" }, line: { ko: "라우터 하나에 라우팅 테이블을 여러 개.", en: "Several routing tables inside one router." } },
          ],
        },
      },
      {
        id: "cloud",
        title: "IaaS, PaaS, SaaS",
        body: "IaaS는 서버, 저장, 네트워크, 가상화까지 업체가 맡고 사용자는 OS와 앱을 관리한다. EC2가 예다. PaaS는 OS와 실행 환경까지 업체가 맡고 사용자는 코드와 데이터를 올린다. SaaS는 소프트웨어까지 업체가 맡고 사용자는 로그인해서 쓴다. Webex와 Gmail이 예다.",
        table: {
          head: ["모델", "사용자가 관리", "예"],
          rows: [
            ["IaaS", "OS, 앱, 데이터", "AWS EC2"],
            ["PaaS", "앱과 데이터", "배포 플랫폼"],
            ["SaaS", "사용만", "Webex, Gmail"],
          ],
        },
      },
      {
        id: "ai",
        title: "예측 AI와 생성 AI",
        body: "예측 AI는 지난 로그로 장애 징후나 이상한 트래픽을 미리 찾는다. 생성 AI는 질문으로 설정 초안이나 요약을 만든다. 지도학습은 정답 라벨이 있는 데이터로 배우고, 비지도학습은 라벨 없이 정상과 다른 묶음을 찾는다.",
        bench: {
          hint: { ko: "AI 종류를 누른다", en: "Press an AI type" },
          items: [
            { id: "pred", label: { ko: "Predictive", en: "Predictive" }, line: { ko: "지난 기록으로 앞으로의 장애나 이상을 예측.", en: "Uses past logs to forecast a failure or an anomaly." } },
            { id: "gen", label: { ko: "Generative", en: "Generative" }, line: { ko: "질문으로 설정 초안이나 요약을 만든다.", en: "Drafts a config or a summary from a question." } },
            { id: "unsup", label: { ko: "Unsupervised", en: "Unsupervised" }, line: { ko: "라벨 없이 이상한 트래픽 묶음을 찾는다.", en: "Finds unusual groups without labeled answers." } },
          ],
        },
      },
      {
        id: "cli",
        title: "네 가지 고장",
        body: "OSPF가 EXSTART에 멈추면 MTU를 먼저 본다. EtherChannel은 양쪽 모드와 속도, 듀플렉스, native, 허용 VLAN을 본다. channel-group 번호는 양쪽이 달라도 된다. SVI가 안 되면 전역 ip routing과 그 VLAN의 up 포트를 본다. NAT가 안 되면 inside/outside, overload, ACL permit을 본다.",
        commands: `R1# show ip ospf interface
R1# show ip ospf neighbor
SW1# show etherchannel summary
SW1# show interfaces trunk
SW1# show ip route
R1# show ip nat statistics
R1# show ip nat translations`,
      },
    ],
    trapTitle: "함정",
    trap: "Type 1은 하드웨어 위, Type 2는 OS 위. 컨테이너는 손님 OS가 없다. EXSTART 정지는 MTU. channel-group 번호는 달라도 된다. PAT는 overload가 필요하다.",
    quizTitle: "확인하고 닫기",
    quizBody: "카드와 12문제는 하이퍼바이저, 컨테이너, VRF, 클라우드 모델, AI 종류, 네 가지 고장만 쓴다.",
  },
  day20: {
    eyebrow: "CCNA 200-301 · 20일차",
    title: "시험 랩에서 손이 먼저 기억하는 여덟 패턴",
    lede: "저장하지 않으면 점수가 날아갈 수 있다. 다음 문제로 가면 돌아오지 못한다. show로 확인한 뒤 저장한다.",
    figure: "/figures/cli-lab-patterns.jpg",
    mapAlt: "액세스와 음성 VLAN, 트렁크, LACP, RoAS, 플로팅과 IPv6, OSPF, PAT, SSH 패턴 그림.",
    mapCaption: "여덟 패턴의 명령은 그림과 같다. 플로팅 AD는 120, SSH 키는 modulus 2048.",
    cards: [
      ["저장", "copy running-config startup-config 또는 wr."],
      ["확인", "Tab과 ? 를 쓰고 show로 검증."],
      ["파일", "TFTP UDP 69, FTP TCP 20/21."],
    ],
    sections: [
      {
        id: "rules",
        title: "랩의 세 규칙",
        body: "설정이 끝나면 copy running-config startup-config를 친다. 철자가 헷갈리면 ? 를 친다. 다음 문제로 넘어가기 전에 show로 요구사항을 확인한다.",
        bench: {
          hint: { ko: "규칙을 누른다", en: "Press a lab rule" },
          items: [
            { id: "save", label: { ko: "저장", en: "Save" }, line: { ko: "copy running-config startup-config. wr도 같다.", en: "Save with copy running-config startup-config, or wr." } },
            { id: "help", label: { ko: "도움말", en: "Help" }, line: { ko: "Tab으로 채우고 ?로 다음 단어를 본다.", en: "Tab completes. ? lists the next word." } },
            { id: "show", label: { ko: "확인", en: "Verify" }, line: { ko: "넘어가기 전에 show로 본다. 뒤로 가기는 없다.", en: "Verify with show before leaving. There is no way back." } },
          ],
        },
      },
      {
        id: "switch",
        title: "스위칭 패턴 1–4",
        body: "액세스 포트는 데이터 VLAN과 음성 VLAN을 같이 줄 수 있다. PortFast와 BPDU Guard는 액세스에만 둔다. 트렁크는 native와 허용 VLAN을 맞추고, 허용 목록을 더할 때는 add를 쓴다. LACP는 active와 passive가 묶이고, 트렁크 설정은 물리 포트가 아니라 port-channel에 한다. RoAS는 물리 포트를 no shutdown하고 서브인터페이스에 encapsulation dot1q를 먼저 넣는다.",
        commands: `interface g0/1
 switchport mode access
 switchport access vlan 10
 switchport voice vlan 100
 spanning-tree portfast
 spanning-tree bpduguard enable
interface g0/24
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,99
interface range g0/1 - 2
 channel-group 1 mode active
interface port-channel 1
 switchport mode trunk`,
      },
      {
        id: "route",
        title: "라우팅과 보안 패턴 5–8",
        body: "OSPF 백업 정적 경로는 AD 120이다. IPv6에서 다음 홉이 FE80이면 출구 인터페이스를 같이 적는다. OSPF는 router-id, passive-interface, 필요하면 default-information originate를 쓴다. PAT는 overload가 빠지면 안 된다. SSH는 도메인, RSA 2048, version 2, login local, transport input ssh다.",
        commands: `ip route 172.16.20.0 255.255.255.0 10.1.1.2 120
ipv6 unicast-routing
ipv6 route 2001:DB8:20::/64 g0/0 FE80::2
ip nat inside source list 1 interface g0/1 overload
crypto key generate rsa modulus 2048
ip ssh version 2
line vty 0 15
 transport input ssh
 login local`,
      },
      {
        id: "cli",
        title: "TFTP와 FTP",
        body: "설정을 파일 서버에 복사할 때 TFTP는 UDP 69이고 인증이 없다. FTP는 제어 TCP 21, 데이터 TCP 20이고 사용자 이름이 있다. copy running-config tftp와 copy tftp startup-config가 시험 문장에 나온다. 가까운 랩은 음성 VLAN과 IPv6 정적 경로다.",
        commands: `R1# copy running-config tftp
R1# copy tftp startup-config
R1# copy running-config ftp`,
        cards: [
          ["TFTP", "UDP 69. 단순하고 인증 없음."],
          ["FTP", "TCP 21 제어, TCP 20 데이터. 로그인 있음."],
        ],
      },
    ],
    trapTitle: "함정",
    trap: "저장을 빼먹지 않는다. 트렁크 VLAN 추가에는 add. IPv6 link-local 다음 홉에는 출구 인터페이스. PAT에는 overload. TFTP는 UDP 69.",
    quizTitle: "확인하고 닫기",
    quizBody: "카드와 12문제는 저장, 여덟 패턴의 핵심 명령, TFTP 69와 FTP 20/21만 쓴다.",
  },
  day21: {
    eyebrow: "CCNA 200-301 · 21일차",
    title: "시험장 들어가기 전 마지막 숫자",
    lede: "오늘은 새 단원이 아니다. 포트, AD, 멀티캐스트, 타이머, 서브넷 호스트 수, 자주 틀린 함정을 한 장으로 다시 말한다.",
    figure: "/figures/exam-cheatsheet.jpg",
    mapAlt: "SSH 22, DNS 53, DHCP 67/68, NTP 123, SNMP 161/162, Syslog 514, RADIUS 1812, CAPWAP 5246/5247, AD, 타이머, 서브넷 호스트 그림.",
    mapCaption: "그림에 없는 숫자도 아래 표에 있다. TACACS+ 49, HSRP 1985, TFTP 69, FTP 20/21.",
    cards: [
      ["포트", "SSH 22, RADIUS 1812/1813, TACACS+ 49."],
      ["AD", "Connected 0, Static 1, OSPF 110, RIP 120."],
      ["함정", "LPM이 AD보다 먼저. /23 호스트는 510."],
    ],
    sections: [
      {
        id: "ports",
        title: "포트 번호",
        body: "포트는 시험이 숫자로 묻는다. 그림의 여덟 개에 더해 FTP, Telnet, TACACS+, HSRP, TFTP를 같이 외운다.",
        table: {
          head: ["포트", "프로토콜", "포트", "프로토콜"],
          rows: [
            ["TCP 20/21", "FTP 데이터/제어", "UDP 67/68", "DHCP 서버/클라"],
            ["TCP 22", "SSH", "UDP 69", "TFTP"],
            ["TCP 23", "Telnet", "TCP 49", "TACACS+"],
            ["UDP/TCP 53", "DNS", "TCP 80 / 443", "HTTP / HTTPS"],
            ["UDP 123", "NTP", "UDP 161/162", "SNMP GET / TRAP"],
            ["UDP 514", "Syslog", "UDP 1812/1813", "RADIUS"],
            ["UDP 1985", "HSRP", "UDP 5246/5247", "CAPWAP 제어/데이터"],
          ],
        },
        bench: {
          hint: { ko: "포트를 누른다", en: "Press a port" },
          items: [
            { id: "ssh", label: { ko: "SSH 22", en: "SSH 22" }, line: { ko: "암호화된 원격 접속. Telnet은 23.", en: "Encrypted remote access. Telnet is 23." } },
            { id: "rad", label: { ko: "RADIUS 1812", en: "RADIUS 1812" }, line: { ko: "인증과 인가 1812, 계정 1813.", en: "Authentication and authorization 1812, accounting 1813." } },
            { id: "tac", label: { ko: "TACACS+ 49", en: "TACACS+ 49" }, line: { ko: "TCP 49. 패킷 전체를 암호화.", en: "TCP 49. The whole packet is encrypted." } },
          ],
        },
      },
      {
        id: "numbers",
        title: "AD, 멀티캐스트, 타이머",
        body: "AD는 작을수록 먼저다. 그래도 가장 긴 프리픽스가 AD보다 앞선다. OSPF 라우터는 224.0.0.5, DR/BDR은 224.0.0.6이다. STP 802.1D 간접 장애는 50초다.",
        table: {
          head: ["항목", "외울 값"],
          rows: [
            ["AD", "Connected 0, Static 1, eBGP 20, EIGRP 90, OSPF 110, RIP 120, iBGP 200"],
            ["멀티캐스트", "OSPF 224.0.0.5/6, EIGRP .10, RIPv2 .9, HSRPv1 .2, HSRPv2 .102, VRRP .18"],
            ["타이머", "OSPF 10/40, HSRP 3/10, CDP 60/180, LLDP 30/120, MAC 300"],
            ["STP cost", "10M 100, 100M 19, 1G 4, 10G 2"],
          ],
        },
      },
      {
        id: "subnet",
        title: "서브넷 호스트 수",
        body: "유효 호스트는 주소 수에서 네트워크와 브로드캐스트를 뺀 값이다. /24는 254, /25는 126, /26은 62, /30은 2다. /23은 510이다.",
        table: {
          head: ["CIDR", "블록", "유효 호스트"],
          rows: [
            ["/23", "512", "510"],
            ["/24", "256", "254"],
            ["/25", "128", "126"],
            ["/26", "64", "62"],
            ["/30", "4", "2"],
          ],
        },
        bench: {
          hint: { ko: "프리픽스를 누른다", en: "Press a prefix" },
          items: [
            { id: "23", label: { ko: "/23", en: "/23" }, line: { ko: "유효 호스트 510. 500대가 필요하면 /23.", en: "510 usable hosts. 500 hosts fit in a /23." } },
            { id: "26", label: { ko: "/26", en: "/26" }, line: { ko: "블록 64, 유효 호스트 62.", en: "Block of 64, 62 usable hosts." } },
            { id: "30", label: { ko: "/30", en: "/30" }, line: { ko: "점대점. 유효 호스트 2.", en: "Point-to-point. 2 usable hosts." } },
          ],
        },
      },
      {
        id: "cli",
        title: "마지막 함정",
        body: "물리 L3 포트는 no switchport 다음에 IP. SVI 라우팅은 ip routing. EtherChannel 번호와 OSPF process ID는 양쪽이 달라도 된다. 트렁크 VLAN 추가에는 add. Root Guard는 root-inconsistent, BPDU Guard는 err-disabled. WPA2는 AES+CCMP. CAPWAP control은 DTLS 기본, data는 기본 꺼짐. Stratum 16은 실패. Shaping은 버퍼, Policing은 폐기.",
        commands: `show ip interface brief
show ip route
show ip ospf neighbor
show etherchannel summary
show interfaces trunk
show port-security interface g0/1`,
      },
    ],
    trapTitle: "함정",
    trap: "가장 긴 프리픽스가 AD보다 먼저다. Floating에 AD 255를 쓰지 않는다. /23의 유효 호스트는 510이다. IPv6 :: 는 한 번만 쓴다.",
    quizTitle: "확인하고 닫기",
    quizBody: "카드와 12문제는 포트, AD, 타이머, 서브넷 호스트, 마지막 함정만 쓴다.",
  },
};

const en: Record<LateDay, LateCopy> = {
  day13: {
    ...ko.day13,
    eyebrow: "CCNA 200-301 · Day 13",
    title: "Diary lock, postcard and safe, central guard desk",
    lede: "IP services ended yesterday. Today starts Security Fundamentals, about 15% of the exam. Keep secrets, check that nothing changed, stay available, and enter devices with SSH and AAA.",
    mapAlt: "CIA promises, Telnet TCP 23 versus SSH TCP 22, TACACS+ TCP 49 and RADIUS UDP 1812/1813.",
    mapCaption: "Telnet is the postcard on port 23. SSH is the safe on port 22. TACACS+ locks the whole packet. RADIUS locks only the password.",
    cards: [
      ["CIA", "Confidentiality, integrity, availability."],
      ["SSH", "TCP 22, encrypted. Telnet TCP 23 is clear text."],
      ["AAA", "Who, what they may do, and what they did."],
    ],
    sections: [
      {
        id: "cia",
        title: "CIA, three promises for the diary",
        body: "Confidentiality means only authorized people can read it. SSH, AES, and VPN are that lock. Integrity means a stamp checks that nobody changed the words on the way. SHA-256 is that stamp. Availability means the service is up when you need it. HSRP and DDoS defense belong here.",
        table: {
          head: ["Word", "Plain meaning", "Example"],
          rows: [
            ["Vulnerability", "A back door that will not lock", "A weakness"],
            ["Threat", "A thief watching the empty house", "A danger that has not entered yet"],
            ["Exploit", "The act of opening that door", "Using the weakness"],
            ["Phishing", "A fake letter that asks for a password", "Smishing is SMS, vishing is voice, spear phishing targets one person"],
            ["MitM", "Reading or changing the note in the middle", "ARP spoofing"],
            ["DoS / DDoS", "Fake customers blocking the shop", "A botnet is the zombie army. Availability is hurt"],
          ],
        },
        cards: [
          ["Virus / Worm / Trojan", "A virus needs a person to open the file. A worm crosses the network by itself. A Trojan looks friendly and opens a back door. Ransomware locks files and asks for money."],
          ["Password attacks", "A dictionary attack tries known words. A brute-force attack tries every combination."],
        ],
        bench: ko.day13.sections[0].bench,
      },
      {
        id: "ssh",
        title: "Telnet postcard and SSH safe",
        body: "Telnet uses TCP 23 and shows the password in clear text. SSH uses TCP 22 and encrypts the whole session. Use SSH version 2. enable password is clear text. enable secret is hashed, and secret wins when both are set. service password-encryption hides console and VTY passwords with weak Type 7.",
        table: {
          head: ["Item", "Telnet", "SSH"],
          rows: [
            ["Port", "TCP 23", "TCP 22"],
            ["Content", "Clear text", "Encrypted"],
            ["Version", "Do not use", "Version 2"],
          ],
        },
        bench: ko.day13.sections[1].bench,
      },
      {
        id: "aaa",
        title: "AAA, the central guard desk",
        body: "Two hundred routers should not each keep a separate password list. Authentication asks who you are. Authorization asks what you may do. Accounting records what you did. aaa new-model turns AAA on. Put local at the end so a dead server does not lock you out.",
        table: {
          head: ["Item", "TACACS+", "RADIUS"],
          rows: [
            ["Owner", "Cisco", "Open standard, IETF"],
            ["Port", "TCP 49", "UDP 1812 auth, 1813 accounting. Legacy 1645/1646"],
            ["Encryption", "Entire packet", "Password only"],
            ["AAA", "Separated. Per-command control", "Authentication and authorization combined"],
            ["Used for", "Device admin CLI", "Wi-Fi 802.1X and VPN users"],
          ],
        },
        commands: ko.day13.sections[2].commands,
        bench: ko.day13.sections[2].bench,
      },
      {
        id: "policy",
        title: "Locked doors and password rules",
        body: "A security program uses three habits together. Awareness means spotting a fake email or an unknown USB stick. Training repeats the rule that a password is not shared. Physical access control is the server-room door, a badge, and a locked rack. A password policy sets length, upper case, digits, symbols, expiry, and no reuse of an old password. When a password is not enough, the exam names MFA, certificates, and biometrics. MFA asks for two different proofs, such as a password you know and a phone you have. Device doors belong on the same list. The console is a direct cable. Telnet TCP 23 and HTTP TCP 80 are clear text. SSH TCP 22 and HTTPS TCP 443 are encrypted. Cloud management uses a controller screen.",
        table: {
          head: ["Word", "Plain meaning", "Example"],
          rows: [
            ["Awareness", "Spot the fake", "Report a phishing email"],
            ["Training", "Practice the rule", "Do not share a password"],
            ["Physical access", "Keep people off the gear", "Server-room door, badge, locked rack"],
            ["MFA", "Two different proofs", "Password and a phone code"],
            ["Certificate / biometric", "A check other than a password", "A certificate or a fingerprint"],
          ],
        },
        bench: ko.day13.sections.find((section) => section.id === "policy")?.bench,
      },
      {
        id: "cli",
        title: "Five SSH steps",
        body: "hostname and ip domain-name must exist before the RSA key. SSH v2 needs at least 768 bits. Exam and practice use 1024 or 2048. VTY lines allow SSH only and use login local. The closest lab is SSH remote access.",
        commands: sshCli,
        cards: [
          ["enable secret", "Stored as a hash. It wins over enable password."],
          ["service password-encryption", "Type 7. Weak, so important accounts use secret."],
          ["transport input ssh", "Blocks Telnet and accepts SSH only."],
          ["group tacacs+ local", "If the server is down, the local account still works."],
        ],
      },
      {
        id: "watch",
        title: "Today's lessons",
        body: "Watch the matching lessons once more after the figures.",
        links: [
          { href: "https://www.youtube.com/watch?v=J7Lg9QUWSkQ", label: "Security basics and CIA" },
          { href: "https://www.youtube.com/watch?v=E1vKnZK4jZs", label: "Spoofing, DoS, and MitM" },
          { href: "https://www.youtube.com/watch?v=ZcF3hwCl9xI", label: "Malware" },
          { href: "https://www.youtube.com/watch?v=rZwCGIqvyz0", label: "SSH lab" },
          { href: "https://www.youtube.com/watch?v=8y89brpZL2I", label: "AAA theory" },
          { href: "https://www.youtube.com/watch?v=31JSEgCkQHY", label: "AAA lab" },
        ],
      },
    ],
    trapTitle: "Trap",
    trap: "Telnet 23 and HTTP 80 are clear text. SSH 22 and HTTPS 443 are encrypted. enable secret wins over enable password. Type 7 is weak. MFA needs two different proofs. TACACS+ is TCP 49 and encrypts the whole packet. RADIUS is UDP 1812/1813 and encrypts only the password. After aaa new-model, keep a local backup.",
    quizTitle: "Check it and close",
    quizBody: "Cards and twelve questions use CIA, attack names, SSH 22, enable secret, MFA, and TACACS+ versus RADIUS.",
    reviewTitle: "Mock-exam miss review",
    reviewBody: "Ten lines collect the misses. The five English items come from those lines. Solve them on screen; they stay off the printout.",
    reviewPrintNote: "This section is for screen study. Printing leaves it out.",
  },
  day14: {
    ...ko.day14,
    eyebrow: "CCNA 200-301 · Day 14",
    title: "The door guard with the guest list",
    lede: "An ACL is a guard who reads the list from the top. The first match wins. If nothing matches, a hidden deny any drops the packet.",
    mapAlt: "ACL first match, standard versus extended, wildcard, ip access-group and access-class.",
    mapCaption: "Standard checks only the source and sits near the destination. Extended sits near the source. Interfaces use access-group. VTY uses access-class.",
    cards: [
      ["First match", "Top to bottom. The first hit stops the search."],
      ["Implicit deny", "A hidden deny any at the end."],
      ["Wildcard", "0 means check, 1 means ignore. /24 is 0.0.0.255."],
    ],
    sections: [
      {
        id: "rules",
        title: "The list is read from the top",
        body: "When a packet enters or leaves, the ACL starts at line 1. The first match runs permit or deny, and later lines are ignored. A list of only deny lines drops everything because of the hidden deny any. One interface can hold one ACL per protocol per direction.",
        bench: ko.day14.sections[0].bench,
      },
      {
        id: "kinds",
        title: "Standard near the destination, extended near the source",
        body: "Standard ACL numbers are 1–99 and 1300–1999, and they check only the source IP. Place them near the destination so they do not block other destinations too early. Extended ACLs are 100–199 and 2000–2699. They check source, destination, protocol, and port, and they sit near the source.",
        table: {
          head: ["Item", "Standard", "Extended"],
          rows: [
            ["Numbers", "1–99, 1300–1999", "100–199, 2000–2699"],
            ["Checks", "Source IP", "Source, destination, protocol, port"],
            ["Place", "Near the destination", "Near the source"],
            ["Use", "VTY and NAT", "Web 80/443, SSH 22, ping"],
          ],
        },
      },
      {
        id: "wild",
        title: "Wildcard, host, and any",
        body: "A wildcard is 255.255.255.255 minus the subnet mask. A 0 bit must match. A 1 bit may differ. host 10.1.1.5 means 10.1.1.5 0.0.0.0. any means 0.0.0.0 255.255.255.255.",
        table: {
          head: ["Mask", "Wildcard", "Meaning"],
          rows: [
            ["/24 255.255.255.0", "0.0.0.255", "Check the first three octets"],
            ["/26 255.255.255.192", "0.0.0.63", "A block of 64 addresses"],
            ["host", "0.0.0.0", "One address"],
            ["any", "255.255.255.255", "Every address"],
          ],
        },
        bench: ko.day14.sections[2].bench,
      },
      {
        id: "cli",
        title: "Named ACL and VTY",
        body: "An interface uses ip access-group. A VTY line uses access-class. Check with show access-lists and show ip interface. The closest lab is the named ACL and VTY lab.",
        commands: ko.day14.sections[3].commands,
      },
    ],
    trapTitle: "Trap",
    trap: "The first match wins. Deny-only lists drop everything. Standard sits near the destination. Extended sits near the source. Interfaces use ip access-group. VTY uses access-class.",
    quizTitle: "Check it and close",
    quizBody: "Cards and twelve questions use first match, implicit deny, ACL placement, wildcards, access-group, and access-class.",
  },
  day15: {
    ...ko.day15,
    eyebrow: "CCNA 200-301 · Day 15",
    title: "Three locks on the switch door",
    lede: "Port security admits only allowed MAC addresses. DHCP snooping blocks a fake address server. DAI blocks fake ARP. 802.1X keeps the door shut until the badge is checked.",
    mapAlt: "Port-security violation modes, DHCP snooping trust, DAI, and 802.1X supplicant, authenticator, and RADIUS.",
    mapCaption: "Port security defaults to one MAC and shutdown. Snooping makes every port untrusted. DAI reads the binding table.",
    cards: [
      ["Port security", "Access port. Default one MAC, violation shutdown."],
      ["DHCP snooping", "Untrusted by default. Trust only the server side."],
      ["DAI and 802.1X", "DAI needs the snooping table. 802.1X uses RADIUS."],
    ],
    sections: [
      {
        id: "portsec",
        title: "Port security, one badge",
        body: "This stops a stranger from plugging into an empty wall port. Turn it on only after switchport mode access. The default is one MAC and violation shutdown, which puts the port in err-disabled. Restrict drops, logs, counts, and leaves the port up. Protect drops quietly with no log and no counter. Sticky learns the current MAC. Save with copy run start or the learned address disappears after a reload.",
        table: {
          head: ["Violation", "Drop", "Log", "Counter", "Port"],
          rows: [
            ["shutdown, default", "Yes", "Yes", "Yes", "err-disabled"],
            ["restrict", "Yes", "Yes", "Yes", "Stays up"],
            ["protect", "Yes", "No", "No", "Stays up"],
          ],
        },
        bench: ko.day15.sections[0].bench,
      },
      {
        id: "snoop",
        title: "Fake DHCP and fake ARP",
        body: "When DHCP snooping is enabled, every port is untrusted. Trust only the uplink toward the real server or router. Offers and acknowledgements from an untrusted port are dropped, and a good lease is written in the binding table. DAI checks that table. DHCP snooping must be on before DAI can do that check. Trust the uplink with ip arp inspection trust as well. If the switch relays DHCP, option 82 can break the lease, so no ip dhcp snooping information option turns that insertion off.",
        bench: ko.day15.sections[1].bench,
      },
      {
        id: "dot1x",
        title: "802.1X, three roles",
        body: "The PC is the supplicant, the switch is the authenticator, and the RADIUS server is the authentication server. User traffic stays blocked until authentication succeeds. RADIUS authentication uses UDP 1812.",
      },
      {
        id: "cli",
        title: "Switch security commands",
        body: "Port security needs access mode first. Trust only the uplink. The closest lab is port security and snooping.",
        commands: ko.day15.sections[3].commands,
      },
    ],
    trapTitle: "Trap",
    trap: "Port security belongs on an access port. The default violation is shutdown. Sticky survives a reload only after a save. Snooping defaults to untrusted. DAI needs DHCP snooping.",
    quizTitle: "Check it and close",
    quizBody: "Cards and twelve questions use violation modes, sticky save, trust ports, the DAI requirement, and the three 802.1X roles.",
  },
  day16: {
    ...ko.day16,
    eyebrow: "CCNA 200-301 · Day 16",
    title: "Secret tunnel, gatekeeper, Wi-Fi lock",
    lede: "A VPN builds an encrypted path across the public internet. A firewall remembers sessions. An IPS drops an attack in the middle of the path. WPA2 is AES and CCMP. WPA3 Personal is SAE.",
    mapAlt: "Site-to-site and remote-access VPN, IDS versus IPS, WPA2 AES CCMP and WPA3 SAE.",
    mapCaption: "ESP encrypts and authenticates. AH authenticates only. IKE uses UDP 500. IDS alerts. IPS drops.",
    cards: [
      ["VPN", "Site-to-site joins routers. Remote access uses a laptop client."],
      ["IPS", "Inline drop. IDS watches a copy and alerts."],
      ["WPA2 / WPA3", "WPA2 is AES+CCMP. WPA3 Personal is SAE and PMF."],
    ],
    sections: [
      {
        id: "vpn",
        title: "VPN, a secret path on the internet",
        body: "A site-to-site VPN keeps an IPsec tunnel between the headquarters router and the branch router. Each PC does not need an app. A remote-access VPN uses a client such as Cisco Secure Client to reach a firewall or VPN gateway, often with SSL/TLS on TCP 443. ESP encrypts and authenticates. AH authenticates only. IKE exchanges keys on UDP 500. GRE wraps a tunnel but does not encrypt, so a secret path uses GRE over IPsec.",
        table: {
          head: ["Term", "Job", "Memorize"],
          rows: [
            ["ESP", "Encryption and authentication", "The usual choice"],
            ["AH", "Authentication only", "No encryption"],
            ["IKE", "Key exchange", "UDP 500"],
          ],
        },
        bench: ko.day16.sections[0].bench,
      },
      {
        id: "fw",
        title: "ACL, stateful firewall, and IPS",
        body: "An ACL is stateless and looks at one packet. A classic firewall is stateful and remembers a session so the reply can return. An NGFW adds application identity, IPS, and malware checks. An IDS watches a copy out of band and only alerts. An IPS sits inline and drops the attack packet.",
        bench: ko.day16.sections[1].bench,
      },
      {
        id: "wlan",
        title: "WPA2 and WPA3",
        body: "WEP used RC4 and a fixed key, so it is retired. WPA used TKIP. WPA2 encrypts data with AES and checks integrity with CCMP. Personal uses a pre-shared key and a 4-way handshake. Enterprise uses 802.1X and RADIUS. WPA3 Personal uses SAE to resist offline dictionary attacks, and PMF is required. WPA3 also uses GCMP. Symmetric AES uses one key and is fast. Asymmetric RSA uses a public key and a private key for exchange and signatures.",
        table: {
          head: ["Standard", "Encryption", "Personal", "Enterprise"],
          rows: [
            ["WPA2", "AES + CCMP", "PSK", "802.1X / RADIUS"],
            ["WPA3", "AES, GCMP", "SAE + PMF", "802.1X, 192-bit"],
          ],
        },
      },
      {
        id: "cli",
        title: "Commands to read today",
        body: "CCNA mostly asks you to read VPN behavior. Remote management practice continues in the SSH lab. show crypto isakmp sa and show crypto ipsec sa show whether a tunnel is up.",
        commands: ko.day16.sections[3].commands,
      },
    ],
    trapTitle: "Trap",
    trap: "AH does not encrypt. IKE is UDP 500. IDS alerts and IPS drops. WPA2 is AES+CCMP, not TKIP. WPA3 Personal is SAE and PMF.",
    quizTitle: "Check it and close",
    quizBody: "Cards and twelve questions use the two VPN types, ESP and AH, IKE 500, IDS versus IPS, and WPA2 versus WPA3.",
  },
  day17: {
    ...ko.day17,
    eyebrow: "CCNA 200-301 · Day 17",
    title: "A network with a control tower",
    lede: "A traditional device calculates its own path. SDN moves that calculation to one controller. The switches only forward what the controller decides.",
    mapAlt: "Traditional network versus SDN, data control and management planes, northbound REST and southbound NETCONF, underlay overlay and fabric.",
    mapCaption: "Northbound is REST from the app to the controller. Southbound is NETCONF, RESTCONF, or OpenFlow from the controller to the device.",
    cards: [
      ["Three planes", "Data forwards, control calculates, management uses SSH and SNMP."],
      ["API direction", "North is REST. South is the device protocol."],
      ["Fabric", "Overlay VXLAN rides on the underlay road."],
    ],
    sections: [
      {
        id: "planes",
        title: "Data, control, and management",
        body: "The data plane moves packets from port to port. CEF, the MAC table, and ACL checks live here. The control plane calculates the path. OSPF, STP, ARP, and the routing table live here. The management plane is how a person configures the device and reads logs. SSH, SNMP, syslog, and NETCONF live here. Automation removes repeated management-plane work.",
        table: {
          head: ["Plane", "Job", "Example"],
          rows: [
            ["Data", "Forward packets", "CEF, MAC, ACL"],
            ["Control", "Calculate paths", "OSPF, STP, ARP"],
            ["Management", "Configure and watch", "SSH, SNMP, syslog"],
          ],
        },
        bench: ko.day17.sections[0].bench,
      },
      {
        id: "sdn",
        title: "Above and below the controller",
        body: "Northbound is the app above the controller, usually a REST API. Southbound is the controller talking down to switches and routers. OpenFlow, NETCONF, RESTCONF, SSH, and SNMP are southbound examples. Traditional control planes are distributed. SDN centralizes the control plane on the controller.",
        bench: ko.day17.sections[1].bench,
      },
      {
        id: "fabric",
        title: "Catalyst Center and SD-Access",
        body: "Cisco Catalyst Center is the new name for DNA Center. The underlay is the real cabling and IP reachability. The overlay is the virtual tunnel on top: VXLAN carries data and LISP tracks location. The fabric is underlay plus overlay, and TrustSec SGT tags carry group policy.",
        table: {
          head: ["Term", "Role", "Example"],
          rows: [
            ["Underlay", "Physical IP road", "OSPF, IS-IS"],
            ["Overlay", "Virtual tunnel", "VXLAN, LISP"],
            ["Fabric", "Both together", "SGT policy"],
          ],
        },
      },
      {
        id: "cli",
        title: "Commands to read today",
        body: "Even without the controller screen, show commands still read each plane. SSH remains the way you check a device before automation.",
        commands: ko.day17.sections[3].commands,
      },
    ],
    trapTitle: "Trap",
    trap: "Northbound is REST. Southbound faces the devices. The data plane forwards. The control plane calculates. Overlay data encapsulation is VXLAN.",
    quizTitle: "Check it and close",
    quizBody: "Cards and twelve questions use the three planes, northbound versus southbound, and underlay, overlay, and fabric.",
  },
  day18: {
    ...ko.day18,
    eyebrow: "CCNA 200-301 · Day 18",
    title: "How to ask, JSON, and config tools",
    lede: "REST asks a controller with HTTP. JSON is data in braces. Ansible and Terraform push config without installing an agent on the device.",
    mapAlt: "REST methods and status codes, a JSON example, and Ansible Terraform Puppet Chef.",
    mapCaption: "POST creates, GET reads, PUT replaces, PATCH changes part, DELETE removes. Ansible uses YAML and SSH. Terraform uses HCL and a state file.",
    cards: [
      ["CRUD", "POST, GET, PUT/PATCH, DELETE."],
      ["JSON", "Quoted keys, braces for objects, brackets for arrays."],
      ["Tools", "Ansible and Terraform are agentless push."],
    ],
    sections: [
      {
        id: "rest",
        title: "REST and status codes",
        body: "REST is stateless: the server does not remember the previous request. Exam authentication types are Basic, which sends a username and password, Bearer, which sends a token, and an API key. 401 means authentication failed. 403 means the user is known but not allowed.",
        table: {
          head: ["Action", "Method", "Success"],
          rows: [
            ["Create", "POST", "201 Created"],
            ["Read", "GET", "200 OK"],
            ["Update", "PUT whole, PATCH part", "200 OK"],
            ["Delete", "DELETE", "200 or 204"],
          ],
        },
        cards: [
          ["400", "The request syntax is wrong"],
          ["401 / 403", "Not authenticated / not allowed"],
          ["404 / 500", "Missing / server error"],
        ],
        bench: ko.day18.sections[0].bench,
      },
      {
        id: "data",
        title: "JSON, YAML, and XML",
        body: "JSON quotes keys and strings and separates items with commas. Objects use { } and arrays use [ ]. YAML is the Ansible playbook format, with indentation and hyphens, and it may start with ---. XML pairs an opening tag with a closing tag.",
        commands: ko.day18.sections[1].commands,
        bench: ko.day18.sections[1].bench,
      },
      {
        id: "tools",
        title: "Ansible, Terraform, Puppet, and Chef",
        body: "Ansible needs no agent. The controller pushes a YAML playbook over SSH or NETCONF. Terraform also needs no agent, describes infrastructure in HCL, and records current state in terraform.tfstate. Puppet and Chef normally install an agent that pulls config from the server. Memorize Puppet TCP 8140 and Chef server TCP 10002.",
        table: {
          head: ["Tool", "Agent", "Direction", "File"],
          rows: [
            ["Ansible", "No", "Push", "YAML"],
            ["Terraform", "No", "Push", "HCL, state"],
            ["Puppet", "Yes", "Pull", "Manifest"],
            ["Chef", "Yes", "Pull", "Recipe"],
          ],
        },
      },
      {
        id: "cli",
        title: "Commands to read today",
        body: "Before an automation tool logs in, the device must accept SSH. Check the local user and SSH first.",
        commands: ko.day18.sections[3].commands,
      },
    ],
    trapTitle: "Trap",
    trap: "GET reads and POST creates. 401 is authentication and 403 is authorization. JSON keys use double quotes. Ansible and Terraform are agentless push. Puppet and Chef are agent pull.",
    quizTitle: "Check it and close",
    quizBody: "Cards and twelve questions use CRUD methods, status codes, JSON, Ansible, and Terraform.",
  },
  day19: {
    ...ko.day19,
    eyebrow: "CCNA 200-301 · Day 19",
    title: "Many computers, rented pizza, and fault finding",
    lede: "A hypervisor runs many computers on one machine. Cloud models say how much the provider manages. Faults are narrowed with show commands.",
    mapAlt: "Type 1 and Type 2 hypervisors, containers, VRF, IaaS PaaS SaaS, predictive AI and generative AI.",
    mapCaption: "Type 1 sits on the hardware. A container shares the host OS. A VRF is several routing tables in one router.",
    cards: [
      ["Virtualization", "Type 1 is bare metal. Type 2 runs on a normal OS."],
      ["Cloud", "IaaS starts at the OS. SaaS is only the login."],
      ["Faults", "OSPF MTU, EtherChannel mode, ip routing, NAT overload."],
    ],
    sections: [
      {
        id: "virt",
        title: "Hypervisor, container, and VRF",
        body: "A Type 1 hypervisor such as ESXi or KVM installs on the hardware. A Type 2 hypervisor such as VirtualBox is an app on Windows or macOS. A container does not carry a full guest OS. It shares the host kernel and isolates the app. A VRF is several routing tables inside one router, so the same IP can exist in two VRFs without mixing paths.",
        bench: ko.day19.sections[0].bench,
      },
      {
        id: "cloud",
        title: "IaaS, PaaS, and SaaS",
        body: "IaaS means the provider runs servers, storage, network, and virtualization, and you manage the OS and apps. EC2 is the example. PaaS means the provider also runs the OS and runtime, and you bring code and data. SaaS means the provider runs the software and you log in. Webex and Gmail are examples.",
        table: {
          head: ["Model", "You manage", "Example"],
          rows: [
            ["IaaS", "OS, apps, data", "AWS EC2"],
            ["PaaS", "Apps and data", "An app platform"],
            ["SaaS", "Only using it", "Webex, Gmail"],
          ],
        },
      },
      {
        id: "ai",
        title: "Predictive AI and generative AI",
        body: "Predictive AI uses past logs to forecast a failure or strange traffic. Generative AI drafts a config or a summary from a question. Supervised learning uses labeled answers. Unsupervised learning finds unusual groups without labels.",
        bench: ko.day19.sections[2].bench,
      },
      {
        id: "cli",
        title: "Four faults",
        body: "If OSPF sticks in EXSTART, check MTU first. For EtherChannel, check mode, speed, duplex, native VLAN, and allowed VLANs. The channel-group number may differ on each side. If an SVI cannot route, check global ip routing and an up port in that VLAN. If NAT fails, check inside and outside, overload, and the ACL permit.",
        commands: ko.day19.sections[3].commands,
      },
    ],
    trapTitle: "Trap",
    trap: "Type 1 is on the hardware. Type 2 is on an OS. A container has no guest OS. EXSTART often means MTU. Channel-group numbers may differ. PAT needs overload.",
    quizTitle: "Check it and close",
    quizBody: "Cards and twelve questions use hypervisors, containers, VRF, cloud models, AI types, and the four faults.",
  },
  day20: {
    ...ko.day20,
    eyebrow: "CCNA 200-301 · Day 20",
    title: "Eight lab patterns your hands should remember",
    lede: "An unsaved config can lose the points. The next question does not let you go back. Verify with show, then save.",
    mapAlt: "Access and voice VLAN, trunk, LACP, router-on-a-stick, floating and IPv6 routes, OSPF, PAT, and SSH patterns.",
    mapCaption: "The eight patterns match the figure. The floating AD is 120. The SSH key uses modulus 2048.",
    cards: [
      ["Save", "copy running-config startup-config, or wr."],
      ["Check", "Use Tab and ?, then verify with show."],
      ["Files", "TFTP UDP 69. FTP TCP 20/21."],
    ],
    sections: [
      {
        id: "rules",
        title: "Three lab rules",
        body: "When the config is done, type copy running-config startup-config. If the spelling is unclear, type ?. Before the next question, confirm the requirement with show.",
        bench: ko.day20.sections[0].bench,
      },
      {
        id: "switch",
        title: "Switching patterns 1–4",
        body: "An access port can carry a data VLAN and a voice VLAN. PortFast and BPDU Guard belong on access ports. A trunk must match native VLAN and allowed VLANs, and adding a VLAN needs the word add. LACP bundles active with passive. Put the trunk commands on the port-channel, not only on the member idea after the bundle exists. Router-on-a-stick needs no shutdown on the physical port and encapsulation dot1q on the subinterface first.",
        commands: ko.day20.sections[1].commands,
      },
      {
        id: "route",
        title: "Routing and security patterns 5–8",
        body: "A floating static that backs up OSPF uses AD 120. An IPv6 next hop of FE80 also needs the exit interface. OSPF uses router-id, passive-interface, and default-information originate when a default route must be advertised. PAT needs the word overload. SSH needs a domain, RSA 2048, version 2, login local, and transport input ssh.",
        commands: ko.day20.sections[2].commands,
      },
      {
        id: "cli",
        title: "TFTP and FTP",
        body: "TFTP copies a file on UDP 69 and has no login. FTP uses TCP 21 for control and TCP 20 for data, and it has a username. Exam sentences use copy running-config tftp and copy tftp startup-config. The closest lab is voice VLAN and the IPv6 static route.",
        commands: ko.day20.sections[3].commands,
        cards: [
          ["TFTP", "UDP 69. Simple, no authentication."],
          ["FTP", "TCP 21 control, TCP 20 data. Login required."],
        ],
      },
    ],
    trapTitle: "Trap",
    trap: "Save the config. Adding a trunk VLAN needs add. An IPv6 link-local next hop needs the exit interface. PAT needs overload. TFTP is UDP 69.",
    quizTitle: "Check it and close",
    quizBody: "Cards and twelve questions use save, the key command in each pattern, TFTP 69, and FTP 20/21.",
  },
  day21: {
    ...ko.day21,
    eyebrow: "CCNA 200-301 · Day 21",
    title: "The last numbers before the exam",
    lede: "Today is not a new chapter. Say the ports, AD values, multicast addresses, timers, subnet host counts, and the usual traps one more time.",
    mapAlt: "SSH 22, DNS 53, DHCP 67/68, NTP 123, SNMP 161/162, syslog 514, RADIUS 1812, CAPWAP 5246/5247, AD, timers, and subnet hosts.",
    mapCaption: "The tables also hold numbers the figure leaves out: TACACS+ 49, HSRP 1985, TFTP 69, FTP 20/21.",
    cards: [
      ["Ports", "SSH 22, RADIUS 1812/1813, TACACS+ 49."],
      ["AD", "Connected 0, static 1, OSPF 110, RIP 120."],
      ["Traps", "Longest prefix beats AD. A /23 has 510 hosts."],
    ],
    sections: [
      {
        id: "ports",
        title: "Port numbers",
        body: "The exam asks for the number. Besides the figure, memorize FTP, Telnet, TACACS+, HSRP, and TFTP.",
        table: ko.day21.sections[0].table,
        bench: ko.day21.sections[0].bench,
      },
      {
        id: "numbers",
        title: "AD, multicast, and timers",
        body: "A smaller AD wins, but the longest prefix wins before AD. OSPF routers use 224.0.0.5. DR and BDR use 224.0.0.6. A classic STP indirect failure takes 50 seconds.",
        table: {
          head: ["Item", "Memorize"],
          rows: [
            ["AD", "Connected 0, Static 1, eBGP 20, EIGRP 90, OSPF 110, RIP 120, iBGP 200"],
            ["Multicast", "OSPF 224.0.0.5/6, EIGRP .10, RIPv2 .9, HSRPv1 .2, HSRPv2 .102, VRRP .18"],
            ["Timers", "OSPF 10/40, HSRP 3/10, CDP 60/180, LLDP 30/120, MAC 300"],
            ["STP cost", "10M 100, 100M 19, 1G 4, 10G 2"],
          ],
        },
      },
      {
        id: "subnet",
        title: "Usable hosts",
        body: "Usable hosts are the block size minus the network and broadcast. /24 has 254, /25 has 126, /26 has 62, and /30 has 2. /23 has 510.",
        table: ko.day21.sections[2].table,
        bench: ko.day21.sections[2].bench,
      },
      {
        id: "cli",
        title: "Last traps",
        body: "A routed Layer 3 port needs no switchport before the IP. SVI routing needs ip routing. EtherChannel numbers and OSPF process IDs may differ. Adding a trunk VLAN needs add. Root Guard makes root-inconsistent. BPDU Guard makes err-disabled. WPA2 is AES+CCMP. CAPWAP control uses DTLS by default and data does not. Stratum 16 is failure. Shaping buffers. Policing drops.",
        commands: ko.day21.sections[3].commands,
      },
    ],
    trapTitle: "Trap",
    trap: "Longest prefix match beats AD. Do not use AD 255 on a floating route. A /23 has 510 usable hosts. IPv6 :: may appear only once.",
    quizTitle: "Check it and close",
    quizBody: "Cards and twelve questions use ports, AD, timers, subnet hosts, and the last traps.",
  },
};

export function lateChapter(day: LateDay, locale: Locale) {
  return locale === "en" ? en[day] : ko[day];
}

export const lateDays: LateDay[] = ["day13", "day14", "day15", "day16", "day17", "day18", "day19", "day20", "day21"];
