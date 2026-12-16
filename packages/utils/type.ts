export type AgentEvent = { type: "text"; delta: string }
  | { type: "tool_use"; name: string; input: Record<string, unknown> }
  | { type: "tool_result"; output: string; isError?: boolean };

export type Agent = (prompt:string,signal:AbortSignal)=>AsyncGenerator<AgentEvent>