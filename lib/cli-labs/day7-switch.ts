import type { CliLabSpec, CliVisualState } from "@/lib/cli-labs/types";

const idle: CliVisualState = {
  kind: "switch",
  title: { ko: "스위치 토폴로지", en: "Switch topology" },
  subtitle: {
    ko: "SW1↔SW2는 Port-Channel, Gi0/24는 PC 가장자리.",
    en: "SW1↔SW2 is a Port-Channel; Gi0/24 is the PC edge.",
  },
  nodes: [
    { id: "sw1", label: "SW1", role: "Local", tone: "ok" },
    { id: "sw2", label: "SW2", role: "Neighbor", tone: "ok" },
    { id: "pc", label: "PC", role: "Access", tone: "mute" },
  ],
  links: [
    { from: "sw1", to: "sw2", label: "Po1 (g0/1-2)", tone: "ok" },
    { from: "sw1", to: "pc", label: "g0/24", tone: "mute" },
  ],
  chips: [
    { label: "Po1", value: "LACP" },
    { label: "CDP", value: "On" },
    { label: "LLDP", value: "On" },
  ],
};

export const day7SwitchLab: CliLabSpec = {
  id: "day7-switch",
  prompt: "SW1#",
  title: {
    ko: "스위치 코드랩 — 묶음과 명함을 확인한다",
    en: "Switch Code Lab — check the bundle and the badges",
  },
  intro: {
    ko: "EtherChannel·CDP·LLDP 명령을 눌러 출력과 그림을 같이 본다.",
    en: "Press EtherChannel, CDP, and LLDP commands to update output and the diagram.",
  },
  starter: [
    "show etherchannel summary",
    "show interfaces port-channel 1",
    "show cdp neighbors",
    "show cdp neighbors detail",
    "show lldp neighbors",
  ],
  idleVisual: idle,
  unknown: {
    ko: "% Invalid input detected. 오늘은 시작 버튼의 명령만 연습한다.",
    en: "% Invalid input detected. Practice the starter buttons for today.",
  },
  commands: [
    {
      match: "show etherchannel summary",
      hint: { ko: "SU와 멤버 P 확인", en: "Check SU and member P" },
      output: {
        ko: `Flags:  D - down        P - bundled in port-channel
        I - stand-alone s - suspended
        H - Hot-standby (LACP only)
        R - Layer3      S - Layer2
        U - in use

Number of channel-groups in use: 1
Number of aggregators:           1

Group  Port-channel  Protocol    Ports
------+-------------+-----------+-----------------------------------------------
1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(P)`,
        en: `Flags:  D - down        P - bundled in port-channel
        I - stand-alone s - suspended
        H - Hot-standby (LACP only)
        R - Layer3      S - Layer2
        U - in use

Number of channel-groups in use: 1
Number of aggregators:           1

Group  Port-channel  Protocol    Ports
------+-------------+-----------+-----------------------------------------------
1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(P)`,
      },
      visual: {
        ...idle,
        title: { ko: "EtherChannel 성공", en: "EtherChannel up" },
        subtitle: { ko: "Po1(SU), 멤버 Gi0/1·Gi0/2는 P.", en: "Po1(SU); members Gi0/1 and Gi0/2 show P." },
        chips: [
          { label: "Po1", value: "SU" },
          { label: "Gi0/1", value: "P" },
          { label: "Gi0/2", value: "P" },
        ],
      },
    },
    {
      match: /^show interfaces? port-channel 1$/i,
      aliases: ["show interfaces port-channel 1", "show interface port-channel 1"],
      hint: { ko: "논리 다리 대역폭", en: "Logical bridge bandwidth" },
      output: {
        ko: `Port-channel1 is up, line protocol is up (connected)
  Hardware is EtherChannel, address is aabb.cc00.0101
  MTU 1500 bytes, BW 2000000 Kbit/sec, DLY 10 usec
  Full-duplex, 1000Mb/s, media type is unknown
  Members in this channel: Gi0/1 Gi0/2`,
        en: `Port-channel1 is up, line protocol is up (connected)
  Hardware is EtherChannel, address is aabb.cc00.0101
  MTU 1500 bytes, BW 2000000 Kbit/sec, DLY 10 usec
  Full-duplex, 1000Mb/s, media type is unknown
  Members in this channel: Gi0/1 Gi0/2`,
      },
      visual: {
        ...idle,
        title: { ko: "Port-channel 1", en: "Port-channel 1" },
        subtitle: { ko: "1G × 2 = 약 2G 대역폭. STP는 선 하나로 본다.", en: "1G × 2 ≈ 2G. STP sees one link." },
        chips: [
          { label: "BW", value: "2 Gbps" },
          { label: "Members", value: "2" },
          { label: "State", value: "up/up" },
        ],
      },
    },
    {
      match: "show cdp neighbors",
      hint: { ko: "이웃 요약", en: "Neighbor summary" },
      output: {
        ko: `Capability Codes: R - Router, T - Trans Bridge, B - Source Route Bridge
                  S - Switch, H - Host, I - IGMP, r - Repeater, P - Phone

Device ID        Local Intrfce     Holdtme    Capability  Platform  Port ID
SW2              Gig 0/1           158              S I   C2960     Gig 0/1
R1               Gig 0/3           142              R S   ISR4331   Gig 0/0`,
        en: `Capability Codes: R - Router, T - Trans Bridge, B - Source Route Bridge
                  S - Switch, H - Host, I - IGMP, r - Repeater, P - Phone

Device ID        Local Intrfce     Holdtme    Capability  Platform  Port ID
SW2              Gig 0/1           158              S I   C2960     Gig 0/1
R1               Gig 0/3           142              R S   ISR4331   Gig 0/0`,
      },
      visual: {
        ...idle,
        title: { ko: "CDP 이웃", en: "CDP neighbors" },
        subtitle: { ko: "S=스위치, R=라우터. Holdtime 기본 180초.", en: "S=switch, R=router. Default holdtime 180s." },
        nodes: [
          { id: "sw1", label: "SW1", role: "Local", tone: "ok" },
          { id: "sw2", label: "SW2", role: "S", tone: "ok" },
          { id: "r1", label: "R1", role: "R", tone: "ok" },
        ],
        links: [
          { from: "sw1", to: "sw2", label: "CDP 60/180", tone: "ok" },
          { from: "sw1", to: "r1", label: "Gi0/3", tone: "ok" },
        ],
        chips: [
          { label: "Hello", value: "60s" },
          { label: "Hold", value: "180s" },
          { label: "Neighbors", value: "2" },
        ],
      },
    },
    {
      match: "show cdp neighbors detail",
      hint: { ko: "IP와 IOS 버전", en: "IP and IOS version" },
      output: {
        ko: `-------------------------
Device ID: SW2
Entry address(es):
  IP address: 192.168.1.2
Platform: cisco WS-C2960,  Capabilities: Switch IGMP
Interface: GigabitEthernet0/1,  Port ID (outgoing port): GigabitEthernet0/1
Holdtime : 158 sec
Version :
Cisco IOS Software, C2960 Software, Version 15.2`,
        en: `-------------------------
Device ID: SW2
Entry address(es):
  IP address: 192.168.1.2
Platform: cisco WS-C2960,  Capabilities: Switch IGMP
Interface: GigabitEthernet0/1,  Port ID (outgoing port): GigabitEthernet0/1
Holdtime : 158 sec
Version :
Cisco IOS Software, C2960 Software, Version 15.2`,
      },
      visual: {
        ...idle,
        title: { ko: "CDP detail", en: "CDP detail" },
        subtitle: { ko: "요약에 없던 IP 192.168.1.2와 IOS 15.2.", en: "Adds IP 192.168.1.2 and IOS 15.2 missing from the short list." },
        chips: [
          { label: "IP", value: "192.168.1.2" },
          { label: "IOS", value: "15.2" },
          { label: "Platform", value: "C2960" },
        ],
      },
    },
    {
      match: "show lldp neighbors",
      hint: { ko: "멀티벤더 명함", en: "Multi-vendor badges" },
      output: {
        ko: `Capability codes:
    (R) Router, (B) Bridge, (T) Telephone, (C) DOCSIS Cable Device
    (W) WLAN Access Point, (P) Repeater, (S) Station, (O) Other

Device ID           Local Intf     Hold-time  Capability      Port ID
SW2                 Gi0/1          120        B               Gi0/1
ap-branch           Gi0/4          120        W               eth0`,
        en: `Capability codes:
    (R) Router, (B) Bridge, (T) Telephone, (C) DOCSIS Cable Device
    (W) WLAN Access Point, (P) Repeater, (S) Station, (O) Other

Device ID           Local Intf     Hold-time  Capability      Port ID
SW2                 Gi0/1          120        B               Gi0/1
ap-branch           Gi0/4          120        W               eth0`,
      },
      visual: {
        ...idle,
        title: { ko: "LLDP 이웃", en: "LLDP neighbors" },
        subtitle: { ko: "Hello 30초, Hold 120초. 타사 AP도 보인다.", en: "Hello 30s, Hold 120s. Non-Cisco APs appear too." },
        chips: [
          { label: "Hello", value: "30s" },
          { label: "Hold", value: "120s" },
          { label: "Standard", value: "802.1ab" },
        ],
      },
    },
  ],
};
