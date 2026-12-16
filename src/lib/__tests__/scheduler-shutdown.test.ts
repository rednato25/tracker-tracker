// src/lib/__tests__/scheduler-shutdown.test.ts
//
// The SIGTERM handler must zero the keys in the signal's own tick, block any
// later start, and leave the exit to Next, whose handler drains requests first.

// @vitest-environment node

import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest"
import {
  isTrackerPollingRunning,
  startTrackerPolling,
  stopTrackerPolling,
} from "@/lib/tracker-scheduler"

vi.mock("@/lib/tracker-scheduler", () => ({
  startTrackerPolling: vi.fn(),
  stopTrackerPolling: vi.fn(),
  isTrackerPollingRunning: vi.fn(() => false),
}))

vi.mock("@/lib/download-client-scheduler", () => ({
  startClientScheduler: vi.fn(),
  stopClientScheduler: vi.fn(),
  ensureClientSchedulerRunning: vi.fn(),
}))

vi.mock("@/lib/backup-scheduler", () => ({
  startBackupScheduler: vi.fn(),
  stopBackupScheduler: vi.fn(),
}))

vi.mock("@/lib/digest", () => ({
  runDigestIfDue: vi.fn(),
}))

vi.mock("@/lib/db/ensure-indexes", () => ({
  ensureIndexes: vi.fn(async () => undefined),
}))

vi.mock("@/lib/restore-lock", () => ({
  withBackgroundRestoreGuard: vi.fn(
    async (_label: string, run: () => Promise<unknown>) => run()
  ),
}))

vi.mock("node-cron", () => ({
  default: {
    schedule: vi.fn(() => ({ stop: vi.fn() })),
  },
}))

vi.mock("@/lib/logger", () => ({
  log: {
    debug: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  },
}))

const gt = globalThis as Record<string, unknown>
let onSigterm: (signal: NodeJS.Signals) => void
let scheduler: typeof import("@/lib/scheduler")

beforeAll(async () => {
  // Called directly, never emitted: the worker has SIGTERM listeners of its own.
  const before = process.listeners("SIGTERM")
  scheduler = await import("@/lib/scheduler")
  const added = process.listeners("SIGTERM").filter((listener) => !before.includes(listener))
  expect(added).toHaveLength(1)
  onSigterm = added[0] as (signal: NodeJS.Signals) => void
})

afterAll(() => {
  if (onSigterm) process.off("SIGTERM", onSigterm)
})

beforeEach(() => {
  vi.clearAllMocks()
  scheduler._resetShutdownForTest()
})

afterEach(() => {
  scheduler._resetShutdownForTest()
  gt.__schedulerTask = null
  gt.__backupSchedulerTask = null
  gt.__clientHeartbeatTask = null
  gt.__clientDeepPollTask = null
})

describe("SIGTERM handler in scheduler.ts", () => {
  it("stops the schedulers and never exits while Next drains requests", () => {
    const exit = vi.spyOn(process, "exit").mockImplementation((() => undefined) as never)

    onSigterm("SIGTERM")

    expect(stopTrackerPolling).toHaveBeenCalledTimes(1)
    expect(exit).not.toHaveBeenCalled()
    exit.mockRestore()
  })

  it("ensureSchedulerRunning starts nothing after SIGTERM", () => {
    onSigterm("SIGTERM")

    scheduler.ensureSchedulerRunning("ab".repeat(32))

    expect(startTrackerPolling).not.toHaveBeenCalled()
    expect(isTrackerPollingRunning).not.toHaveBeenCalled()
  })

  it("startScheduler starts nothing after SIGTERM", () => {
    onSigterm("SIGTERM")

    scheduler.startScheduler(Buffer.alloc(32, 0xab))

    expect(startTrackerPolling).not.toHaveBeenCalled()
  })

  // Lockdown, restore and a password change stop the schedulers and then start
  // them again, so a plain stop must not block the next start.
  it("still starts after a stopScheduler that no SIGTERM preceded", () => {
    scheduler.stopScheduler()
    scheduler.startScheduler(Buffer.alloc(32, 0xab))

    expect(startTrackerPolling).toHaveBeenCalledTimes(1)
  })
})
