export type RedRoomFill = number

declare module 'claude-code' {
  interface PluginState {
    'red-room': { fill: RedRoomFill; warned: number }
  }
}
