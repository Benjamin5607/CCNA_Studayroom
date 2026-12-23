export type DeviceType = "router" | "switch";

export type InterfaceConfig = {
  ip?: string;
  mask?: string;
  shutdown: boolean;
  mode?: "access" | "trunk";
  accessVlan?: number;
  nativeVlan?: number;
  allowedVlans?: string;
  description?: string;
  encapsulationVlan?: number;
  natSide?: "inside" | "outside";
  helperAddress?: string;
  accessGroupIn?: string;
  accessGroupOut?: string;
  channelGroup?: { id: number; mode: "active" | "passive" | "on" };
  voiceVlan?: number;
  portfast?: boolean;
  bpduguard?: boolean;
  portSecurity?: boolean;
  portSecurityMax?: number;
  portSecuritySticky?: boolean;
  portSecurityViolation?: "shutdown" | "restrict" | "protect";
  dhcpSnoopingTrust?: boolean;
  arpInspectionTrust?: boolean;
  ospfNetwork?: "point-to-point" | "broadcast";
};

export type AclEntry = {
  seq?: number;
  action: "permit" | "deny";
  protocol: string;
  source: string;
  sourceWildcard?: string;
  destination?: string;
  destinationWildcard?: string;
  port?: string;
};

export type DeviceConfig = {
  hostname: string;
  domainName?: string;
  username?: { name: string; secret: string };
  rsaBits?: number;
  sshVersion?: number;
  enableSecret?: string;
  passwordEncryption?: boolean;
  banner?: string;
  aaaNewModel?: boolean;
  aaaLogin?: string;
  dhcpSnooping?: boolean;
  dhcpSnoopingVlans?: number[];
  dhcpSnoopingInfo?: boolean;
  arpInspectionVlans?: number[];
  ipv6UnicastRouting?: boolean;
  ipv6Routes?: Array<{ prefix: string; exit?: string; nextHop?: string }>;
  vty?: { transportInput?: string; loginLocal?: boolean; password?: string; accessClass?: string; execTimeout?: string };
  vlans: Record<number, { name: string }>;
  interfaces: Record<string, InterfaceConfig>;
  staticRoutes: Array<{ network: string; mask: string; nextHop: string; ad?: number }>;
  ospf?: {
    processId: number;
    routerId?: string;
    networks: string[];
    passiveInterfaces: string[];
  };
  acls?: Record<string, AclEntry[]>;
  nat?: {
    insideSource?: { list: string; interface: string; overload: boolean };
  };
  dhcp?: {
    excluded: string[];
    pools: Record<
      string,
      { network: string; mask: string; defaultRouter?: string; dnsServer?: string }
    >;
  };
};

export type IosMode =
  | "user"
  | "priv"
  | "config"
  | "config-if"
  | "config-vlan"
  | "config-router"
  | "config-line"
  | "config-dhcp"
  | "config-ext-nacl";

export type DeviceRuntime = {
  id: string;
  type: DeviceType;
  running: DeviceConfig;
  startup: DeviceConfig;
  mode: IosMode;
  /** Active interface / vlan / ospf / line / pool context for sub-modes */
  context?: string;
};

export type LabDevice = {
  id: string;
  type: DeviceType;
  position: { x: number; y: number };
  initialConfig: DeviceConfig;
};

export type LabLink = {
  source: string;
  sourceInt: string;
  target: string;
  targetInt: string;
};

export type WalkthroughStep = {
  deviceId: string;
  command: string;
  explanation: string;
  explanationEn?: string;
};

export type LabTask = {
  id: number;
  /** Korean (or default) description */
  description: string;
  /** English exam stem — preferred in Exam mode */
  descriptionEn?: string;
  deviceId: string;
  /** JS-like assertion against DeviceConfig, e.g. "vlans.10.name === 'Sales'" */
  assertionPath: string;
  walkthrough?: WalkthroughStep[];
};

export type StudyMode = "guided" | "exam";

export type LabScenario = {
  id: string;
  title: string;
  /** Pattern bank label, e.g. "VLAN & Trunking" */
  pattern?: string;
  description: string;
  descriptionEn?: string;
  devices: LabDevice[];
  links: LabLink[];
  tasks: LabTask[];
  requireSave: boolean;
  day?: number;
};

export type GradeResult = {
  taskId: number;
  pass: boolean;
  detail: string;
};

export type CommandNode = {
  name: string;
  help: string;
  modes?: IosMode[];
  children?: CommandNode[];
};

export function cloneConfig(config: DeviceConfig): DeviceConfig {
  return structuredClone(config);
}

export function emptyConfig(hostname: string, type: DeviceType): DeviceConfig {
  const interfaces: Record<string, InterfaceConfig> =
    type === "switch"
      ? {
          "GigabitEthernet0/1": { shutdown: false, mode: "access", accessVlan: 1 },
          "GigabitEthernet0/2": { shutdown: false, mode: "access", accessVlan: 1 },
          "GigabitEthernet0/3": { shutdown: false, mode: "access", accessVlan: 1 },
          Vlan1: { shutdown: true },
        }
      : {
          "GigabitEthernet0/0": { shutdown: true },
          "GigabitEthernet0/1": { shutdown: true },
        };
  return {
    hostname,
    vlans: { 1: { name: "default" } },
    interfaces,
    staticRoutes: [],
    acls: {},
    dhcp: { excluded: [], pools: {} },
  };
}
