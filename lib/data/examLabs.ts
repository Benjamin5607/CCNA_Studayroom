import { emptyConfig, type DeviceConfig, type LabScenario } from "@/lib/engine/types";

function sw(hostname: string, tweak?: (c: DeviceConfig) => void): DeviceConfig {
  const c = emptyConfig(hostname, "switch");
  c.hostname = hostname;
  tweak?.(c);
  return c;
}

function rt(hostname: string, tweak?: (c: DeviceConfig) => void): DeviceConfig {
  const c = emptyConfig(hostname, "router");
  c.hostname = hostname;
  tweak?.(c);
  return c;
}

/** 1. VLAN & Trunking */
export const examVlanTrunk: LabScenario = {
  id: "exam-vlan-trunk",
  pattern: "VLAN & Trunking",
  title: "VLAN & Trunking",
  description: "VLAN 10/20 생성, Access·Trunk·Native·Allowed 설정 후 저장.",
  descriptionEn: "Create VLANs 10 and 20, set access and trunk ports, change native VLAN, filter allowed VLANs, then save.",
  requireSave: true,
  devices: [
    { id: "SW1", type: "switch", position: { x: 80, y: 140 }, initialConfig: sw("SW1") },
    { id: "SW2", type: "switch", position: { x: 360, y: 140 }, initialConfig: sw("SW2") },
  ],
  links: [{ source: "SW1", sourceInt: "GigabitEthernet0/2", target: "SW2", targetInt: "GigabitEthernet0/2" }],
  tasks: [
    {
      id: 1,
      description: "SW1에 VLAN 10 Sales, VLAN 20 Eng 생성",
      descriptionEn: "On SW1 create VLAN 10 named Sales and VLAN 20 named Eng",
      deviceId: "SW1",
      assertionPath: "vlans.10.name === 'Sales'",
      walkthrough: [
        { deviceId: "SW1", command: "enable", explanation: "특권 모드 진입", explanationEn: "Enter privileged EXEC" },
        { deviceId: "SW1", command: "configure terminal", explanation: "전역 설정 모드", explanationEn: "Enter global config" },
        { deviceId: "SW1", command: "vlan 10", explanation: "VLAN 10 생성", explanationEn: "Create VLAN 10" },
        { deviceId: "SW1", command: "name Sales", explanation: "이름 Sales", explanationEn: "Name it Sales" },
        { deviceId: "SW1", command: "vlan 20", explanation: "VLAN 20 생성", explanationEn: "Create VLAN 20" },
        { deviceId: "SW1", command: "name Eng", explanation: "이름 Eng", explanationEn: "Name it Eng" },
        { deviceId: "SW1", command: "exit", explanation: "VLAN 모드 종료", explanationEn: "Leave VLAN mode" },
      ],
    },
    {
      id: 2,
      description: "Gi0/1을 Access VLAN 10으로",
      descriptionEn: "Configure Gi0/1 as access VLAN 10",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/1.accessVlan === 10",
      walkthrough: [
        { deviceId: "SW1", command: "interface g0/1", explanation: "액세스 포트 선택", explanationEn: "Select access port" },
        { deviceId: "SW1", command: "switchport mode access", explanation: "Access 모드", explanationEn: "Access mode" },
        { deviceId: "SW1", command: "switchport access vlan 10", explanation: "VLAN 10 지정", explanationEn: "Assign VLAN 10" },
        { deviceId: "SW1", command: "exit", explanation: "인터페이스 종료", explanationEn: "Exit interface" },
      ],
    },
    {
      id: 3,
      description: "Gi0/2 Trunk, Native 99, Allowed 10,20",
      descriptionEn: "Make Gi0/2 a trunk, native VLAN 99, allowed VLANs 10,20",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/2.nativeVlan === 99",
      walkthrough: [
        { deviceId: "SW1", command: "interface g0/2", explanation: "트렁크 포트", explanationEn: "Trunk port" },
        { deviceId: "SW1", command: "switchport mode trunk", explanation: "Trunk 모드", explanationEn: "Trunk mode" },
        { deviceId: "SW1", command: "switchport trunk native vlan 99", explanation: "Native VLAN 99", explanationEn: "Native VLAN 99" },
        { deviceId: "SW1", command: "switchport trunk allowed vlan 10,20", explanation: "허용 VLAN 필터", explanationEn: "Allowed VLAN filter" },
        { deviceId: "SW1", command: "end", explanation: "특권 모드 복귀", explanationEn: "Back to privileged EXEC" },
        { deviceId: "SW1", command: "write memory", explanation: "설정 저장", explanationEn: "Save configuration" },
      ],
    },
  ],
};

/** 2. EtherChannel LACP */
export const examEtherchannel: LabScenario = {
  id: "exam-etherchannel",
  pattern: "EtherChannel (LACP)",
  title: "EtherChannel (LACP)",
  description: "Gi0/1·Gi0/2를 channel-group 1 mode active로 묶고 Po1에 trunk.",
  descriptionEn: "Bundle Gi0/1 and Gi0/2 with channel-group 1 mode active, then trunk Port-channel1.",
  requireSave: true,
  devices: [
    { id: "SW1", type: "switch", position: { x: 100, y: 140 }, initialConfig: sw("SW1") },
    { id: "SW2", type: "switch", position: { x: 360, y: 140 }, initialConfig: sw("SW2") },
  ],
  links: [
    { source: "SW1", sourceInt: "GigabitEthernet0/1", target: "SW2", targetInt: "GigabitEthernet0/1" },
    { source: "SW1", sourceInt: "GigabitEthernet0/2", target: "SW2", targetInt: "GigabitEthernet0/2" },
  ],
  tasks: [
    {
      id: 1,
      description: "SW1 Gi0/1·Gi0/2 LACP active 그룹 1",
      descriptionEn: "On SW1 put Gi0/1 and Gi0/2 in channel-group 1 mode active",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/1.channelGroup.mode === 'active'",
      walkthrough: [
        { deviceId: "SW1", command: "enable", explanation: "특권 모드", explanationEn: "Privileged EXEC" },
        { deviceId: "SW1", command: "configure terminal", explanation: "설정 모드", explanationEn: "Global config" },
        { deviceId: "SW1", command: "interface g0/1", explanation: "첫 멤버", explanationEn: "First member" },
        { deviceId: "SW1", command: "channel-group 1 mode active", explanation: "LACP active", explanationEn: "LACP active" },
        { deviceId: "SW1", command: "interface g0/2", explanation: "둘째 멤버", explanationEn: "Second member" },
        { deviceId: "SW1", command: "channel-group 1 mode active", explanation: "동일 그룹", explanationEn: "Same group" },
      ],
    },
    {
      id: 2,
      description: "Port-channel1을 trunk로",
      descriptionEn: "Configure Port-channel1 as a trunk",
      deviceId: "SW1",
      assertionPath: "interfaces.Port-channel1.mode === 'trunk'",
      walkthrough: [
        { deviceId: "SW1", command: "interface po1", explanation: "논리 번들", explanationEn: "Logical bundle" },
        { deviceId: "SW1", command: "switchport mode trunk", explanation: "Trunk 적용", explanationEn: "Apply trunk" },
        { deviceId: "SW1", command: "end", explanation: "종료", explanationEn: "Exit" },
        { deviceId: "SW1", command: "wr", explanation: "저장", explanationEn: "Save" },
      ],
    },
  ],
};

/** 3. RoaS */
export const examRoas: LabScenario = {
  id: "exam-roas",
  pattern: "Inter-VLAN Routing (RoaS)",
  title: "Router-on-a-Stick",
  description: "R1에 g0/0.10 / g0/0.20 서브인터페이스와 게이트웨이 주소.",
  descriptionEn: "On R1 configure g0/0.10 and g0/0.20 with dot1Q and gateway addresses.",
  requireSave: true,
  devices: [
    { id: "SW1", type: "switch", position: { x: 80, y: 160 }, initialConfig: sw("SW1") },
    { id: "R1", type: "router", position: { x: 340, y: 160 }, initialConfig: rt("R1") },
  ],
  links: [{ source: "SW1", sourceInt: "GigabitEthernet0/1", target: "R1", targetInt: "GigabitEthernet0/0" }],
  tasks: [
    {
      id: 1,
      description: "R1 g0/0.10 → VLAN10, 192.168.10.1/24, up",
      descriptionEn: "Configure R1 g0/0.10 for VLAN 10 with 192.168.10.1/24 and enable it",
      deviceId: "R1",
      assertionPath: "interfaces.GigabitEthernet0/0.10.encapsulationVlan === 10",
      walkthrough: [
        { deviceId: "R1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "R1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        { deviceId: "R1", command: "interface g0/0.10", explanation: "서브인터페이스", explanationEn: "Subinterface" },
        { deviceId: "R1", command: "encapsulation dot1Q 10", explanation: "802.1Q 태그", explanationEn: "802.1Q tag" },
        { deviceId: "R1", command: "ip address 192.168.10.1 255.255.255.0", explanation: "게이트웨이", explanationEn: "Gateway IP" },
        { deviceId: "R1", command: "no shutdown", explanation: "활성화", explanationEn: "No shut" },
      ],
    },
    {
      id: 2,
      description: "R1 g0/0.20 → VLAN20, 192.168.20.1/24",
      descriptionEn: "Configure R1 g0/0.20 for VLAN 20 with 192.168.20.1/24",
      deviceId: "R1",
      assertionPath: "interfaces.GigabitEthernet0/0.20.ip === '192.168.20.1'",
      walkthrough: [
        { deviceId: "R1", command: "interface g0/0.20", explanation: "둘째 서브인터페이스", explanationEn: "Second subinterface" },
        { deviceId: "R1", command: "encapsulation dot1Q 20", explanation: "VLAN 20 태그", explanationEn: "Tag VLAN 20" },
        { deviceId: "R1", command: "ip address 192.168.20.1 255.255.255.0", explanation: "게이트웨이", explanationEn: "Gateway" },
        { deviceId: "R1", command: "no shutdown", explanation: "활성화", explanationEn: "No shut" },
        { deviceId: "R1", command: "end", explanation: "종료", explanationEn: "End" },
        { deviceId: "R1", command: "wr", explanation: "저장", explanationEn: "Save" },
      ],
    },
  ],
};

/** 4. Static & Floating Static */
export const examStaticRoute: LabScenario = {
  id: "exam-static-floating",
  pattern: "Static & Floating Static",
  title: "Static & Floating Static",
  description: "기본 경로와 AD 210 백업 경로.",
  descriptionEn: "Configure a default static route and a floating backup with AD 210.",
  requireSave: true,
  devices: [
    { id: "R1", type: "router", position: { x: 120, y: 140 }, initialConfig: rt("R1") },
    { id: "R2", type: "router", position: { x: 360, y: 140 }, initialConfig: rt("R2") },
  ],
  links: [{ source: "R1", sourceInt: "GigabitEthernet0/0", target: "R2", targetInt: "GigabitEthernet0/0" }],
  tasks: [
    {
      id: 1,
      description: "R1 Gi0/0 10.0.0.1/24 up",
      descriptionEn: "Set R1 Gi0/0 to 10.0.0.1/24 and enable",
      deviceId: "R1",
      assertionPath: "interfaces.GigabitEthernet0/0.shutdown === false",
      walkthrough: [
        { deviceId: "R1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "R1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        { deviceId: "R1", command: "interface g0/0", explanation: "WAN 쪽", explanationEn: "WAN side" },
        { deviceId: "R1", command: "ip address 10.0.0.1 255.255.255.0", explanation: "주소", explanationEn: "Address" },
        { deviceId: "R1", command: "no shutdown", explanation: "up", explanationEn: "Bring up" },
        { deviceId: "R1", command: "exit", explanation: "나가기", explanationEn: "Exit" },
      ],
    },
    {
      id: 2,
      description: "Default route via 10.0.0.2",
      descriptionEn: "Add default route 0.0.0.0/0 via 10.0.0.2",
      deviceId: "R1",
      assertionPath: "staticRoutes.0.nextHop === '10.0.0.2'",
      walkthrough: [
        { deviceId: "R1", command: "ip route 0.0.0.0 0.0.0.0 10.0.0.2", explanation: "기본 경로", explanationEn: "Default route" },
      ],
    },
    {
      id: 3,
      description: "Floating backup via 10.0.0.3 AD 210",
      descriptionEn: "Add floating default via 10.0.0.3 with AD 210",
      deviceId: "R1",
      assertionPath: "staticRoutes.1.ad === 210",
      walkthrough: [
        { deviceId: "R1", command: "ip route 0.0.0.0 0.0.0.0 10.0.0.3 210", explanation: "백업 AD 210", explanationEn: "Backup AD 210" },
        { deviceId: "R1", command: "end", explanation: "종료", explanationEn: "End" },
        { deviceId: "R1", command: "wr", explanation: "저장", explanationEn: "Save" },
      ],
    },
  ],
};

/** 5. OSPFv2 */
export const examOspf: LabScenario = {
  id: "exam-ospfv2",
  pattern: "OSPFv2 (Single Area)",
  title: "OSPFv2 Single Area",
  description: "OSPF 1, RID, network, passive-interface.",
  descriptionEn: "Enable OSPF process 1, set router-id, advertise networks, make an interface passive.",
  requireSave: true,
  devices: [
    { id: "R1", type: "router", position: { x: 200, y: 140 }, initialConfig: rt("R1") },
  ],
  links: [],
  tasks: [
    {
      id: 1,
      description: "Gi0/0 172.16.0.1/24 up",
      descriptionEn: "Configure Gi0/0 172.16.0.1/24 and enable",
      deviceId: "R1",
      assertionPath: "interfaces.GigabitEthernet0/0.ip === '172.16.0.1'",
      walkthrough: [
        { deviceId: "R1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "R1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        { deviceId: "R1", command: "interface g0/0", explanation: "LAN", explanationEn: "LAN" },
        { deviceId: "R1", command: "ip address 172.16.0.1 255.255.255.0", explanation: "주소", explanationEn: "Address" },
        { deviceId: "R1", command: "no shutdown", explanation: "up", explanationEn: "Up" },
        { deviceId: "R1", command: "exit", explanation: "나가기", explanationEn: "Exit" },
      ],
    },
    {
      id: 2,
      description: "OSPF 1 RID 1.1.1.1 + network + passive g0/1",
      descriptionEn: "OSPF 1 with router-id 1.1.1.1, network statement, passive-interface g0/1",
      deviceId: "R1",
      assertionPath: "ospf.routerId === '1.1.1.1'",
      walkthrough: [
        { deviceId: "R1", command: "router ospf 1", explanation: "OSPF 프로세스", explanationEn: "OSPF process" },
        { deviceId: "R1", command: "router-id 1.1.1.1", explanation: "RID", explanationEn: "Router-ID" },
        { deviceId: "R1", command: "network 172.16.0.0 0.0.0.255 area 0", explanation: "네트워크 선언", explanationEn: "Network statement" },
        { deviceId: "R1", command: "passive-interface g0/1", explanation: "패시브", explanationEn: "Passive iface" },
        { deviceId: "R1", command: "end", explanation: "종료", explanationEn: "End" },
        { deviceId: "R1", command: "wr", explanation: "저장", explanationEn: "Save" },
      ],
    },
  ],
};

/** 6. Extended ACL */
export const examAcl: LabScenario = {
  id: "exam-extended-acl",
  pattern: "Extended ACL",
  title: "Extended ACL",
  description: "ACL 100으로 HTTP 차단 후 Gi0/0 in에 적용.",
  descriptionEn: "Create extended ACL 100 to deny HTTP to a host and apply it inbound on Gi0/0.",
  requireSave: true,
  devices: [{ id: "R1", type: "router", position: { x: 220, y: 140 }, initialConfig: rt("R1") }],
  links: [],
  tasks: [
    {
      id: 1,
      description: "ACL 100 deny tcp any host 10.1.1.10 eq 80",
      descriptionEn: "Create ACL 100 denying TCP any to host 10.1.1.10 eq 80",
      deviceId: "R1",
      assertionPath: "acls.100.0.port === '80'",
      walkthrough: [
        { deviceId: "R1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "R1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        {
          deviceId: "R1",
          command: "access-list 100 deny tcp any host 10.1.1.10 eq 80",
          explanation: "HTTP 차단",
          explanationEn: "Deny HTTP",
        },
        { deviceId: "R1", command: "access-list 100 permit ip any any", explanation: "나머지 허용", explanationEn: "Permit rest" },
      ],
    },
    {
      id: 2,
      description: "Gi0/0에 ACL 100 in 적용",
      descriptionEn: "Apply ACL 100 inbound on Gi0/0",
      deviceId: "R1",
      assertionPath: "interfaces.GigabitEthernet0/0.accessGroupIn === '100'",
      walkthrough: [
        { deviceId: "R1", command: "interface g0/0", explanation: "인터페이스", explanationEn: "Interface" },
        { deviceId: "R1", command: "ip access-group 100 in", explanation: "인바운드 적용", explanationEn: "Apply inbound" },
        { deviceId: "R1", command: "end", explanation: "종료", explanationEn: "End" },
        { deviceId: "R1", command: "wr", explanation: "저장", explanationEn: "Save" },
      ],
    },
  ],
};

/** 7. PAT */
export const examPat: LabScenario = {
  id: "exam-pat",
  pattern: "NAT / PAT",
  title: "NAT Overload (PAT)",
  description: "inside/outside + ACL + overload.",
  descriptionEn: "Mark inside/outside, match ACL 1, and overload on the outside interface.",
  requireSave: true,
  devices: [{ id: "R1", type: "router", position: { x: 220, y: 140 }, initialConfig: rt("R1") }],
  links: [],
  tasks: [
    {
      id: 1,
      description: "Gi0/0 inside, Gi0/1 outside",
      descriptionEn: "Set Gi0/0 ip nat inside and Gi0/1 ip nat outside",
      deviceId: "R1",
      assertionPath: "interfaces.GigabitEthernet0/0.natSide === 'inside'",
      walkthrough: [
        { deviceId: "R1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "R1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        { deviceId: "R1", command: "interface g0/0", explanation: "LAN", explanationEn: "LAN" },
        { deviceId: "R1", command: "ip nat inside", explanation: "inside", explanationEn: "Inside" },
        { deviceId: "R1", command: "interface g0/1", explanation: "WAN", explanationEn: "WAN" },
        { deviceId: "R1", command: "ip nat outside", explanation: "outside", explanationEn: "Outside" },
        { deviceId: "R1", command: "exit", explanation: "나가기", explanationEn: "Exit" },
      ],
    },
    {
      id: 2,
      description: "ACL 1 + overload on Gi0/1",
      descriptionEn: "Match ACL 1 and overload NAT on Gi0/1",
      deviceId: "R1",
      assertionPath: "nat.insideSource.overload === true",
      walkthrough: [
        { deviceId: "R1", command: "access-list 1 permit 192.168.1.0 0.0.0.255", explanation: "내부 대역", explanationEn: "Inside subnet" },
        {
          deviceId: "R1",
          command: "ip nat inside source list 1 interface g0/1 overload",
          explanation: "PAT",
          explanationEn: "PAT overload",
        },
        { deviceId: "R1", command: "end", explanation: "종료", explanationEn: "End" },
        { deviceId: "R1", command: "wr", explanation: "저장", explanationEn: "Save" },
      ],
    },
  ],
};

/** 8. SSH */
export const examSsh: LabScenario = {
  id: "exam-ssh",
  pattern: "SSH Remote Access",
  title: "SSH Remote Access",
  description: "domain, RSA 2048, SSH v2, user, VTY SSH only.",
  descriptionEn: "Configure domain-name, RSA modulus 2048, SSH version 2, a local user, and VTY transport input ssh.",
  requireSave: true,
  devices: [{ id: "R1", type: "router", position: { x: 220, y: 140 }, initialConfig: rt("R1") }],
  links: [],
  tasks: [
    {
      id: 1,
      description: "domain + RSA modulus 2048 + SSH version 2 + user admin",
      descriptionEn: "Set domain-name, generate RSA modulus 2048, force SSH version 2, and create username admin secret Cisco123",
      deviceId: "R1",
      assertionPath: "rsaBits === 2048",
      walkthrough: [
        { deviceId: "R1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "R1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        { deviceId: "R1", command: "hostname R1", explanation: "호스트 이름", explanationEn: "Hostname" },
        { deviceId: "R1", command: "ip domain-name lab.local", explanation: "도메인", explanationEn: "Domain" },
        { deviceId: "R1", command: "crypto key generate rsa modulus 2048", explanation: "2048비트 키", explanationEn: "Generate 2048-bit keys" },
        { deviceId: "R1", command: "ip ssh version 2", explanation: "SSH 버전 2", explanationEn: "SSH version 2" },
        { deviceId: "R1", command: "username admin privilege 15 secret Cisco123", explanation: "로컬 계정", explanationEn: "Local user" },
        { deviceId: "R1", command: "enable secret AdminSecret99", explanation: "enable secret", explanationEn: "Enable secret" },
      ],
    },
    {
      id: 2,
      description: "VTY 0 15 login local + transport input ssh + exec-timeout 5 0",
      descriptionEn: "On line vty 0 15 use login local, transport input ssh, and exec-timeout 5 0",
      deviceId: "R1",
      assertionPath: "vty.transportInput === 'ssh'",
      walkthrough: [
        { deviceId: "R1", command: "line vty 0 15", explanation: "VTY", explanationEn: "VTY lines" },
        { deviceId: "R1", command: "login local", explanation: "로컬 로그인", explanationEn: "Login local" },
        { deviceId: "R1", command: "transport input ssh", explanation: "SSH만", explanationEn: "SSH only" },
        { deviceId: "R1", command: "exec-timeout 5 0", explanation: "5분 유휴 로그아웃", explanationEn: "Idle timeout 5 minutes" },
        { deviceId: "R1", command: "end", explanation: "종료", explanationEn: "End" },
        { deviceId: "R1", command: "show ip ssh", explanation: "SSH 확인", explanationEn: "Check SSH" },
        { deviceId: "R1", command: "wr", explanation: "저장", explanationEn: "Save" },
      ],
    },
  ],
};

/** 9. DHCP */
export const examDhcp: LabScenario = {
  id: "exam-dhcp",
  pattern: "DHCP Server & Relay",
  title: "DHCP Server & Relay",
  description: "excluded, pool, helper-address.",
  descriptionEn: "Exclude addresses, create a DHCP pool, and set a helper-address on Gi0/1.",
  requireSave: true,
  devices: [{ id: "R1", type: "router", position: { x: 220, y: 140 }, initialConfig: rt("R1") }],
  links: [],
  tasks: [
    {
      id: 1,
      description: "DHCP pool LAN with network + default-router",
      descriptionEn: "Exclude .1-.10, create pool LAN for 192.168.10.0/24 with default-router 192.168.10.1",
      deviceId: "R1",
      assertionPath: "dhcp.pools.LAN.defaultRouter === '192.168.10.1'",
      walkthrough: [
        { deviceId: "R1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "R1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        {
          deviceId: "R1",
          command: "ip dhcp excluded-address 192.168.10.1 192.168.10.10",
          explanation: "예약 구간",
          explanationEn: "Excluded range",
        },
        { deviceId: "R1", command: "ip dhcp pool LAN", explanation: "풀 생성", explanationEn: "Create pool" },
        { deviceId: "R1", command: "network 192.168.10.0 255.255.255.0", explanation: "네트워크", explanationEn: "Network" },
        { deviceId: "R1", command: "default-router 192.168.10.1", explanation: "게이트웨이", explanationEn: "Default router" },
        { deviceId: "R1", command: "exit", explanation: "풀 종료", explanationEn: "Exit pool" },
      ],
    },
    {
      id: 2,
      description: "Gi0/1 helper-address 192.168.10.1",
      descriptionEn: "Set ip helper-address 192.168.10.1 on Gi0/1",
      deviceId: "R1",
      assertionPath: "interfaces.GigabitEthernet0/1.helperAddress === '192.168.10.1'",
      walkthrough: [
        { deviceId: "R1", command: "interface g0/1", explanation: "릴레이 포트", explanationEn: "Relay port" },
        { deviceId: "R1", command: "ip helper-address 192.168.10.1", explanation: "헬퍼", explanationEn: "Helper" },
        { deviceId: "R1", command: "end", explanation: "종료", explanationEn: "End" },
        { deviceId: "R1", command: "wr", explanation: "저장", explanationEn: "Save" },
      ],
    },
  ],
};

/** 10. Troubleshooting */
export const examTroubleshoot: LabScenario = {
  id: "exam-troubleshoot",
  pattern: "Troubleshooting",
  title: "Troubleshooting Lab",
  description: "의도된 오류 3개 수정: Native 불일치, shutdown 포트, OSPF RID 누락.",
  descriptionEn: "Fix three planted faults: wrong native VLAN, shutdown trunk port, missing OSPF router-id.",
  requireSave: false,
  devices: [
    {
      id: "SW1",
      type: "switch",
      position: { x: 80, y: 120 },
      initialConfig: sw("SW1", (c) => {
        c.interfaces["GigabitEthernet0/1"].mode = "trunk";
        c.interfaces["GigabitEthernet0/1"].nativeVlan = 1; // should be 99
        c.interfaces["GigabitEthernet0/2"].mode = "trunk";
        c.interfaces["GigabitEthernet0/2"].shutdown = true; // fault
      }),
    },
    {
      id: "R1",
      type: "router",
      position: { x: 340, y: 120 },
      initialConfig: rt("R1", (c) => {
        c.interfaces["GigabitEthernet0/0"].ip = "10.0.0.1";
        c.interfaces["GigabitEthernet0/0"].mask = "255.255.255.0";
        c.interfaces["GigabitEthernet0/0"].shutdown = false;
        c.ospf = { processId: 1, networks: ["10.0.0.0 0.0.0.255 area 0"], passiveInterfaces: [] };
        // missing router-id
      }),
    },
  ],
  links: [{ source: "SW1", sourceInt: "GigabitEthernet0/1", target: "R1", targetInt: "GigabitEthernet0/0" }],
  tasks: [
    {
      id: 1,
      description: "SW1 Gi0/1 Native VLAN을 99로",
      descriptionEn: "Change SW1 Gi0/1 native VLAN to 99",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/1.nativeVlan === 99",
      walkthrough: [
        { deviceId: "SW1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "SW1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        { deviceId: "SW1", command: "interface g0/1", explanation: "트렁크", explanationEn: "Trunk" },
        { deviceId: "SW1", command: "switchport trunk native vlan 99", explanation: "Native 수정", explanationEn: "Fix native" },
        { deviceId: "SW1", command: "exit", explanation: "나가기", explanationEn: "Exit" },
      ],
    },
    {
      id: 2,
      description: "SW1 Gi0/2 no shutdown",
      descriptionEn: "Bring SW1 Gi0/2 up with no shutdown",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/2.shutdown === false",
      walkthrough: [
        { deviceId: "SW1", command: "interface g0/2", explanation: "다운된 포트", explanationEn: "Down port" },
        { deviceId: "SW1", command: "no shutdown", explanation: "살림", explanationEn: "No shut" },
        { deviceId: "SW1", command: "end", explanation: "종료", explanationEn: "End" },
      ],
    },
    {
      id: 3,
      description: "R1 OSPF router-id 1.1.1.1",
      descriptionEn: "Set R1 OSPF router-id to 1.1.1.1",
      deviceId: "R1",
      assertionPath: "ospf.routerId === '1.1.1.1'",
      walkthrough: [
        { deviceId: "R1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "R1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        { deviceId: "R1", command: "router ospf 1", explanation: "OSPF", explanationEn: "OSPF" },
        { deviceId: "R1", command: "router-id 1.1.1.1", explanation: "RID 추가", explanationEn: "Add RID" },
        { deviceId: "R1", command: "end", explanation: "종료", explanationEn: "End" },
      ],
    },
  ],
};

/** 11. Named ACL and VTY access-class */
export const examNamedAcl: LabScenario = {
  id: "exam-named-acl",
  pattern: "Named ACL & VTY",
  title: "Named Extended ACL",
  description: "BLOCK_WEB으로 HTTP를 막고, VTY는 access-class로 관리자만 허용.",
  descriptionEn: "Deny HTTP with named ACL BLOCK_WEB, then limit VTY SSH with access-class 10.",
  requireSave: true,
  day: 14,
  devices: [{ id: "R1", type: "router", position: { x: 220, y: 140 }, initialConfig: rt("R1") }],
  links: [],
  tasks: [
    {
      id: 1,
      description: "Named ACL BLOCK_WEB: 192.168.10.0/24에서 10.1.1.50 TCP 80 차단, 나머지 허용",
      descriptionEn: "Create BLOCK_WEB denying TCP from 192.168.10.0/24 to host 10.1.1.50 eq 80, then permit ip any any",
      deviceId: "R1",
      assertionPath: "acls.BLOCK_WEB.0.port === '80'",
      walkthrough: [
        { deviceId: "R1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "R1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        { deviceId: "R1", command: "ip access-list extended BLOCK_WEB", explanation: "이름 있는 확장 ACL", explanationEn: "Named extended ACL" },
        { deviceId: "R1", command: "deny tcp 192.168.10.0 0.0.0.255 host 10.1.1.50 eq 80", explanation: "HTTP 차단", explanationEn: "Deny HTTP" },
        { deviceId: "R1", command: "permit ip any any", explanation: "나머지 허용", explanationEn: "Permit the rest" },
        { deviceId: "R1", command: "exit", explanation: "ACL 모드 종료", explanationEn: "Leave ACL mode" },
      ],
    },
    {
      id: 2,
      description: "Gi0/0에 BLOCK_WEB in 적용",
      descriptionEn: "Apply BLOCK_WEB inbound on Gi0/0",
      deviceId: "R1",
      assertionPath: "interfaces.GigabitEthernet0/0.accessGroupIn === 'BLOCK_WEB'",
      walkthrough: [
        { deviceId: "R1", command: "interface g0/0", explanation: "출발지 쪽 포트", explanationEn: "Port nearest the source" },
        { deviceId: "R1", command: "ip access-group BLOCK_WEB in", explanation: "인터페이스는 access-group", explanationEn: "Interfaces use access-group" },
        { deviceId: "R1", command: "exit", explanation: "나가기", explanationEn: "Exit" },
      ],
    },
    {
      id: 3,
      description: "VTY에 access-class 10 in, 관리자 192.168.99.5만 허용",
      descriptionEn: "Permit only host 192.168.99.5 with ACL 10 and apply access-class 10 in on the VTY lines",
      deviceId: "R1",
      assertionPath: "vty.accessClass === '10'",
      walkthrough: [
        { deviceId: "R1", command: "access-list 10 permit host 192.168.99.5", explanation: "표준 ACL", explanationEn: "Standard ACL" },
        { deviceId: "R1", command: "line vty 0 15", explanation: "VTY", explanationEn: "VTY lines" },
        { deviceId: "R1", command: "access-class 10 in", explanation: "VTY는 access-class", explanationEn: "VTY uses access-class" },
        { deviceId: "R1", command: "end", explanation: "종료", explanationEn: "End" },
        { deviceId: "R1", command: "wr", explanation: "저장", explanationEn: "Save" },
      ],
    },
  ],
};

/** 12. Port security, DHCP snooping, DAI */
export const examL2Security: LabScenario = {
  id: "exam-l2-security",
  pattern: "Port Security & Snooping",
  title: "Layer 2 Security",
  description: "Access 포트 보안, DHCP snooping, DAI trust.",
  descriptionEn: "Enable port security on an access port, DHCP snooping, and DAI, trusting only the uplink.",
  requireSave: true,
  day: 15,
  devices: [{ id: "SW1", type: "switch", position: { x: 220, y: 140 }, initialConfig: sw("SW1") }],
  links: [],
  tasks: [
    {
      id: 1,
      description: "Gi0/1 access + port-security maximum 2 sticky restrict",
      descriptionEn: "On Gi0/1 set access mode, port security maximum 2, sticky MAC, violation restrict",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/1.portSecurityViolation === 'restrict'",
      walkthrough: [
        { deviceId: "SW1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "SW1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        { deviceId: "SW1", command: "interface g0/1", explanation: "액세스 포트", explanationEn: "Access port" },
        { deviceId: "SW1", command: "switchport mode access", explanation: "Access 먼저", explanationEn: "Access mode first" },
        { deviceId: "SW1", command: "switchport port-security", explanation: "포트 보안", explanationEn: "Port security" },
        { deviceId: "SW1", command: "switchport port-security maximum 2", explanation: "최대 2", explanationEn: "Maximum 2" },
        { deviceId: "SW1", command: "switchport port-security mac-address sticky", explanation: "sticky", explanationEn: "Sticky" },
        { deviceId: "SW1", command: "switchport port-security violation restrict", explanation: "restrict", explanationEn: "Restrict" },
        { deviceId: "SW1", command: "exit", explanation: "나가기", explanationEn: "Exit" },
      ],
    },
    {
      id: 2,
      description: "VLAN 10 DHCP snooping + DAI, Gi0/3만 trust",
      descriptionEn: "Enable DHCP snooping and DAI on VLAN 10, trust only uplink Gi0/3, and disable option 82",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/3.dhcpSnoopingTrust === true",
      walkthrough: [
        { deviceId: "SW1", command: "ip dhcp snooping", explanation: "스누핑 켜기", explanationEn: "Enable snooping" },
        { deviceId: "SW1", command: "ip dhcp snooping vlan 10", explanation: "VLAN 10", explanationEn: "VLAN 10" },
        { deviceId: "SW1", command: "no ip dhcp snooping information option", explanation: "Option 82 끄기", explanationEn: "Disable option 82" },
        { deviceId: "SW1", command: "ip arp inspection vlan 10", explanation: "DAI", explanationEn: "DAI" },
        { deviceId: "SW1", command: "interface g0/3", explanation: "업링크", explanationEn: "Uplink" },
        { deviceId: "SW1", command: "ip dhcp snooping trust", explanation: "DHCP trust", explanationEn: "DHCP trust" },
        { deviceId: "SW1", command: "ip arp inspection trust", explanation: "DAI trust", explanationEn: "DAI trust" },
        { deviceId: "SW1", command: "end", explanation: "종료", explanationEn: "End" },
        { deviceId: "SW1", command: "wr", explanation: "저장", explanationEn: "Save" },
      ],
    },
  ],
};

/** 13. Day 20 access edge and IPv6 static */
export const examDay20: LabScenario = {
  id: "exam-day20-edge",
  pattern: "Voice VLAN & IPv6 Static",
  title: "Access Edge and IPv6 Route",
  description: "Voice VLAN, PortFast, BPDU Guard, IPv6 link-local 정적 경로.",
  descriptionEn: "Set voice VLAN, PortFast, and BPDU Guard, then add an IPv6 static route with a link-local next hop.",
  requireSave: true,
  day: 20,
  devices: [
    { id: "SW1", type: "switch", position: { x: 80, y: 140 }, initialConfig: sw("SW1") },
    { id: "R1", type: "router", position: { x: 360, y: 140 }, initialConfig: rt("R1") },
  ],
  links: [],
  tasks: [
    {
      id: 1,
      description: "SW1 Gi0/1 access VLAN 10, voice 100, PortFast, BPDU Guard",
      descriptionEn: "On SW1 Gi0/1 set access VLAN 10, voice VLAN 100, PortFast, and BPDU Guard",
      deviceId: "SW1",
      assertionPath: "interfaces.GigabitEthernet0/1.voiceVlan === 100",
      walkthrough: [
        { deviceId: "SW1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "SW1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        { deviceId: "SW1", command: "interface g0/1", explanation: "액세스", explanationEn: "Access port" },
        { deviceId: "SW1", command: "switchport mode access", explanation: "Access", explanationEn: "Access" },
        { deviceId: "SW1", command: "switchport access vlan 10", explanation: "데이터 VLAN", explanationEn: "Data VLAN" },
        { deviceId: "SW1", command: "switchport voice vlan 100", explanation: "음성 VLAN", explanationEn: "Voice VLAN" },
        { deviceId: "SW1", command: "spanning-tree portfast", explanation: "PortFast", explanationEn: "PortFast" },
        { deviceId: "SW1", command: "spanning-tree bpduguard enable", explanation: "BPDU Guard", explanationEn: "BPDU Guard" },
        { deviceId: "SW1", command: "end", explanation: "종료", explanationEn: "End" },
        { deviceId: "SW1", command: "wr", explanation: "저장", explanationEn: "Save" },
      ],
    },
    {
      id: 2,
      description: "R1 ipv6 unicast-routing + link-local 정적 경로",
      descriptionEn: "On R1 enable ipv6 unicast-routing and add ipv6 route 2001:DB8:20::/64 g0/0 FE80::2",
      deviceId: "R1",
      assertionPath: "ipv6Routes.0.nextHop === 'FE80::2'",
      walkthrough: [
        { deviceId: "R1", command: "enable", explanation: "특권", explanationEn: "Enable" },
        { deviceId: "R1", command: "configure terminal", explanation: "설정", explanationEn: "Config" },
        { deviceId: "R1", command: "ipv6 unicast-routing", explanation: "IPv6 라우팅", explanationEn: "IPv6 routing" },
        { deviceId: "R1", command: "ipv6 route 2001:DB8:20::/64 g0/0 FE80::2", explanation: "출구와 FE80", explanationEn: "Exit interface and link-local" },
        { deviceId: "R1", command: "end", explanation: "종료", explanationEn: "End" },
        { deviceId: "R1", command: "wr", explanation: "저장", explanationEn: "Save" },
      ],
    },
  ],
};

export const examLabs: LabScenario[] = [
  examVlanTrunk,
  examEtherchannel,
  examRoas,
  examStaticRoute,
  examOspf,
  examAcl,
  examPat,
  examSsh,
  examDhcp,
  examTroubleshoot,
  examNamedAcl,
  examL2Security,
  examDay20,
];

/** Map chapter day → closest built-in exam pattern for deep links. */
export const dayToExamLabId: Record<number, string> = {
  1: "exam-ssh",
  2: "exam-ssh",
  3: "exam-static-route",
  4: "exam-dhcp",
  5: "exam-vlan-trunk",
  6: "exam-troubleshoot",
  7: "exam-etherchannel",
  8: "exam-troubleshoot",
  9: "exam-static-floating",
  10: "exam-ospfv2",
  11: "exam-pat",
  12: "exam-ssh",
  13: "exam-ssh",
  14: "exam-named-acl",
  15: "exam-l2-security",
  16: "exam-ssh",
  17: "exam-ssh",
  18: "exam-ssh",
  19: "exam-troubleshoot",
  20: "exam-day20-edge",
  21: "exam-troubleshoot",
};

export function examLabById(id: string) {
  return examLabs.find((lab) => lab.id === id);
}

export function examLabForDay(day: number) {
  const id = dayToExamLabId[day];
  return id ? examLabById(id) : undefined;
}
