import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Agent, Message } from './types'

export const usePlaygroundStore = defineStore('playground', () => {
  const agents = ref<Agent[]>([])
  const activeAgentId = ref<string | null>(null)
  const activeConversationId = ref<string | null>(null)
  const conversations = ref<Map<string, Message[]>>(new Map())
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const activeAgent = computed(() => agents.value.find(a => a.id === activeAgentId.value))
  const activeConversation = computed(() => activeConversationId.value ? conversations.value.get(activeConversationId.value) : [])

  async function createAgent(data: { name: string; description: string; systemPrompt: string; model: string; tools?: any[] }) {
    isLoading.value = true
    error.value = null
    try {
      const response = await fetch('/playground/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!response.ok) throw new Error('Failed to create agent')
      const agent = await response.json()
      agents.value.push(agent)
      return agent
    } catch (e: any) {
      error.value = e.message
      throw e
    } finally {
      isLoading.value = false
    }
  }

  async function getAgent(agentId: string) {
    const response = await fetch(`/playground/agents/${agentId}`)
    if (!response.ok) throw new Error('Agent not found')
    const agent = await response.json()
    const idx = agents.value.findIndex(a => a.id === agentId)
    if (idx >= 0) agents.value[idx] = agent
    else agents.value.push(agent)
    return agent
  }

  async function deleteAgent(agentId: string) {
    const response = await fetch(`/playground/agents/${agentId}`, { method: 'DELETE' })
    if (!response.ok) throw new Error('Failed to delete agent')
    agents.value = agents.value.filter(a => a.id !== agentId)
    if (activeAgentId.value === agentId) activeAgentId.value = null
  }

  function setActiveAgent(agentId: string) {
    activeAgentId.value = agentId
  }

  async function sendMessage(message: string) {
    if (!activeAgentId.value) throw new Error('No active agent')
    isLoading.value = true

    const convId = activeConversationId.value || crypto.randomUUID()
    activeConversationId.value = convId

    if (!conversations.value.has(convId)) {
      conversations.value.set(convId, [])
    }

    const conversation = conversations.value.get(convId)!
    conversation.push({ role: 'user', content: message, timestamp: new Date() })

    try {
      const response = await fetch('/playground/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_id: activeAgentId.value,
          conversation_id: convId,
          message
        })
      })

      if (!response.ok) throw new Error('Failed to send message')

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let assistantMessage = ''

      while (reader) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        const lines = chunk.split('\n')

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = JSON.parse(line.slice(6))
            if (data.event === 'token') {
              assistantMessage += data.data
            } else if (data.event === 'status') {
              // Handle status
            } else if (data.event === 'done') {
              conversation.push({ role: 'assistant', content: assistantMessage, timestamp: new Date() })
            } else if (data.event === 'error') {
              error.value = data.data
            }
          }
        }
      }
    } catch (e: any) {
      error.value = e.message
    } finally {
      isLoading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    agents,
    activeAgentId,
    activeAgent,
    activeConversationId,
    activeConversation,
    isLoading,
    error,
    createAgent,
    getAgent,
    deleteAgent,
    setActiveAgent,
    sendMessage,
    clearError
  }
})