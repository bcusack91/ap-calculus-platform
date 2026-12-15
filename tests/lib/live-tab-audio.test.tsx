// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, waitFor } from '@testing-library/react'
import { JitsiEmbed, meetingConfig } from '@/components/LiveSessionMedia'

// Sharing a tab's audio kills the sharer's mic in 8x8's current build, so
// students are never offered it. Teachers keep it (videos with sound).
describe('tab audio in live lessons', () => {
  afterEach(() => {
    cleanup()
    delete window.JitsiMeetExternalAPI
  })

  const configSentFor = async (allowTabAudio: boolean) => {
    const created = vi.fn()
    window.JitsiMeetExternalAPI = class {
      constructor(_domain: string, options: Record<string, unknown>) { created(options.configOverwrite) }
      dispose() {}
      executeCommand() {}
      addListener() {}
    }
    render(
      <JitsiEmbed
        conference={{ domain: '8x8.vc', appId: 'app', room: 'app/room', jwt: 'jwt' }}
        displayName="Maya"
        allowTabAudio={allowTabAudio}
      />,
    )
    await waitFor(() => expect(created).toHaveBeenCalledTimes(1))
    return created.mock.calls[0][0]
  }

  it('turns tab audio off for students', async () => {
    expect(await configSentFor(false)).toMatchObject({ testing: { testMode: true } })
  })

  it('leaves the teacher’s call as it was', async () => {
    expect(await configSentFor(true)).not.toHaveProperty('testing')
  })

  it('still controls the join screen', () => {
    expect(meetingConfig({ skipPrejoin: true, allowTabAudio: false })).toMatchObject({
      prejoinConfig: { enabled: false }, prejoinPageEnabled: false, disableDeepLinking: true,
    })
  })
})
