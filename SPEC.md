# CCNA 200-301 Interactive Lab Simulator (One-Pager Spec)

## 1. Project Overview
매일 제공되는 CCNA 학습 자료(Markdown/Text)를 실전 시험(200-301 v1.1)과 유사한 CLI 실습 환경으로 변환하고, 브라우저에서 직접 Cisco IOS 명령어를 입력·채점할 수 있는 **하이브리드 CCNA 실습 웹 앱**.

- **Core Principle:** 터미널 UX(모드 전환, `Tab` 자동완성, `?` 도움말, 설정 저장)는 **결정론적 상태 머신(TypeScript)**으로 0ms 지연 없이 구현하고, 학습 자료의 Lab JSON 변환 및 오답 힌트만 **LLM API**에 위임한다.
- **Constraints:** Zero-cost, Local-first (LocalStorage), PC & 모바일 반응형 지원, 별도 백엔드 서버 없이 Next.js 단독 실행.
- **Repo note:** GitHub Pages(`output: "export"`)라서 LLM은 `cisco_interview` Vercel의 `/api/lab-ai`로 프록시한다. 키는 **Vercel `NVIDIA_API_KEY`**(기존 학습지와 동일)만 사용하며 브라우저에 API 키를 두지 않는다.
- **Integration:** 일자별 Code Lab은 `/lab` 시뮬레이터로 통합한다. 학습지(worksheet)에는 외울 코드와 짧은은 설명만 남긴다.

---

## 2. Tech Stack
- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Terminal UI:** `@xterm/xterm`, `@xterm/addon-fit`
- **Topology UI:** `@xyflow/react` (장비 노드 클릭 시 해당 장비 콘솔로 즉시 전환)
- **State Management:** `zustand` + `persist` (LocalStorage 저장)
- **LLM API:** Vercel `cisco-interview-one` → `/api/lab-ai` (server `NVIDIA_API_KEY`)

---

## 3. Directory Structure
```text
app/lab/page.tsx                 # 메인 워크스페이스
lib/engine/
  iosParser.ts
  iosStateMachine.ts
  commandTree.json
  grader.ts
  types.ts
lib/store/useLabStore.ts
components/lab/
  TopologyView.tsx
  TaskPanel.tsx
  TerminalPane.tsx
  LabImporterModal.tsx
  LabWorkspace.tsx
lib/data/examLabs.ts
lib/lab/ai.ts                    # generate-lab + ai-tutor (client)
```

## 4. Core Data Schemas

### A. Device State (runningConfig / startupConfig)

```typescript
export interface DeviceConfig {
  hostname: string;
  vlans: Record<number, { name: string }>;
  interfaces: Record<string, {
    ip?: string;
    mask?: string;
    shutdown: boolean;
    mode?: 'access' | 'trunk';
    accessVlan?: number;
    nativeVlan?: number;
    allowedVlans?: string;
    channelGroup?: { id: number; mode: 'active' | 'passive' | 'on' };
  }>;
  staticRoutes: Array<{ network: string; mask: string; nextHop: string }>;
  ospf?: { processId: number; routerId?: string; networks: string[]; passiveInterfaces: string[] };
}
```

### B. Lab Scenario (LabJSON)

```typescript
export interface LabScenario {
  id: string;
  title: string;
  description: string;
  devices: Array<{
    id: string;
    type: 'router' | 'switch';
    position: { x: number; y: number };
    initialConfig: DeviceConfig;
  }>;
  links: Array<{ source: string; sourceInt: string; target: string; targetInt: string }>;
  tasks: Array<{
    id: number;
    description: string;
    deviceId: string;
    assertionPath: string;
  }>;
  requireSave: boolean;
}
```

## 5. Deterministic Cisco IOS Engine Requirements

1. 프롬프트 모드 전환: `>`, `#`, `(config)#`, `(config-if)#`, `(config-vlan)#`, `(config-router)#`
2. 축약·Tab·`?` 지원
3. 필수 show: running-config, vlan brief, ip interface brief, ip route, interfaces trunk
4. grader 부분 점수 + requireSave 시 wr 검증

## 6. UI / UX Layout

- Top Bar: 랩 선택, + 일일 자료로 랩 생성, Grade, 8분 타이머
- Left 45%: Topology + TaskPanel
- Right 55%: 장비 탭 + TerminalPane

## 7. Phased Implementation Plan

- Phase 1: Scaffold & IOS Core + unit tests
- Phase 2: Terminal & Topology UI + sample labs
- Phase 3: Grader & Persistence
- Phase 4: LLM generate-lab + ai-tutor

## 8. Execution Rules for AI Agent

- 각 Phase 완료 후 `npm run build` 검증
- xterm.js는 `dynamic(..., { ssr: false })`
- 외부 DB·로그인 추가 금지

## 9. Exam-Style Lab Bank & Guided/Exam Mode (Addendum)

### A. Study Mode Toggle (`mode: 'guided' | 'exam'`)
- **Guided Mode (따라하기):**
  - 각 Task 하단에 `Walkthrough` 아코디언 제공.
  - 현재 장비에서 입력해야 할 명령어를 한 줄씩 순서대로 하이라이트(`expectedCommand`)하고, 사용자가 터미널에 정확히 입력(축약형 허용)하면 자동으로 다음 명령어 스텝으로 넘어감.
- **Exam Mode (실전):**
  - Walkthrough 숨김, 영문 실전 시험 지문 표시, 8분 타이머 활성화, 채점 버튼 클릭 시에만 결과 공개.

### B. Extended `LabScenario` Schema
각 Task에 아래 필드를 추가한다:
```ts
walkthrough: Array<{
  deviceId: string;
  command: string;      // 예: "switchport trunk native vlan 99"
  explanation: string;  // 예: "트렁크 포트의 네이티브 VLAN을 99로 변경"
  explanationEn?: string;
}>;
descriptionEn?: string; // English exam stem (primary in Exam mode)
```

### C. Built-in CCNA Exam Pattern Bank (`lib/data/examLabs.ts`)
- `sampleLabs.ts`를 대체하여 CCNA 200-301 핵심 기출 유형 10종(VLAN/Trunk, LACP EtherChannel, Router-on-a-Stick, Static/Floating Route, OSPFv2, Extended ACL, PAT, SSH, DHCP, Troubleshooting)의 JSON 시나리오를 기본 탑재한다.
- 모든 랩은 실제 시험과 동일하게 영문 Task 지문을 기본으로 하고, 한국어 번역 토글 버튼을 제공한다.

### D. Updated `/api/lab-ai` Behavior
- 사용자가 매일 학습 자료를 붙여넣으면 단순 요약 랩이 아니라, CCNA 200-301 실전 시험 스타일의 영문 시나리오(Task 3~4개 + Walkthrough 정답 명령어 포함) JSON으로 변환한다.
- "변형 문제 생성 (Randomize)" 버튼 클릭 시 현재 랩의 IP 대역, VLAN ID, 인터페이스 번호만 다르게 재생성해 반복 숙달을 지원한다.
