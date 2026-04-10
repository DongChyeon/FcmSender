// src/main/ipc/preset.ts
import { ipcMain } from 'electron'
import Store from 'electron-store'
import { Preset } from '../../shared/types'

interface StoreSchema {
  serviceAccountPath: string
  presets: Preset[]
}

export function listPresets(store: Store<StoreSchema>): Preset[] {
  return store.get('presets')
}

export function savePreset(store: Store<StoreSchema>, preset: Preset): void {
  const presets = store.get('presets')
  const idx = presets.findIndex((p) => p.name === preset.name)
  if (idx >= 0) {
    presets[idx] = preset
  } else {
    presets.push(preset)
  }
  store.set('presets', presets)
}

export function deletePreset(store: Store<StoreSchema>, name: string): void {
  store.set('presets', store.get('presets').filter((p) => p.name !== name))
}

export function registerPresetHandlers(store: Store<StoreSchema>): void {
  ipcMain.handle('preset:list', () => listPresets(store))
  ipcMain.handle('preset:save', (_event, preset: Preset) => {
    savePreset(store, preset)
    return { success: true }
  })
  ipcMain.handle('preset:delete', (_event, name: string) => {
    deletePreset(store, name)
    return { success: true }
  })
}
