<template>
  <div class="orchestration-view corkboard-bg" style="position: relative; width: 100%; height: 100%; overflow: hidden; background-color: var(--color-background);">
    <!-- Toolbar -->
    <div class="toolbar">
      <div class="toolbar-group">
        <button class="toolbar-btn toolbar-btn--primary" @click="addNode">
          <span class="material-symbols-outlined" style="font-size: 16px;">add</span>
          ADD AGENT
        </button>
        <div class="toolbar-divider"></div>
        <button class="toolbar-btn toolbar-btn--ghost">
          <span class="material-symbols-outlined" style="font-size: 16px;">cable</span>
          LINK
        </button>
      </div>
      <div class="toolbar-group">
        <button class="toolbar-icon-btn" title="Fit to View">
          <span class="material-symbols-outlined" style="font-size: 18px;">fit_screen</span>
        </button>
        <button class="toolbar-icon-btn" title="Zoom In">
          <span class="material-symbols-outlined" style="font-size: 18px;">zoom_in</span>
        </button>
      </div>
    </div>

    <!-- SVG Connections Layer -->
    <svg class="connections-layer" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0;">
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#424656" />
        </marker>
        <marker id="arrowhead-active" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#0f62fe" />
        </marker>
      </defs>
      <!-- Connection lines between nodes -->
      <path
        v-for="conn in connections"
        :key="conn.id"
        :d="conn.path"
        fill="none"
        :stroke="conn.active ? '#0f62fe' : '#424656'"
        :stroke-width="conn.active ? 2 : 2"
        :stroke-dasharray="conn.active ? 'none' : '4 4'"
        :marker-end="conn.active ? 'url(#arrowhead-active)' : 'url(#arrowhead)'"
      />
      <!-- Data packets on active connections -->
      <circle
        v-for="(packet, i) in dataPackets"
        :key="'packet-' + i"
        :cx="packet.x"
        :cy="packet.y"
        r="3"
        fill="#b4c5ff"
      />
    </svg>

    <!-- Agent Nodes -->
    <div
      v-for="node in nodes"
      :key="node.id"
      class="agent-node"
      :class="{
        'agent-node--active': node.status === 'generating',
        'agent-node--complete': node.status === 'complete',
      }"
      :style="{ top: node.y + 'px', left: node.x + 'px' }"
    >
      <!-- Node Header -->
      <div class="agent-node__header" :class="{ 'agent-node__header--active': node.status === 'generating' }">
        <div style="display: flex; align-items: center; gap: 8px;">
          <div
            class="status-dot"
            :class="{
              'status-dot--idle': node.status === 'idle',
              'status-dot--generating': node.status === 'generating',
              'status-dot--complete': node.status === 'complete',
            }"
          ></div>
          <span class="font-label-caps text-on-surface" style="letter-spacing: 0.05em;">{{ node.name }}</span>
        </div>
        <span class="material-symbols-outlined" style="font-size: 16px; color: var(--color-on-surface-variant); cursor: pointer; transition: color 150ms ease;">more_horiz</span>
      </div>

      <!-- Node Body -->
      <div class="agent-node__body">
        <div class="node-prop">
          <span class="font-status-label text-on-surface-variant">MODEL</span>
          <span class="font-code-sm text-primary">{{ node.model }}</span>
        </div>
        <div class="node-prop" style="border-bottom: none;">
          <span class="font-status-label text-on-surface-variant">STATUS</span>
          <span
            class="font-code-sm"
            :style="{
              color: node.status === 'idle' ? 'var(--color-tertiary)' :
                     node.status === 'generating' ? '#c084fc' :
                     '#10b981'
            }"
          >{{ node.status === 'idle' ? 'Idle' : node.status === 'generating' ? 'Generating...' : 'Complete' }}</span>
        </div>
        <!-- Progress bar for generating nodes -->
        <div v-if="node.status === 'generating'" class="progress-bar">
          <div class="progress-bar__fill" :style="{ width: node.progress + '%' }"></div>
        </div>
      </div>

      <!-- Connection Ports -->
      <div v-if="node.hasLeftPort" class="port port--left"></div>
      <div v-if="node.hasRightPort" class="port port--right"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface AgentNode {
  id: string
  name: string
  model: string
  status: 'idle' | 'generating' | 'complete'
  x: number
  y: number
  progress: number
  hasLeftPort: boolean
  hasRightPort: boolean
}

const nodes = ref<AgentNode[]>([
  {
    id: 'node-1',
    name: 'WEB SCRAPER',
    model: 'claude-3-haiku',
    status: 'idle',
    x: 60,
    y: 100,
    progress: 0,
    hasLeftPort: false,
    hasRightPort: true,
  },
  {
    id: 'node-2',
    name: 'REASONING ENGINE',
    model: 'gpt-4o-turbo',
    status: 'generating',
    x: 460,
    y: 230,
    progress: 66,
    hasLeftPort: true,
    hasRightPort: true,
  },
  {
    id: 'node-3',
    name: 'JSON FORMATTER',
    model: 'llama-3-8b',
    status: 'complete',
    x: 860,
    y: 130,
    progress: 100,
    hasLeftPort: true,
    hasRightPort: false,
  },
])

const connections = ref([
  {
    id: 'conn-1',
    path: 'M 320 200 C 400 200, 420 330, 460 330',
    active: false,
  },
  {
    id: 'conn-2',
    path: 'M 720 330 C 790 330, 810 230, 860 230',
    active: true,
  },
])

const dataPackets = ref([
  { x: 760, y: 310 },
  { x: 820, y: 265 },
])

let progressInterval: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  // Animate progress bar
  progressInterval = setInterval(() => {
    const genNode = nodes.value.find(n => n.status === 'generating')
    if (genNode) {
      genNode.progress = (genNode.progress + 1) % 100
    }
  }, 100)
})

onUnmounted(() => {
  if (progressInterval) clearInterval(progressInterval)
})

function addNode() {
  const id = `node-${Date.now()}`
  nodes.value.push({
    id,
    name: `AGENT ${nodes.value.length + 1}`,
    model: 'gemini-2.5-flash',
    status: 'idle',
    x: 200 + Math.random() * 400,
    y: 100 + Math.random() * 300,
    progress: 0,
    hasLeftPort: true,
    hasRightPort: true,
  })
}
</script>

<style scoped>
.toolbar {
  position: absolute;
  top: 24px;
  left: 24px;
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 20;
}

.toolbar-group {
  background-color: var(--color-surface-container-high);
  border: 1px solid var(--color-surface-bright);
  border-radius: var(--radius-default);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  padding: 4px;
}

.toolbar-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  font-family: var(--font-family-label-caps);
  font-size: var(--font-size-label-caps);
  letter-spacing: 0.05em;
  font-weight: 600;
  text-transform: uppercase;
  border: none;
  cursor: pointer;
  transition: all 150ms ease;
  border-radius: 2px;
}

.toolbar-btn--primary {
  background-color: var(--color-primary-container);
  color: white;
}

.toolbar-btn--primary:hover {
  background-color: var(--color-inverse-primary);
}

.toolbar-btn--ghost {
  background: none;
  color: var(--color-on-surface);
}

.toolbar-btn--ghost:hover {
  background-color: var(--color-surface-variant);
}

.toolbar-divider {
  width: 1px;
  height: 24px;
  background-color: var(--color-surface-bright);
  margin: 0 8px;
}

.toolbar-icon-btn {
  padding: 6px;
  color: var(--color-on-surface-variant);
  background: none;
  border: none;
  border-radius: 2px;
  cursor: pointer;
  transition: all 150ms ease;
  display: flex;
  align-items: center;
}

.toolbar-icon-btn:hover {
  color: white;
  background-color: var(--color-surface-variant);
}

/* Agent Nodes */
.agent-node {
  position: absolute;
  width: 260px;
  background-color: #1a1a1a;
  border: 1px solid var(--color-surface-bright);
  border-radius: var(--radius-default);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  z-index: 10;
  display: flex;
  flex-direction: column;
  cursor: grab;
  transition: border-color 150ms ease;
}

.agent-node:hover {
  border-color: var(--color-outline);
}

.agent-node--active {
  background-color: #000000;
  border-color: var(--color-primary-container);
  box-shadow: 0 0 15px rgba(15, 98, 254, 0.15);
}

.agent-node__header {
  height: 36px;
  background-color: var(--color-surface-container-highest);
  border-bottom: 1px solid var(--color-surface-bright);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
}

.agent-node__header--active {
  background-color: #111111;
}

.agent-node__body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.node-prop {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(57, 57, 57, 0.5);
}

.node-prop:last-of-type {
  padding-bottom: 0;
  border-bottom: none;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
}

.status-dot--idle {
  background-color: #c8c6c6;
}

.status-dot--generating {
  background-color: #c084fc;
  box-shadow: 0 0 5px #c084fc;
}

.status-dot--complete {
  background-color: #10b981;
}

.progress-bar {
  margin-top: 4px;
  width: 100%;
  height: 4px;
  background-color: var(--color-surface-bright);
  border-radius: 9999px;
  overflow: hidden;
}

.progress-bar__fill {
  height: 100%;
  background-color: #c084fc;
  transition: width 100ms linear;
}

/* Connection Ports */
.port {
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 9999px;
  border: 2px solid var(--color-surface-bright);
  background-color: inherit;
  cursor: crosshair;
  transition: all 150ms ease;
  z-index: 11;
}

.port:hover {
  border-color: var(--color-primary-container);
  background-color: var(--color-primary-container);
}

.port--left {
  left: -6px;
  top: 100px;
}

.port--right {
  right: -6px;
  top: 100px;
}

.agent-node--active .port {
  background-color: #000000;
  border-color: var(--color-primary-container);
}
</style>
