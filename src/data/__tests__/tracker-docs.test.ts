import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { ALL_TRACKERS } from "@/data/trackers"

const ROOT = path.resolve(__dirname, "../../..")
const README = fs.readFileSync(path.join(ROOT, "README.md"), "utf8")
const ADD_TRACKER_DOC = fs.readFileSync(
  path.join(ROOT, "docs/kb/docs/trackers/adding-a-tracker.md"),
  "utf8"
)
const ACTIVE = ALL_TRACKERS.filter((tracker) => !tracker.draft)
const DRAFTS = ALL_TRACKERS.filter((tracker) => tracker.draft)

function rowFor(name: string): RegExp {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  return new RegExp(`^\\| ${escaped} \\|`, "m")
}

describe("tracker documentation coverage", () => {
  it("counts the active and draft trackers in the README and tracker guide", () => {
    const counts = `**${ACTIVE.length} active trackers** and ${DRAFTS.length} draft entries`
    expect(README).toContain(counts)
    expect(ADD_TRACKER_DOC).toContain(counts)
  })

  it("lists every active and draft tracker in the README table", () => {
    for (const tracker of ALL_TRACKERS) {
      expect(README, tracker.name).toMatch(rowFor(tracker.name))
    }
  })

  it("lists every active and draft tracker in the Add a Tracker guide", () => {
    for (const tracker of ALL_TRACKERS) {
      expect(ADD_TRACKER_DOC, tracker.name).toMatch(rowFor(tracker.name))
    }
  })
})
