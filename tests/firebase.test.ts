// tests/firebase.test.ts
import { describe, it, expect } from 'vitest'
import { buildFcmMessage } from '../src/main/firebase'
import { FcmPayload } from '../src/shared/types'

describe('buildFcmMessage', () => {
  it('notification 타입이면 notification 필드를 포함한다', () => {
    const payload: FcmPayload = {
      token: 'test-token',
      messageType: 'notification',
      notification: { title: '제목', body: '내용' },
      data: { key1: 'value1' },
    }
    const msg = buildFcmMessage(payload)
    expect(msg.token).toBe('test-token')
    expect(msg.notification).toEqual({ title: '제목', body: '내용' })
    expect(msg.data).toEqual({ key1: 'value1' })
  })

  it('data 타입이면 notification 필드를 포함하지 않는다', () => {
    const payload: FcmPayload = {
      token: 'test-token',
      messageType: 'data',
      data: { action: 'refresh' },
    }
    const msg = buildFcmMessage(payload)
    expect(msg.token).toBe('test-token')
    expect(msg.notification).toBeUndefined()
    expect(msg.data).toEqual({ action: 'refresh' })
  })

  it('data가 비어있으면 data 필드를 포함하지 않는다', () => {
    const payload: FcmPayload = {
      token: 'test-token',
      messageType: 'notification',
      notification: { title: '제목', body: '내용' },
      data: {},
    }
    const msg = buildFcmMessage(payload)
    expect(msg.data).toBeUndefined()
  })

  it('notification 타입이지만 notification이 없으면 notification 필드를 포함하지 않는다', () => {
    const payload: FcmPayload = {
      token: 'test-token',
      messageType: 'notification',
    }
    const msg = buildFcmMessage(payload)
    expect(msg.notification).toBeUndefined()
  })
})
