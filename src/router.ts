import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './pages/HomeView.vue'
import CreateAgentView from './pages/CreateAgentView.vue'
import AgentWorkspaceView from './pages/AgentWorkspaceView.vue'
import AgentSettingsView from './pages/AgentSettingsView.vue'
import AgentOrchestrationView from './pages/AgentOrchestrationView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/agents/create', name: 'create-agent', component: CreateAgentView },
    { path: '/agents/orchestration', name: 'agent-orchestration', component: AgentOrchestrationView },
    { path: '/agents/:id', name: 'agent-workspace', component: AgentWorkspaceView },
    { path: '/agents/:id/settings', name: 'agent-settings', component: AgentSettingsView },
  ],
})

export default router