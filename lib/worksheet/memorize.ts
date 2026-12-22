import type { SheetDay } from "@/lib/worksheet/lesson";

export type MemorizeBlock = {
  title: { ko: string; en: string };
  note: { ko: string; en: string };
  code: string;
};

/** Worksheet keeps only commands to memorize + a short note. */
export const memorizeByDay: Record<SheetDay, MemorizeBlock[]> = {
  "1": [
    {
      title: { ko: "장비 역할 한 줄", en: "Device roles in one line" },
      note: {
        ko: "허브=반복, 스위치=MAC, 라우터=IP. 실습은 /lab 시뮬레이터.",
        en: "Hub=repeat, switch=MAC, router=IP. Practice in /lab.",
      },
      code: `Hub floods every port
Switch forwards by destination MAC
Router forwards by destination IP`,
    },
  ],
  "2": [
    {
      title: { ko: "스위치 기본 조회", en: "Switch show commands" },
      note: { ko: "테이블과 오류는 show로 읽는다.", en: "Read tables and errors with show." },
      code: `SW1# show mac address-table
SW1# show interfaces status
SW1# show interfaces g0/1
SW1(config-if)# speed auto
SW1(config-if)# duplex auto
SW1(config-if)# mdix auto`,
    },
  ],
  "3": [
    {
      title: { ko: "인터페이스 IP", en: "Interface IP" },
      note: { ko: "주소 넣고 no shutdown까지가 한 세트.", en: "Address plus no shutdown is one set." },
      code: `R1(config)# interface g0/0
R1(config-if)# ip address 192.168.1.1 255.255.255.0
R1(config-if)# no shutdown
R1# show ip interface brief
R1(config)# ip route 0.0.0.0 0.0.0.0 192.168.1.254`,
    },
  ],
  "4": [
    {
      title: { ko: "IPv6 기본", en: "IPv6 basics" },
      note: { ko: "라우팅 켠 뒤 인터페이스에 IPv6 주소.", en: "Enable routing, then set interface IPv6." },
      code: `R1(config)# ipv6 unicast-routing
R1(config)# interface g0/0
R1(config-if)# ipv6 address 2001:db8:1::1/64
R1(config-if)# no shutdown
R1# show ipv6 interface brief`,
    },
  ],
  "5": [
    {
      title: { ko: "VLAN · Access · Trunk", en: "VLAN · Access · Trunk" },
      note: { ko: "Access는 한 VLAN, Trunk는 여러 VLAN.", en: "Access = one VLAN; trunk = many." },
      code: `SW1(config)# vlan 10
SW1(config-vlan)# name Sales
SW1(config)# interface g0/1
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 10
SW1(config)# interface g0/2
SW1(config-if)# switchport mode trunk
SW1# show vlan brief
SW1# show interfaces trunk`,
    },
  ],
  "6": [
    {
      title: { ko: "STP / RSTP", en: "STP / RSTP" },
      note: { ko: "모드와 루트·포트 상태를 show로 확인.", en: "Check mode, root, and port state with show." },
      code: `SW1(config)# spanning-tree mode rapid-pvst
SW1(config)# spanning-tree vlan 1 root primary
SW1# show spanning-tree
SW1# show spanning-tree vlan 1`,
    },
  ],
  "7": [
    {
      title: { ko: "EtherChannel · CDP", en: "EtherChannel · CDP" },
      note: { ko: "LACP active/active가 안전. CDP로 이웃 확인.", en: "LACP active/active is safe. CDP shows neighbors." },
      code: `SW1(config)# interface range g0/1 - 2
SW1(config-if-range)# channel-group 1 mode active
SW1# show etherchannel summary
SW1# show cdp neighbors
SW1# show lldp neighbors`,
    },
  ],
  "8": [
    {
      title: { ko: "WLC 조회", en: "WLC show commands" },
      note: { ko: "AP·클라이언트·WLAN 요약이 단골.", en: "AP, client, and WLAN summaries are favorites." },
      code: `WLC# show ap summary
WLC# show client summary
WLC# show wlan summary
WLC# show ap config general AP01
WLC# show client detail <mac>`,
    },
  ],
  "9": [
    {
      title: { ko: "정적 · 기본 · 플로팅", en: "Static · default · floating" },
      note: { ko: "S*는 기본 라우트. 맨 끝 AD가 1보다 크면 백업.", en: "S* is the default route. A trailing AD above 1 is backup." },
      code: `R1(config)# ip route 192.168.20.0 255.255.255.0 10.1.1.2
R1(config)# ip route 0.0.0.0 0.0.0.0 10.1.1.2
R1(config)# ip route 192.168.20.0 255.255.255.0 10.1.1.6 5
R1# show ip route
R1# show ip route static`,
    },
  ],
  "10": [
    {
      title: { ko: "Single-Area OSPF", en: "Single-area OSPF" },
      note: { ko: "와일드카드는 마스크의 반대. LAN은 passive. RID 변경은 프로세스 재시작.", en: "Wildcard is the inverse mask. Passive the LAN. Restart the process after a RID change." },
      code: `R1(config)# router ospf 1
R1(config-router)# router-id 1.1.1.1
R1(config-router)# network 192.168.10.0 0.0.0.255 area 0
R1(config-router)# passive-interface g0/1
R1(config-if)# ip ospf 1 area 0
R1# show ip ospf neighbor
R1# show ip route ospf`,
    },
  ],
  "11": [
    {
      title: { ko: "HSRP · DHCP · PAT", en: "HSRP · DHCP · PAT" },
      note: {
        ko: "preempt와 helper 위치, NAT inside/outside와 overload를 한 세트로 외운다.",
        en: "Memorize preempt, helper placement, NAT inside/outside, and overload as one set.",
      },
      code: `R1(config-if)# standby 10 ip 192.168.1.1
R1(config-if)# standby 10 priority 110
R1(config-if)# standby 10 preempt
R1(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.10
R1(config)# ip dhcp pool OFFICE_LAN
R1(dhcp-config)# network 192.168.1.0 255.255.255.0
R1(dhcp-config)# default-router 192.168.1.1
R1(config-if)# ip helper-address 10.1.1.100
R1(config-if)# ip nat inside
R1(config-if)# ip nat outside
R1(config)# ip nat inside source list 1 interface g0/1 overload
R1# show standby brief
R1# show ip dhcp binding
R1# show ip nat translations`,
    },
  ],
  "12": [
    {
      title: { ko: "NTP · DNS · SNMP · Syslog", en: "NTP · DNS · SNMP · Syslog" },
      note: {
        ko: "시계, 이름 서버, 커뮤니티, 로그 서버를 한 세트로 외운다. trap 4는 0~4만 보낸다.",
        en: "Memorize the clock, name server, community, and log server as one set. trap 4 sends only 0 through 4.",
      },
      code: `R1(config)# ntp server 203.0.113.10
R1(config)# ntp authenticate
R1# show ntp status
R1# show ntp associations
R1(config)# ip domain-lookup
R1(config)# ip name-server 8.8.8.8 8.8.4.4
R1(config)# snmp-server community public RO
R1(config)# snmp-server community private RW
R1(config)# snmp-server host 10.1.1.100 version 2c public
R1(config)# logging host 10.1.1.50
R1(config)# logging trap 4
R1(config)# service timestamps log datetime msec`,
    },
  ],
};
