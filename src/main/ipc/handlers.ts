// src/main/ipc/handlers.ts
import { store } from '../store'
import { registerServiceAccountHandlers } from './serviceAccount'
import { registerFcmHandlers } from './fcm'
import { registerPresetHandlers } from './preset'

export function registerAllHandlers(): void {
  registerServiceAccountHandlers()
  registerFcmHandlers()
  registerPresetHandlers(store)
}
