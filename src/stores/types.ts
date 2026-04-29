export interface HTTPToolConfig {
  url: string
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  headers: Record<string, string>
  query_params: Record<string, string>
  body?: any
}

export interface ToolDefinition {
  type: 'http' | 'delegate'
  name: string
  description: string
  config: HTTPToolConfig
}

export interface Agent {
  id: string
  name: string
  description: string
  system_prompt: string
  model: string
  tools: ToolDefinition[]
  created_by: string
  created_at: string
  last_accessed_at: string
  expires_at: string
}

export interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface CreateAgentRequest {
  name: string
  description: string
  system_prompt: string
  model: string
  tools?: ToolDefinition[]
}