import { describe, expect, it } from "vitest"
import { getTrackerBySlug } from "@/data/tracker-registry"
import {
  evaluateRankGoal,
  evaluateRequirementGroup,
  type RankGoalInput,
  type RankGroupResult,
  type RankObservationMap,
  rankDefinitionForSlug,
} from "@/lib/rank-goals"

const NOW = new Date("2026-10-30T12:00:00.000Z")
const GiB = 1024 ** 3
const TiB = 1024 ** 4
const DAY = 86_400

type Values = Partial<Record<keyof RankObservationMap, number>>

function observations(values: Values): RankObservationMap {
  return Object.fromEntries(
    Object.entries(values).map(([metric, value]) => [
      metric,
      {
        value,
        freshness: "fresh" as const,
        source: "api" as const,
        observedAt: NOW.toISOString(),
      },
    ])
  ) as RankObservationMap
}

function inputFor(slug: string, values: Values): RankGoalInput {
  const entry = getTrackerBySlug(slug)
  if (!entry) throw new Error(`registry entry missing for ${slug}`)
  return {
    userClasses: entry.userClasses,
    rankPaths: entry.rankPaths,
    currentRank: null,
    observations: observations(values),
    now: NOW,
    joinedAt: null,
    structuredGoals: rankDefinitionForSlug(slug)?.goals ?? {},
  }
}

function evaluate(slug: string, target: string, values: Values): RankGroupResult {
  const input = inputFor(slug, values)
  const goal = input.structuredGoals?.[target]
  if (!goal) throw new Error(`${slug} has no structured goal for ${target}`)
  return evaluateRequirementGroup(goal, input, target)
}

describe("P35 structured rank requirements", () => {
  it("MyAnonaMouse: Power User meets the published age, upload and ratio thresholds", () => {
    const result = evaluate("myanonamouse", "Power User", {
      accountAgeDays: 28,
      uploadedBytes: 25 * GiB,
      accountRatio: 2,
    })
    expect(result.status).toBe("met")
  })

  it("OnlyEncodes: Explorer meets numeric thresholds and seed-size classes stay unknown", () => {
    const explorer = evaluate("onlyencodes", "Explorer", {
      accountAgeDays: 30,
      uploadedBytes: 1 * TiB,
      accountRatio: 0.4,
    })
    expect(explorer.status).toBe("met")

    const trailblazer = evaluate("onlyencodes", "Trailblazer", {
      accountAgeDays: 60,
      uploadedBytes: 5 * TiB,
      accountRatio: 0.4,
    })
    expect(trailblazer.status).toBe("unknown")
    expect(trailblazer.progress).toEqual({ met: 3, unmet: 0, unknown: 1, total: 4 })

    const shortTrailblazer = evaluate("onlyencodes", "Trailblazer", {
      accountAgeDays: 31,
      uploadedBytes: 3.07 * TiB,
      accountRatio: 0.4,
      seedSizeBytes: 1.87 * TiB,
    })
    expect(shortTrailblazer.status).toBe("unmet")
    expect(shortTrailblazer.progress).toEqual({ met: 2, unmet: 2, unknown: 0, total: 4 })
    expect(shortTrailblazer.conditions.map((condition) => condition.status)).toEqual([
      "unmet",
      "unmet",
      "met",
      "met",
    ])
  })

  it("RetroToon World: Toon Hero meets the confirmed thresholds and Toon Superstar is met at 89 days", () => {
    const hero = evaluate("retrotoon", "Toon Hero", {
      accountAgeDays: 14,
      uploadedBytes: 50 * GiB,
      accountRatio: 1.05,
    })
    expect(hero.status).toBe("met")

    const superstar = evaluate("retrotoon", "Toon Superstar", {
      accountAgeDays: 89,
      uploadedBytes: 1.32 * TiB,
      accountRatio: 2.5,
    })
    expect(superstar.status).toBe("met")
  })

  it("Upload.cx: Member does not exist and the seed, upload-count and combined ladders evaluate", () => {
    const entry = getTrackerBySlug("uploadcx")
    expect(entry?.userClasses.some((userClass) => userClass.name.toLowerCase() === "member")).toBe(
      false
    )

    expect(evaluate("uploadcx", "User", { accountRatio: 0.6 }).status).toBe("met")

    const seeder = evaluate("uploadcx", "Seeder", {
      uploadedBytes: 10 * TiB,
      accountRatio: 0.8,
      accountAgeDays: 30,
      averageSeedTimeSeconds: 30 * DAY,
      seedSizeBytes: 5 * TiB,
    })
    expect(seeder.status).toBe("met")

    const sharer = evaluate("uploadcx", "Sharer", {
      accountRatio: 0.8,
      accountAgeDays: 30,
      averageSeedTimeSeconds: 30 * DAY,
      uploads: 50,
    })
    expect(sharer.status).toBe("met")

    const legend = evaluate("uploadcx", "Legend", {
      uploadedBytes: 150 * TiB,
      accountRatio: 2,
      accountAgeDays: 730,
      averageSeedTimeSeconds: 180 * DAY,
      seedSizeBytes: 50 * TiB,
      uploads: 1000,
    })
    expect(legend.status).toBe("met")
  })

  it("Upload.cx: the parallel ladders branch at User without a single automatic next class", () => {
    const input = inputFor("uploadcx", {})
    const result = evaluateRankGoal({ ...input, currentRank: "User" })
    expect(result.nextRank).toBeNull()
    expect(result.nextRankReason).toMatch(/branches here/)
  })

  it("Zenith: Bulker evaluates age, uploads, seed size and seed time", () => {
    const bulker = evaluate("zenith", "Bulker", {
      accountAgeDays: 30,
      uploads: 100,
    })
    expect(bulker.status).toBe("unknown")
    expect(bulker.progress).toEqual({ met: 2, unmet: 0, unknown: 2, total: 4 })

    const complete = evaluate("zenith", "Bulker", {
      accountAgeDays: 30,
      uploads: 100,
      seedSizeBytes: 512 * GiB,
      averageSeedTimeSeconds: 14 * 86_400,
    })
    expect(complete.status).toBe("met")
  })

  it("Zenith: Explorer splits into the upload and seedsize paths", () => {
    const entry = getTrackerBySlug("zenith")
    expect(entry?.rankPaths?.map((path) => path.id)).toEqual(["upload", "seedsize"])

    const input = inputFor("zenith", {})
    const result = evaluateRankGoal({ ...input, currentRank: "Explorer" })
    expect(result.nextRank).toBeNull()
    expect(result.nextRankReason).toMatch(/branches here/)
  })

  it("seedpool: every automatic class needs ratio 1.00 and Pool needs the seed-size check", () => {
    expect(evaluate("seedpool", "User", { accountRatio: 0.99 }).status).toBe("unmet")
    expect(evaluate("seedpool", "User", { accountRatio: 1.0 }).status).toBe("met")

    const pool = evaluate("seedpool", "Pool", { accountAgeDays: 30, accountRatio: 1.0 })
    expect(pool.status).toBe("unknown")
    expect(pool.progress).toEqual({ met: 2, unmet: 0, unknown: 1, total: 3 })
  })

  it("V3X: level and XP now evaluate the class thresholds", () => {
    const second = evaluate("v3x", "Second rôle", {
      level: 10,
      xp: 11088,
    })
    expect(second.status).toBe("met")

    const shortPalme = evaluate("v3x", "Palme d'Or", {
      level: 69,
      xp: 1641648,
    })
    expect(shortPalme.status).toBe("unmet")
  })

  it("GazelleGames: achievement points evaluate the class ladder", () => {
    const gamer = evaluate("gazellegames", "Gamer", {
      achievementPoints: 600,
    })
    expect(gamer.status).toBe("met")

    const shortGod = evaluate("gazellegames", "Gaming God", {
      achievementPoints: 5999,
    })
    expect(shortGod.status).toBe("unmet")
  })

  it("Yu-Scene: User needs ratio 0.70 and the seed ladder uses the corrected ratios", () => {
    expect(evaluate("yuscene", "User", { accountRatio: 0.69 }).status).toBe("unmet")
    expect(evaluate("yuscene", "User", { accountRatio: 0.7 }).status).toBe("met")

    const power = evaluate("yuscene", "PowerUser", {
      accountAgeDays: 30,
      uploadedBytes: 1 * TiB,
      accountRatio: 0.7,
    })
    expect(power.status).toBe("met")

    const seeder = evaluate("yuscene", "Seeder", {
      accountAgeDays: 30,
      accountRatio: 0.7,
    })
    expect(seeder.status).toBe("unknown")
    expect(seeder.progress).toEqual({ met: 2, unmet: 0, unknown: 1, total: 3 })

    const titan = evaluate("yuscene", "Titan", {
      accountAgeDays: 365,
      accountRatio: 5,
      averageSeedTimeSeconds: 180 * DAY,
      seedSizeBytes: 40 * TiB,
    })
    expect(titan.status).toBe("met")
  })

  it("CarPT: Power User needs more than 40,000 seeding points", () => {
    const power = evaluate("carpt", "Power User", {
      accountAgeDays: 28,
      downloadedBytes: 200 * GiB,
      accountRatio: 2.1,
    })
    expect(power.status).toBe("unknown")
    expect(power.progress).toEqual({ met: 3, unmet: 0, unknown: 1, total: 4 })

    const exact = evaluate("carpt", "Power User", {
      accountAgeDays: 28,
      downloadedBytes: 200 * GiB,
      accountRatio: 2.1,
      seedingPoints: 40_000,
    })
    expect(exact.status).toBe("unmet")

    const complete = evaluate("carpt", "Power User", {
      accountAgeDays: 28,
      downloadedBytes: 200 * GiB,
      accountRatio: 2.1,
      seedingPoints: 40_001,
    })
    expect(complete.status).toBe("met")
  })

  it("FileList: Power User meets the clear thresholds, Addict is met at 4.85 and Elite is unmet", () => {
    const power = evaluate("filelist", "Power User", {
      accountAgeDays: 28,
      uploadedBytes: 25 * GiB,
      accountRatio: 1.06,
    })
    expect(power.status).toBe("met")

    const addictValues = {
      accountAgeDays: 182,
      uploadedBytes: 500 * GiB,
      accountRatio: 4.85,
    }
    expect(evaluate("filelist", "Addict", addictValues).status).toBe("met")
    expect(evaluate("filelist", "Elite", addictValues).status).toBe("unmet")
  })

  it("M-Team: Power User meets strict greater-than thresholds and Elite User needs more age", () => {
    const power = evaluate("mteam", "Power User", {
      accountAgeDays: 29,
      downloadedBytes: 200 * GiB + 1,
      accountRatio: 2.1,
    })
    expect(power.status).toBe("met")

    const elite = evaluate("mteam", "Elite User", {
      accountAgeDays: 29,
      downloadedBytes: 200 * GiB + 1,
      accountRatio: 2.1,
    })
    expect(elite.status).toBe("unmet")
  })

  it("M-Team: the login deadline is 40 days and unmodelable rules stay as notes", () => {
    const entry = getTrackerBySlug("mteam")
    expect(entry?.rules?.loginIntervalDays).toBe(40)

    const unresolved = entry?.rankUnresolved ?? []
    expect(unresolved.some((note) => note.startsWith("The first-30-days newbie assessment"))).toBe(
      true
    )
    expect(unresolved.some((note) => note.startsWith("The minimum ratio is tiered"))).toBe(true)
  })

  it("AvistaZ: Member meets the upload, ratio and age thresholds", () => {
    const member = evaluate("avistaz", "Member", {
      accountAgeDays: 7,
      uploadedBytes: 5 * GiB,
      accountRatio: 1.0,
    })
    expect(member.status).toBe("met")
  })

  it("AvistaZ: Member is the highest automatic class and Leech sits below the ladder", () => {
    const entry = getTrackerBySlug("avistaz")
    const automatic =
      entry?.userClasses
        .filter((userClass) => !userClass.outsideLadder)
        .map((userClass) => userClass.name) ?? []
    expect(automatic).toEqual(["Newbie", "Member"])
    expect(entry?.userClasses.find((userClass) => userClass.name === "Leech")?.outsideLadder).toBe(
      "below"
    )
  })

  it("DigitalCore: Sentinel meets its numeric thresholds and Viceroy needs more age", () => {
    const sentinel = evaluate("digitalcore", "Sentinel", {
      accountAgeDays: 14,
      uploadedBytes: 50 * GiB,
      accountRatio: 1.05,
    })
    expect(sentinel.status).toBe("met")

    const viceroy = evaluate("digitalcore", "Viceroy", {
      accountAgeDays: 14,
      uploadedBytes: 50 * GiB,
      accountRatio: 1.05,
    })
    expect(viceroy.status).toBe("unmet")
  })

  it("DigitalCore: Sentry reads its upload as 1200 GiB, not 1.2 TiB", () => {
    const sentry = evaluate("digitalcore", "Sentry", {
      accountAgeDays: 210,
      uploadedBytes: 1200 * GiB,
      accountRatio: 1.1,
    })
    expect(sentry.status).toBe("met")
  })

  it("DreadVault: Wanderer meets numeric thresholds and Shadow Walker needs seed checks", () => {
    const wanderer = evaluate("dreadvault", "Wanderer", {
      accountAgeDays: 30,
      uploadedBytes: 1 * TiB,
      accountRatio: 0.4,
    })
    expect(wanderer.status).toBe("met")

    const shadow = evaluate("dreadvault", "Shadow Walker", {
      accountAgeDays: 30,
      accountRatio: 0.4,
    })
    expect(shadow.status).toBe("unknown")
    // Seed size, average seed time and the 5-upload minimum from the Groups page.
    expect(shadow.progress).toEqual({ met: 2, unmet: 0, unknown: 3, total: 5 })
  })

  it("SeedCore: PowerUser meets numeric thresholds and Seeder needs seed checks", () => {
    const power = evaluate("seedcore", "PowerUser", {
      accountAgeDays: 30,
      uploadedBytes: 1 * TiB,
      accountRatio: 0.4,
    })
    expect(power.status).toBe("met")

    const seeder = evaluate("seedcore", "Seeder", {
      accountAgeDays: 30,
      accountRatio: 0.4,
    })
    expect(seeder.status).toBe("unknown")
    expect(seeder.progress).toEqual({ met: 2, unmet: 0, unknown: 2, total: 4 })
  })

  it("Retro Movies Club: Film Buff meets numeric thresholds and Superstar needs seed checks", () => {
    const filmBuff = evaluate("retromoviesclub", "Film Buff", {
      accountAgeDays: 30,
      uploadedBytes: 1 * TiB,
      accountRatio: 0.4,
    })
    expect(filmBuff.status).toBe("met")

    const superstar = evaluate("retromoviesclub", "Superstar", {
      accountAgeDays: 30,
      accountRatio: 0.4,
    })
    expect(superstar.status).toBe("unknown")
    expect(superstar.progress).toEqual({ met: 2, unmet: 0, unknown: 2, total: 4 })
  })

  it("Portugas: Mouro requires a ratio strictly above 0.40", () => {
    expect(evaluate("portugas", "Mouro", { accountRatio: 0.4 }).status).toBe("unmet")
    expect(evaluate("portugas", "Mouro", { accountRatio: 0.41 }).status).toBe("met")
  })

  it("Portugas: Hispanus meets the published thresholds and Portuga needs more upload", () => {
    const hispanus = evaluate("portugas", "Hispanus", {
      accountAgeDays: 90,
      uploadedBytes: 250 * GiB,
      accountRatio: 1.25,
    })
    expect(hispanus.status).toBe("met")

    const portugas = evaluate("portugas", "Portuga", {
      accountAgeDays: 90,
      uploadedBytes: 250 * GiB,
      accountRatio: 1.25,
    })
    expect(portugas.status).toBe("unmet")
  })

  it("RetroFlix: Movie Lover needs the age, download and ratio at once", () => {
    const met = evaluate("retroflix", "Movie Lover", {
      accountAgeDays: 28,
      downloadedBytes: 50 * GiB,
      accountRatio: 1.05,
    })
    expect(met.status).toBe("met")

    const tooYoung = evaluate("retroflix", "Movie Lover", {
      accountAgeDays: 27,
      downloadedBytes: 50 * GiB,
      accountRatio: 1.05,
    })
    expect(tooYoung.status).toBe("unmet")
  })

  it("RetroFlix: Film Dummy is any one of the five demotion bands, not all of them", () => {
    // 60 GiB downloaded with a 0.45 ratio trips only the first band: over 50 GB
    // with ratio under 0.40 is false, so the member keeps their class.
    const safe = evaluate("retroflix", "Film Dummy", {
      downloadedBytes: 60 * GiB,
      accountRatio: 0.45,
    })
    expect(safe.status).toBe("unmet")

    // 900 GiB with a 0.75 ratio trips the fifth band.
    const demoted = evaluate("retroflix", "Film Dummy", {
      downloadedBytes: 900 * GiB,
      accountRatio: 0.75,
    })
    expect(demoted.status).toBe("met")
  })

  it("SpeedApp: Power User needs age, upload and ratio together", () => {
    const met = evaluate("speedapp", "Power User", {
      accountAgeDays: 90,
      uploadedBytes: 200 * GiB,
      accountRatio: 2,
    })
    expect(met.status).toBe("met")

    const short = evaluate("speedapp", "Power User", {
      accountAgeDays: 90,
      uploadedBytes: 199 * GiB,
      accountRatio: 2,
    })
    expect(short.status).toBe("unmet")
  })

  it("CZTeam: Elite evaluates completed seeds and total seed time, not just their text", () => {
    // Both conditions used to be non-numeric, so a member who met all six
    // thresholds still read as "3 of 6, 2 unknown" and could never be met.
    const met = evaluate("czteam", "CZTeam Elite", {
      accountAgeDays: 90,
      uploadedBytes: 1 * TiB,
      accountRatio: 2,
      averageSeedTimeSeconds: 25 * DAY,
      completedSeeds: 50,
      totalSeedTimeSeconds: 2 * 365 * DAY,
    })
    expect(met.status).toBe("met")
    expect(met.progress).toEqual({ met: 6, unmet: 0, unknown: 0, total: 6 })

    const shortSeeds = evaluate("czteam", "CZTeam Elite", {
      accountAgeDays: 90,
      uploadedBytes: 1 * TiB,
      accountRatio: 2,
      averageSeedTimeSeconds: 25 * DAY,
      completedSeeds: 49,
      totalSeedTimeSeconds: 2 * 365 * DAY,
    })
    expect(shortSeeds.status).toBe("unmet")
    expect(shortSeeds.progress).toEqual({ met: 5, unmet: 1, unknown: 0, total: 6 })

    const shortSeedTime = evaluate("czteam", "CZTeam Elite", {
      accountAgeDays: 90,
      uploadedBytes: 1 * TiB,
      accountRatio: 2,
      averageSeedTimeSeconds: 25 * DAY,
      completedSeeds: 50,
      totalSeedTimeSeconds: 2 * 365 * DAY - 1,
    })
    expect(shortSeedTime.status).toBe("unmet")
  })

  it("CZTeam: the seed figures stay unknown when the sidebar was not read", () => {
    const result = evaluate("czteam", "CZTeam Elite", {
      accountAgeDays: 90,
      uploadedBytes: 1 * TiB,
      accountRatio: 2,
      averageSeedTimeSeconds: 25 * DAY,
    })
    expect(result.status).toBe("unknown")
    expect(result.progress).toEqual({ met: 4, unmet: 0, unknown: 2, total: 6 })
  })

  it("OldToons: PowerUser keeps the real-upload row unknown because the API reports only total upload", () => {
    const result = evaluate("oldtoons", "PowerUser", {
      accountAgeDays: 30,
      uploadedBytes: 1 * TiB,
      accountRatio: 0.4,
    })
    expect(result.status).toBe("unknown")
    expect(result.progress).toEqual({ met: 3, unmet: 0, unknown: 1, total: 4 })
  })

  it("OldToons: SuperUser needs 5 TiB total upload and 60 days", () => {
    const short = evaluate("oldtoons", "SuperUser", {
      accountAgeDays: 60,
      uploadedBytes: 5 * TiB - 1,
      accountRatio: 0.4,
    })
    expect(short.status).toBe("unmet")

    const met = evaluate("oldtoons", "SuperUser", {
      accountAgeDays: 60,
      uploadedBytes: 5 * TiB,
      accountRatio: 0.4,
    })
    expect(met.progress).toEqual({ met: 3, unmet: 0, unknown: 1, total: 4 })
  })

  it("OldToons: the seeding ranks use seeding size and average seed time", () => {
    const seeder = evaluate("oldtoons", "Seeder", {
      accountAgeDays: 30,
      accountRatio: 0.4,
      seedSizeBytes: 5 * TiB,
      averageSeedTimeSeconds: 30 * DAY,
    })
    expect(seeder.status).toBe("met")
    expect(seeder.progress).toEqual({ met: 4, unmet: 0, unknown: 0, total: 4 })

    const archivist = evaluate("oldtoons", "Archivist", {
      accountAgeDays: 90,
      accountRatio: 0.4,
      seedSizeBytes: 10 * TiB,
      averageSeedTimeSeconds: 60 * DAY,
    })
    expect(archivist.status).toBe("met")
  })

  it("OldToons: the rule page sets the Hit and Run seed time to 48 hours", () => {
    const entry = getTrackerBySlug("oldtoons")
    expect(entry?.rankProgression).toBe("automatic")
    expect(entry?.rules?.minimumRatio).toBe(0.4)
    expect(entry?.rules?.seedTimeHours).toBe(48)
    expect(
      entry?.userClasses.find((userClass) => userClass.name === "Seeder")?.structured
    ).toBeDefined()
  })

  it("Blutopia: the upload and seeder tracks evaluate from User", () => {
    const upload = evaluate("blutopia", "BluUser", {
      accountAgeDays: 30,
      uploadedBytes: 1 * TiB,
    })
    expect(upload.status).toBe("met")

    const seeder = evaluate("blutopia", "BluSeeder", {
      accountAgeDays: 30,
      seedSizeBytes: 5 * TiB,
      averageSeedTimeSeconds: 30 * DAY,
    })
    expect(seeder.status).toBe("met")

    const shortLegend = evaluate("blutopia", "BluLegend", {
      accountAgeDays: 30,
      uploadedBytes: 49 * TiB,
    })
    expect(shortLegend.status).toBe("unmet")
  })

  it("Blutopia: the two tracks branch at User without a single automatic next class", () => {
    const input = inputFor("blutopia", {})
    const result = evaluateRankGoal({ ...input, currentRank: "User" })
    expect(result.nextRank).toBeNull()
    expect(result.nextRankReason).toMatch(/branches here/)
  })

  it("Aither: Harmonia accepts either the upload or the seed-size route", () => {
    const upload = evaluate("aither", "Harmonia", {
      accountAgeDays: 30,
      uploadedBytes: 500 * GiB,
      accountRatio: 0.6,
    })
    expect(upload.status).toBe("met")

    const seed = evaluate("aither", "Harmonia", {
      accountAgeDays: 30,
      seedSizeBytes: 1 * TiB,
      accountRatio: 0.6,
    })
    expect(seed.status).toBe("met")

    const neither = evaluate("aither", "Harmonia", {
      accountAgeDays: 30,
      uploadedBytes: 499 * GiB,
      seedSizeBytes: 1 * TiB - 1,
      accountRatio: 0.6,
    })
    expect(neither.status).toBe("unmet")
  })

  it("Aither: Titan accepts either 100 TiB uploaded or 65 TiB seeding", () => {
    const upload = evaluate("aither", "Titan", {
      accountAgeDays: 730,
      uploadedBytes: 100 * TiB,
      accountRatio: 2,
      averageSeedTimeSeconds: 180 * DAY,
      uploads: 20,
    })
    expect(upload.status).toBe("met")

    const seed = evaluate("aither", "Titan", {
      accountAgeDays: 730,
      seedSizeBytes: 65 * TiB,
      accountRatio: 2,
      averageSeedTimeSeconds: 180 * DAY,
      uploads: 20,
    })
    expect(seed.status).toBe("met")
  })

  it("RocketHD: the upload and seed tracks evaluate from User", () => {
    const upload = evaluate("rockethd", "Lunar Explorer", {
      accountAgeDays: 60,
      uploadedBytes: 2 * TiB,
    })
    expect(upload.status).toBe("met")

    const seed = evaluate("rockethd", "Supply Shuttle", {
      accountAgeDays: 60,
      seedSizeBytes: 5 * TiB,
      averageSeedTimeSeconds: 30 * DAY,
    })
    expect(seed.status).toBe("met")

    const shortPioneer = evaluate("rockethd", "Galactic Pioneer", {
      accountAgeDays: 545,
      uploadedBytes: 99 * TiB,
      uploads: 100,
    })
    expect(shortPioneer.status).toBe("unmet")
  })

  it("RocketHD: the two tracks branch at User without a single automatic next class", () => {
    const input = inputFor("rockethd", {})
    const result = evaluateRankGoal({ ...input, currentRank: "User" })
    expect(result.nextRank).toBeNull()
    expect(result.nextRankReason).toMatch(/branches here/)
  })

  it("ReelFliX: Member meets the entry and Archivist the full ladder", () => {
    const member = evaluate("reelflix", "Member", {
      accountAgeDays: 5,
      uploadedBytes: 100 * GiB,
      accountRatio: 0.9,
      averageSeedTimeSeconds: 1 * DAY,
    })
    expect(member.status).toBe("met")

    const archivist = evaluate("reelflix", "Archivist", {
      accountAgeDays: 730,
      uploadedBytes: 25 * TiB,
      accountRatio: 1.75,
      averageSeedTimeSeconds: 180 * DAY,
      seedSizeBytes: 5 * TiB,
    })
    expect(archivist.status).toBe("met")

    const shortExpert = evaluate("reelflix", "Expert", {
      accountAgeDays: 29,
      uploadedBytes: 1 * TiB,
      accountRatio: 1.1,
      averageSeedTimeSeconds: 15 * DAY,
    })
    expect(shortExpert.status).toBe("unmet")
  })

  it("ReelFliX: Uploader is outside the earned ladder", () => {
    const input = inputFor("reelflix", {})
    const result = evaluateRankGoal({ ...input, currentRank: "User" })
    expect(result.nextRank).toBe("Member")
  })

  it("PrivateHD: Member meets the AvistaZ network rule", () => {
    const member = evaluate("privatehd", "Member", {
      accountAgeDays: 7,
      uploadedBytes: 5 * GiB,
      accountRatio: 1,
    })
    expect(member.status).toBe("met")
  })

  it("Cathode-Ray.Tube: Retro Rookie and Analog Ace need forum posts too", () => {
    const rookie = evaluate("cathoderaytube", "Retro Rookie", {
      accountAgeDays: 28,
      uploadedBytes: 100 * GiB,
      accountRatio: 1,
      forumPosts: 1,
    })
    expect(rookie.status).toBe("met")

    const ace = evaluate("cathoderaytube", "Analog Ace", {
      accountAgeDays: 112,
      uploadedBytes: 5 * TiB,
      accountRatio: 1.5,
      uploads: 5,
      forumPosts: 20,
    })
    expect(ace.status).toBe("met")

    const shortMaster = evaluate("cathoderaytube", "Monochrome Master", {
      accountAgeDays: 224,
      uploadedBytes: 15 * TiB,
      accountRatio: 2,
      uploads: 15,
      forumPosts: 29,
    })
    expect(shortMaster.status).toBe("unmet")
  })

  it("Phoenix Project: Power User accepts the uploader or seeder route", () => {
    const uploader = evaluate("phoenixproject", "Power User", {
      accountAgeDays: 14,
      uploadedBytes: 50 * GiB,
      accountRatio: 1.05,
      uploads: 5,
    })
    expect(uploader.status).toBe("met")

    const seeder = evaluate("phoenixproject", "Power User", {
      accountAgeDays: 21,
      uploadedBytes: 1 * TiB,
      accountRatio: 1.05,
    })
    expect(seeder.status).toBe("met")

    const neither = evaluate("phoenixproject", "Power User", {
      accountAgeDays: 14,
      uploadedBytes: 50 * GiB,
      accountRatio: 1.05,
      uploads: 4,
    })
    expect(neither.status).toBe("unmet")
  })

  it("Phoenix Project: Ultimate Torrent Master accepts the seeder route", () => {
    const result = evaluate("phoenixproject", "Ultimate Torrent Master", {
      accountAgeDays: 140,
      uploadedBytes: 250 * TiB,
      accountRatio: 1.05,
    })
    expect(result.status).toBe("met")
  })

  it("SkipTheCommercials: PowerUser and Seeder meet their upload and seed checks", () => {
    const power = evaluate("skipthecommercials", "PowerUser", {
      accountAgeDays: 30,
      uploadedBytes: 1 * TiB,
      accountRatio: 0.4,
    })
    expect(power.status).toBe("met")

    const seeder = evaluate("skipthecommercials", "Seeder", {
      accountAgeDays: 30,
      seedSizeBytes: 5 * TiB,
      averageSeedTimeSeconds: 30 * DAY,
    })
    expect(seeder.status).toBe("met")

    const shortVeteran = evaluate("skipthecommercials", "Veteran", {
      accountAgeDays: 364,
      uploadedBytes: 100 * TiB,
      accountRatio: 0.4,
    })
    expect(shortVeteran.status).toBe("unmet")
  })

  it("FearNoPeer: PowerUser meets the upload ladder and Archivist the seed ladder", () => {
    const power = evaluate("fearnopeer", "PowerUser", {
      accountAgeDays: 30,
      uploadedBytes: 1 * TiB,
      accountRatio: 0.8,
    })
    expect(power.status).toBe("met")

    const archivist = evaluate("fearnopeer", "Archivist", {
      accountAgeDays: 90,
      seedSizeBytes: 20 * TiB,
      accountRatio: 0.8,
      averageSeedTimeSeconds: 90 * DAY,
    })
    expect(archivist.status).toBe("met")

    const shortVeteran = evaluate("fearnopeer", "Veteran", {
      accountAgeDays: 365,
      uploadedBytes: 99 * TiB,
      accountRatio: 0.8,
      seedSizeBytes: 5 * TiB,
      averageSeedTimeSeconds: 30 * DAY,
    })
    expect(shortVeteran.status).toBe("unmet")
  })

  it("Luminarr: Member and Seeder meet their thresholds", () => {
    const member = evaluate("luminarr", "Member", {
      accountAgeDays: 14,
      uploadedBytes: 50 * GiB,
      accountRatio: 0.6,
    })
    expect(member.status).toBe("met")

    const seeder = evaluate("luminarr", "Seeder", {
      accountAgeDays: 30,
      accountRatio: 1,
      seedSizeBytes: 2 * TiB,
      averageSeedTimeSeconds: 30 * DAY,
    })
    expect(seeder.status).toBe("met")

    const shortElite = evaluate("luminarr", "Elite", {
      accountAgeDays: 90,
      uploadedBytes: 5 * TiB,
      accountRatio: 1.9,
      averageSeedTimeSeconds: 30 * DAY,
      uploads: 25,
    })
    expect(shortElite.status).toBe("unmet")
  })

  it("Orpheus: Member and Power User meet the clear thresholds", () => {
    const member = evaluate("orpheus", "Member", {
      accountAgeDays: 7,
      uploadedBytes: 10 * GiB,
      accountRatio: 0.7,
    })
    expect(member.status).toBe("met")

    const power = evaluate("orpheus", "Power User", {
      accountAgeDays: 14,
      uploadedBytes: 25 * GiB,
      accountRatio: 1.05,
      uploads: 5,
    })
    expect(power.status).toBe("met")

    const shortElite = evaluate("orpheus", "Elite", {
      accountAgeDays: 28,
      uploadedBytes: 100 * GiB,
      accountRatio: 1.05,
      uploads: 49,
    })
    expect(shortElite.status).toBe("unmet")
  })

  it("Orpheus: the unique-group and perfect-FLAC classes stay text-only", () => {
    const goals = rankDefinitionForSlug("orpheus")?.goals ?? {}
    expect(goals["Power Torrent Master"]).toBeUndefined()
    expect(goals["Elite Torrent Master"]).toBeUndefined()
    expect(goals["Ultimate Torrent Master"]).toBeUndefined()
  })

  it("CinemaZ: Member meets the AvistaZ network rule", () => {
    const member = evaluate("cinemaz", "Member", {
      accountAgeDays: 7,
      uploadedBytes: 5 * GiB,
      accountRatio: 1,
    })
    expect(member.status).toBe("met")
  })

  it("AnimeBytes: Power User meets the upload and age checks", () => {
    const power = evaluate("animebytes", "Power User", {
      accountAgeDays: 14,
      uploadedBytes: 25 * GiB,
      accountRatio: 0.7,
      uploads: 10,
    })
    expect(power.status).toBe("met")

    const shortLegend = evaluate("animebytes", "Legend", {
      accountAgeDays: 180,
      uploadedBytes: 1 * TiB,
      accountRatio: 1,
      uploads: 499,
    })
    expect(shortLegend.status).toBe("unmet")
  })

  it("AnimeBytes: User stays text-only because the app cannot see freeleech", () => {
    const goals = rankDefinitionForSlug("animebytes")?.goals ?? {}
    expect(goals.User).toBeUndefined()
  })

  it("LST: the seedsize and upload paths evaluate from Leech", () => {
    const goldfish = evaluate("lst", "Goldfish", {
      accountAgeDays: 30,
      seedSizeBytes: 100 * GiB,
      accountRatio: 0.61,
      averageSeedTimeSeconds: 7 * DAY,
    })
    expect(goldfish.status).toBe("met")

    const goldfishAtBoundary = evaluate("lst", "Goldfish", {
      accountAgeDays: 30,
      seedSizeBytes: 100 * GiB,
      accountRatio: 0.6,
      averageSeedTimeSeconds: 7 * DAY,
    })
    expect(goldfishAtBoundary.status).toBe("unmet")

    const dolphin = evaluate("lst", "Dolphin", {
      accountAgeDays: 90,
      uploadedBytes: 10 * TiB,
      accountRatio: 1.01,
      averageSeedTimeSeconds: 20 * DAY,
      uploads: 5,
    })
    expect(dolphin.status).toBe("met")

    const dolphinBySeedsize = evaluate("lst", "Dolphin", {
      accountAgeDays: 90,
      seedSizeBytes: 2 * TiB,
      accountRatio: 1.01,
      averageSeedTimeSeconds: 20 * DAY,
      uploads: 5,
    })
    expect(dolphinBySeedsize.status).toBe("met")

    const shortCargo = evaluate("lst", "Cargo Ship", {
      accountAgeDays: 730,
      seedSizeBytes: 49 * TiB,
      accountRatio: 2.01,
      averageSeedTimeSeconds: 180 * DAY,
    })
    expect(shortCargo.status).toBe("unmet")
  })

  it("LST: download slots are class perks, not seeding-count requirements", () => {
    const crab = evaluate("lst", "Crab", {
      accountRatio: 0.41,
      seedingCount: 0,
    })
    expect(crab.status).toBe("met")

    const lst = getTrackerBySlug("lst")
    const crabPerks = lst?.userClasses.find((userClass) => userClass.name === "Crab")?.perks
    expect(crabPerks).toEqual([{ type: "download-slots", label: "5 Download Slots" }])

    const cthulhu = lst?.userClasses.find((userClass) => userClass.name === "Cthulhu")
    expect(cthulhu?.perks?.map((perk) => perk.label)).toContain(
      "Skip moderation queue when uploading"
    )
  })

  it("LST: the two paths branch at Leech without a single automatic next class", () => {
    const input = inputFor("lst", {})
    const result = evaluateRankGoal({ ...input, currentRank: "Leech" })
    expect(result.nextRank).toBeNull()
    expect(result.nextRankReason).toMatch(/branches here/)
  })

  it("TR4KER: the uploader classes need both 7 days and the upload count", () => {
    const herbe = evaluate("tr4ker", "Uploader en herbe", {
      accountAgeDays: 7,
      uploads: 10,
    })
    expect(herbe.status).toBe("met")

    const uploader = evaluate("tr4ker", "Uploader", {
      accountAgeDays: 7,
      uploads: 99,
    })
    expect(uploader.status).toBe("unmet")
  })

  it("IPTorrents: Power User needs 4 weeks, 50 GiB and ratio 1.05", () => {
    const met = evaluate("iptorrents", "Power User", {
      accountAgeDays: 28,
      uploadedBytes: 50 * GiB,
      accountRatio: 1.05,
    })
    expect(met.status).toBe("met")

    const short = evaluate("iptorrents", "Power User", {
      accountAgeDays: 28,
      uploadedBytes: 49 * GiB,
      accountRatio: 1.05,
    })
    expect(short.status).toBe("unmet")
  })

  it("InfinityHD: Protostar and the Gravity path evaluate their thresholds", () => {
    const protostar = evaluate("infinityhd", "Protostar", {
      accountAgeDays: 14,
      uploadedBytes: 100 * GiB,
      accountRatio: 0.5,
      averageSeedTimeSeconds: 7 * DAY,
    })
    expect(protostar.status).toBe("met")

    const asteroid = evaluate("infinityhd", "Asteroid", {
      accountAgeDays: 60,
      seedSizeBytes: 250 * GiB,
      accountRatio: 0.6,
      averageSeedTimeSeconds: 14 * DAY,
    })
    expect(asteroid.status).toBe("met")

    const shortBlackHole = evaluate("infinityhd", "Black Hole", {
      accountAgeDays: 365,
      seedSizeBytes: 15 * TiB,
      accountRatio: 1.5,
      averageSeedTimeSeconds: 90 * DAY,
    })
    expect(shortBlackHole.status).toBe("unmet")
  })

  it("InfinityHD: the Light path carries the unchecked recent-upload condition", () => {
    const spark = evaluate("infinityhd", "Spark", {
      accountAgeDays: 30,
      seedSizeBytes: 100 * GiB,
      accountRatio: 0.75,
      uploads: 50,
    })
    expect(spark.status).toBe("unknown")
    expect(spark.progress.unknown).toBeGreaterThan(0)
  })

  it("InfinityHD: the two paths branch at Protostar", () => {
    const input = inputFor("infinityhd", {})
    const result = evaluateRankGoal({ ...input, currentRank: "Protostar" })
    expect(result.nextRank).toBeNull()
    expect(result.nextRankReason).toMatch(/branches here/)
  })
})
