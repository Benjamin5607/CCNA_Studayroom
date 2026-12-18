import type { CliLabSpec, CliVisualState } from "@/lib/cli-labs/types";

const topology: CliVisualState = {
  kind: "wlc",
  title: { ko: "WLC 토폴로지", en: "WLC topology" },
  subtitle: {
    ko: "교장(WLC)이 CAPWAP로 로봇 안테나(LAP)를 지휘한다.",
    en: "The WLC brain steers Lightweight APs over CAPWAP.",
  },
  nodes: [
    { id: "wlc", label: "WLC-01", role: "Controller", tone: "ok" },
    { id: "sw", label: "SW-Core", role: "Switch", tone: "mute" },
    { id: "ap1", label: "AP-01", role: "LAP", tone: "ok" },
    { id: "ap2", label: "AP-02", role: "LAP", tone: "ok" },
    { id: "cli1", label: "Phone", role: "Client", tone: "ok" },
    { id: "cli2", label: "Laptop", role: "Client", tone: "ok" },
  ],
  links: [
    { from: "wlc", to: "sw", label: "CAPWAP", tone: "ok" },
    { from: "sw", to: "ap1", label: "5246/5247", tone: "ok" },
    { from: "sw", to: "ap2", label: "5246/5247", tone: "ok" },
    { from: "ap1", to: "cli1", label: "Wi-Fi", tone: "ok" },
    { from: "ap2", to: "cli2", label: "Wi-Fi", tone: "ok" },
  ],
  chips: [
    { label: "APs", value: "2" },
    { label: "Clients", value: "2" },
    { label: "WLANs", value: "2" },
  ],
};

export const day8WlcLab: CliLabSpec = {
  id: "day8-wlc",
  prompt: "WLC#",
  title: {
    ko: "WLC 코드랩 — 명령을 치면 화면이 변한다",
    en: "WLC Code Lab — run a command, watch the panel",
  },
  intro: {
    ko: "아래 버튼을 누르거나 직접 입력한다. 출력과 오른쪽(아래) 그림이 같이 바뀐다.",
    en: "Press a button or type a command. The output and the visual panel update together.",
  },
  starter: [
    "show sysinfo",
    "show wlan summary",
    "show ap summary",
    "show client summary",
    "show ap config general AP-01",
    "show cdp neighbors",
    "show client detail 00:11:22:33:44:55",
  ],
  idleVisual: topology,
  unknown: {
    ko: "% Invalid input detected. 오늘은 위 시작 명령만 연습한다.",
    en: "% Invalid input detected. Practice the starter commands for today.",
  },
  commands: [
    {
      match: "show sysinfo",
      hint: { ko: "WLC 하드웨어·버전·업타임", en: "WLC hardware, version, uptime" },
      output: {
        ko: `Manufacturer's Name.............................. Cisco Systems Inc.
Product Name..................................... Cisco Controller
Product Version.................................. 8.10.151.0
Bootloader Version............................... 1.0.20
System Name...................................... WLC-01
System Location.................................. HQ-DC
System Up Time................................... 14 days 3 hrs 22 mins
Configured Country............................... KR - Korea Republic
Operating Environment............................ Commercial (0 to 40 C)
Internal Temp Alarm Limits....................... 0 to 65 C
Internal Temperature............................. 36 C`,
        en: `Manufacturer's Name.............................. Cisco Systems Inc.
Product Name..................................... Cisco Controller
Product Version.................................. 8.10.151.0
Bootloader Version............................... 1.0.20
System Name...................................... WLC-01
System Location.................................. HQ-DC
System Up Time................................... 14 days 3 hrs 22 mins
Configured Country............................... KR - Korea Republic
Operating Environment............................ Commercial (0 to 40 C)
Internal Temp Alarm Limits....................... 0 to 65 C
Internal Temperature............................. 36 C`,
      },
      visual: {
        ...topology,
        title: { ko: "show sysinfo", en: "show sysinfo" },
        subtitle: {
          ko: "교장실 명판: 모델·소프트웨어·가동 시간.",
          en: "Controller nameplate: model, software, uptime.",
        },
        chips: [
          { label: "Version", value: "8.10.151.0" },
          { label: "Uptime", value: "14d" },
          { label: "Name", value: "WLC-01" },
        ],
      },
    },
    {
      match: "show wlan summary",
      hint: { ko: "SSID(WLAN) 목록과 보안", en: "SSID (WLAN) list and security" },
      output: {
        ko: `Number of WLANs.................................. 2

WLAN ID  WLAN Profile Name / SSID                 Status    Interface Name   PMIPv6 Mobility
-------  ---------------------------------------- --------- ---------------- ---------------
1        Corp / Corp-WiFi                         Enabled   management       none
2        Guest / Guest-WiFi                       Enabled   guest            none

  Corp-WiFi  → WPA3-Enterprise (802.1X / RADIUS)
  Guest-WiFi → WPA2-Personal (PSK)`,
        en: `Number of WLANs.................................. 2

WLAN ID  WLAN Profile Name / SSID                 Status    Interface Name   PMIPv6 Mobility
-------  ---------------------------------------- --------- ---------------- ---------------
1        Corp / Corp-WiFi                         Enabled   management       none
2        Guest / Guest-WiFi                       Enabled   guest            none

  Corp-WiFi  → WPA3-Enterprise (802.1X / RADIUS)
  Guest-WiFi → WPA2-Personal (PSK)`,
      },
      visual: {
        ...topology,
        title: { ko: "show wlan summary", en: "show wlan summary" },
        subtitle: {
          ko: "방송 중인 SSID 두 개. 회사는 Enterprise, 손님은 PSK.",
          en: "Two SSIDs on air. Corp is Enterprise; Guest is PSK.",
        },
        chips: [
          { label: "Corp", value: "WPA3-Ent" },
          { label: "Guest", value: "WPA2-PSK" },
          { label: "WLANs", value: "2" },
        ],
      },
    },
    {
      match: "show ap summary",
      hint: { ko: "등록된 Lightweight AP 목록", en: "Registered Lightweight APs" },
      output: {
        ko: `Number of APs.................................... 2

AP Name             Slots  AP Model              Ethernet MAC       Location          Country  IP Address      Clients  Status
------------------  -----  --------------------  -----------------  ----------------  -------  --------------  -------  ------
AP-01               2      AIR-AP2802I-Q-K9      00:a1:b2:c3:d4:01  Bldg-A-Floor1    KR       10.10.10.11     1        Registered
AP-02               2      AIR-AP2802I-Q-K9      00:a1:b2:c3:d4:02  Bldg-A-Floor2    KR       10.10.10.12     1        Registered`,
        en: `Number of APs.................................... 2

AP Name             Slots  AP Model              Ethernet MAC       Location          Country  IP Address      Clients  Status
------------------  -----  --------------------  -----------------  ----------------  -------  --------------  -------  ------
AP-01               2      AIR-AP2802I-Q-K9      00:a1:b2:c3:d4:01  Bldg-A-Floor1    KR       10.10.10.11     1        Registered
AP-02               2      AIR-AP2802I-Q-K9      00:a1:b2:c3:d4:02  Bldg-A-Floor2    KR       10.10.10.12     1        Registered`,
      },
      visual: {
        ...topology,
        title: { ko: "show ap summary", en: "show ap summary" },
        subtitle: {
          ko: "로봇 안테나 두 대가 Registered. CAPWAP이 살아 있다.",
          en: "Two LAPs show Registered. CAPWAP is up.",
        },
        nodes: topology.nodes.map((node) =>
          node.id.startsWith("ap") ? { ...node, tone: "ok" as const } : node,
        ),
        chips: [
          { label: "AP-01", value: "10.10.10.11" },
          { label: "AP-02", value: "10.10.10.12" },
          { label: "State", value: "Registered" },
        ],
      },
    },
    {
      match: "show client summary",
      hint: { ko: "접속 중인 무선 단말", en: "Connected wireless clients" },
      output: {
        ko: `Number of Clients................................ 2

MAC Address       AP Name  Status        WLAN  Auth  Protocol  Port  Wired Port  Device Type
----------------- -------- ------------- ----- ----- --------- ----- ----------- -----------
00:11:22:33:44:55 AP-01    Associated    1     Yes   802.11ax  1     N/A         Phone
aa:bb:cc:dd:ee:ff AP-02    Associated    1     Yes   802.11ac  1     N/A         Laptop`,
        en: `Number of Clients................................ 2

MAC Address       AP Name  Status        WLAN  Auth  Protocol  Port  Wired Port  Device Type
----------------- -------- ------------- ----- ----- --------- ----- ----------- -----------
00:11:22:33:44:55 AP-01    Associated    1     Yes   802.11ax  1     N/A         Phone
aa:bb:cc:dd:ee:ff AP-02    Associated    1     Yes   802.11ac  1     N/A         Laptop`,
      },
      visual: {
        ...topology,
        title: { ko: "show client summary", en: "show client summary" },
        subtitle: {
          ko: "Scanning → Authentication → Association 끝. 데이터 통신 중.",
          en: "After scanning, auth, and association — traffic is flowing.",
        },
        chips: [
          { label: "Clients", value: "2" },
          { label: "Auth", value: "Yes" },
          { label: "WLAN", value: "Corp" },
        ],
      },
    },
    {
      match: /^show ap config general\s+ap-01$/i,
      aliases: ["show ap config general AP-01"],
      hint: { ko: "AP-01 CAPWAP·IP 상세", en: "AP-01 CAPWAP and IP detail" },
      output: {
        ko: `Cisco AP Name.................................... AP-01
AP Model......................................... AIR-AP2802I-Q-K9
Cisco AP IP Address.............................. 10.10.10.11
CAPWAP Path MTU.................................. 1485
CAPWAP Control Path State........................ UP (UDP 5246)
CAPWAP Data Path State........................... UP (UDP 5247)
AP Join Status................................... Joined
AP Mode.......................................... Local
FlexConnect VLAN Mapping......................... N/A (Centralized)`,
        en: `Cisco AP Name.................................... AP-01
AP Model......................................... AIR-AP2802I-Q-K9
Cisco AP IP Address.............................. 10.10.10.11
CAPWAP Path MTU.................................. 1485
CAPWAP Control Path State........................ UP (UDP 5246)
CAPWAP Data Path State........................... UP (UDP 5247)
AP Join Status................................... Joined
AP Mode.......................................... Local
FlexConnect VLAN Mapping......................... N/A (Centralized)`,
      },
      visual: {
        ...topology,
        title: { ko: "CAPWAP 파이프", en: "CAPWAP pipes" },
        subtitle: {
          ko: "Control 5246 = 지시, Data 5247 = 사용자 트래픽.",
          en: "Control 5246 = orders; Data 5247 = user traffic.",
        },
        links: [
          { from: "wlc", to: "ap1", label: "Ctrl 5246", tone: "ok" },
          { from: "wlc", to: "ap1", label: "Data 5247", tone: "ok" },
          { from: "ap1", to: "cli1", label: "Wi-Fi", tone: "ok" },
        ],
        nodes: [
          { id: "wlc", label: "WLC-01", role: "Brain", tone: "ok" },
          { id: "ap1", label: "AP-01", role: "LAP Joined", tone: "ok" },
          { id: "cli1", label: "Phone", role: "Client", tone: "ok" },
        ],
        chips: [
          { label: "Control", value: "UDP 5246" },
          { label: "Data", value: "UDP 5247" },
          { label: "Mode", value: "Local" },
        ],
      },
    },
    {
      match: "show cdp neighbors",
      hint: { ko: "WLC가 붙은 스위치 포트", en: "Switch port facing the WLC" },
      output: {
        ko: `Capability Codes: R - Router, T - Trans Bridge, B - Source Route Bridge
                  S - Switch, H - Host, I - IGMP, r - Repeater, P - Phone

Device ID        Local Intrfce     Holdtme    Capability  Platform  Port ID
SW-Core          Gig 0/1           148              S I   C9300     Gig 1/0/24`,
        en: `Capability Codes: R - Router, T - Trans Bridge, B - Source Route Bridge
                  S - Switch, H - Host, I - IGMP, r - Repeater, P - Phone

Device ID        Local Intrfce     Holdtme    Capability  Platform  Port ID
SW-Core          Gig 0/1           148              S I   C9300     Gig 1/0/24`,
      },
      visual: {
        ...topology,
        title: { ko: "show cdp neighbors", en: "show cdp neighbors" },
        subtitle: {
          ko: "WLC Gig0/1 ↔ SW-Core Gig1/0/24. 유선 이웃 확인.",
          en: "WLC Gig0/1 ↔ SW-Core Gig1/0/24. Wired neighbor check.",
        },
        chips: [
          { label: "Neighbor", value: "SW-Core" },
          { label: "Local", value: "Gi0/1" },
          { label: "Remote", value: "Gi1/0/24" },
        ],
      },
    },
    {
      match: /^show client detail\s+00:11:22:33:44:55$/i,
      aliases: ["show client detail 00:11:22:33:44:55"],
      hint: { ko: "한 단말의 RSSI·인증·IP", en: "One client's RSSI, auth, IP" },
      output: {
        ko: `Client MAC Address............................... 00:11:22:33:44:55
Client Username.................................. alice
AP Name.......................................... AP-01
Client State..................................... Associated
Wireless LAN Id.................................. 1 (Corp-WiFi)
IP Address....................................... 10.20.30.55
Security Policy Completed........................ Yes (802.1X / WPA3)
Policy Manager State............................. RUN
RSSI............................................. -58 dBm
SNR.............................................. 34 dB
Connected for.................................... 00:42:11`,
        en: `Client MAC Address............................... 00:11:22:33:44:55
Client Username.................................. alice
AP Name.......................................... AP-01
Client State..................................... Associated
Wireless LAN Id.................................. 1 (Corp-WiFi)
IP Address....................................... 10.20.30.55
Security Policy Completed........................ Yes (802.1X / WPA3)
Policy Manager State............................. RUN
RSSI............................................. -58 dBm
SNR.............................................. 34 dB
Connected for.................................... 00:42:11`,
      },
      visual: {
        kind: "wlc",
        title: { ko: "클라이언트 상세", en: "Client detail" },
        subtitle: {
          ko: "alice @ AP-01. RSSI -58 dBm, WPA3-Enterprise 통과.",
          en: "alice @ AP-01. RSSI -58 dBm, WPA3-Enterprise passed.",
        },
        nodes: [
          { id: "ap1", label: "AP-01", role: "Serving AP", tone: "ok" },
          { id: "cli1", label: "alice", role: "00:11:22:33:44:55", tone: "ok" },
          { id: "aaa", label: "RADIUS", role: "802.1X", tone: "ok" },
        ],
        links: [
          { from: "cli1", to: "ap1", label: "Associated", tone: "ok" },
          { from: "ap1", to: "aaa", label: "EAP", tone: "ok" },
        ],
        chips: [
          { label: "RSSI", value: "-58 dBm" },
          { label: "IP", value: "10.20.30.55" },
          { label: "Auth", value: "WPA3-Ent" },
        ],
      },
    },
  ],
};
