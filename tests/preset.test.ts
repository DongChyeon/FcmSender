// tests/preset.test.ts
import { describe, it, expect } from 'vitest'
import { listPresets, savePreset, deletePreset } from '../src/main/ipc/preset'
import { Preset } from '../src/shared/types'

// electron-store를 흉내내는 인메모리 스텁
function makeStoreStub(initial: Preset[] = []) {
  let presets = [...initial]
  return {
    get: (key: string) => (key === 'presets' ? presets : undefined),
    set: (key: string, value: Preset[]) => { if (key === 'presets') presets = value },
  }
}

describe('listPresets', () => {
  it('저장된 프리셋 목록을 반환한다', () => {
    const stub = makeStoreStub([{ name: 'A', messageType: 'data', data: {} }])
    expect(listPresets(stub as never)).toHaveLength(1)
    expect(listPresets(stub as never)[0].name).toBe('A')
  })
})

describe('savePreset', () => {
  it('새 프리셋을 추가한다', () => {
    const stub = makeStoreStub()
    const preset: Preset = { name: 'New', messageType: 'notification', notification: { title: 'T', body: 'B' } }
    savePreset(stub as never, preset)
    expect(listPresets(stub as never)).toHaveLength(1)
    expect(listPresets(stub as never)[0].name).toBe('New')
  })

  it('같은 이름의 프리셋이 있으면 덮어쓴다', () => {
    const stub = makeStoreStub([{ name: 'Existing', messageType: 'data', data: { k: 'v1' } }])
    savePreset(stub as never, { name: 'Existing', messageType: 'data', data: { k: 'v2' } })
    const list = listPresets(stub as never)
    expect(list).toHaveLength(1)
    expect(list[0].data).toEqual({ k: 'v2' })
  })
})

describe('deletePreset', () => {
  it('이름으로 프리셋을 삭제한다', () => {
    const stub = makeStoreStub([
      { name: 'A', messageType: 'data', data: {} },
      { name: 'B', messageType: 'data', data: {} },
    ])
    deletePreset(stub as never, 'A')
    const list = listPresets(stub as never)
    expect(list).toHaveLength(1)
    expect(list[0].name).toBe('B')
  })

  it('존재하지 않는 이름을 삭제해도 오류가 없다', () => {
    const stub = makeStoreStub([{ name: 'A', messageType: 'data', data: {} }])
    expect(() => deletePreset(stub as never, 'Z')).not.toThrow()
    expect(listPresets(stub as never)).toHaveLength(1)
  })
})
