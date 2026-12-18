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
  channelGroup?: { id: number; mode: "active" | "passive" | "on" };
};

export type DeviceConfig = {
  hostname: string;
  vlans: Record<number, { name: string }>;
  interfaces: Record<string, InterfaceConfig>;
  staticRoutes: Array<{ network: string; mask: string; nextHop: string }>;
  ospf?: {
    processId: number;
    routerId?: string;
    networks: string[];
    passiveInterfaces: string[];
  };
};

export type IosMode =
  | "user"
  | "priv"
  | "config"
  | "config-if"
  | "config-vlan"
  | "config-router";

export type DeviceRuntime = {
  id: string;
  type: DeviceType;
  running: DeviceConfig;
  startup: DeviceConfig;
  mode: IosMode;
  /** Active interface / vlan / ospf context for sub-modes */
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

export type LabTask = {
  id: number;
  description: string;
  deviceId: string;
  /** JS-like assertion against DeviceConfig, e.g. "vlans.10.name === 'Sales'" */
  assertionPath: string;
};

export type LabScenario = {
  id: string;
  title: string;
  description: string;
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
          "Vlan1": { shutdown: true },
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
  };
}
