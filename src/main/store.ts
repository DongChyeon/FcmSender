// src/main/store.ts

import Store from 'electron-store'
import { Preset } from '../shared/types'

interface StoreSchema {
  serviceAccountPath: string
  presets: Preset[]
  tokens: string[]
}

export const store = new Store<StoreSchema>({
  defaults: {
    serviceAccountPath: '',
    presets: [],
    tokens: [],
  },
})
