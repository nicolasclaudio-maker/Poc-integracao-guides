import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import {
  GUIDE_BY_SLUG,
  INTEGRATION_GUIDES,
  getIntegrationGuide,
  searchIntegrationGuides,
  stepIndexForField,
} from './index'

const PUBLIC_DIR = path.resolve(process.cwd(), 'public')
const SECRET_PATTERN = /-----BEGIN|\$aact_|sk_live|Bearer\s/i
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const DAY_MS = 24 * 60 * 60 * 1000

test('catalog contains all 13 unique integration guides with valid steps', () => {
  assert.equal(INTEGRATION_GUIDES.length, 13)

  const slugs = new Set<string>()
  for (const guide of INTEGRATION_GUIDES) {
    assert.ok(!slugs.has(guide.slug), `Duplicate slug: ${guide.slug}`)
    slugs.add(guide.slug)
    assert.equal(GUIDE_BY_SLUG[guide.slug], guide)
    assert.ok(guide.steps.length >= 1, `Guide ${guide.slug} must have >= 1 step`)
    assert.ok(guide.estimatedMinutes > 0, `Guide ${guide.slug} must have > 0 estimatedMinutes`)

    const stepIds = new Set<string>()
    for (const step of guide.steps) {
      assert.ok(
        !stepIds.has(step.id),
        `Duplicate step.id "${step.id}" in guide "${guide.slug}"`,
      )
      stepIds.add(step.id)
    }
  }
})

test('declared media files follow /guides/<slug>/ convention and exist in public/', () => {
  const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/
  for (const guide of INTEGRATION_GUIDES) {
    const prefix = `/guides/${guide.slug}/`
    for (const step of guide.steps) {
      if (!step.media) continue
      if (step.media.kind === 'youtube') {
        assert.match(
          step.media.videoId,
          YOUTUBE_ID_RE,
          `Invalid YouTube videoId "${step.media.videoId}" in ${guide.slug}/${step.id}`,
        )
        assert.ok(
          step.media.title.trim().length > 0,
          `YouTube media title must not be empty in ${guide.slug}/${step.id}`,
        )
        continue
      }
      if (step.media.kind === 'link') {
        assert.ok(
          step.media.href.startsWith('https://'),
          `External link href "${step.media.href}" must use https:// in ${guide.slug}/${step.id}`,
        )
        assert.ok(
          step.media.label.trim().length > 0,
          `External link label must not be empty in ${guide.slug}/${step.id}`,
        )
        continue
      }
      assert.ok(
        step.media.src.startsWith(prefix),
        `Media src "${step.media.src}" must start with "${prefix}"`,
      )
      const srcPath = path.join(PUBLIC_DIR, step.media.src)
      assert.ok(fs.existsSync(srcPath), `Missing media file: ${srcPath}`)

      if (step.media.kind === 'video') {
        assert.ok(
          step.media.poster.startsWith(prefix),
          `Media poster "${step.media.poster}" must start with "${prefix}"`,
        )
        const posterPath = path.join(PUBLIC_DIR, step.media.poster)
        assert.ok(fs.existsSync(posterPath), `Missing poster file: ${posterPath}`)
      }
    }
  }
})

test('verifiedAt is a valid ISO date within 180 days (warns after 90 days)', () => {
  const now = Date.now()
  for (const guide of INTEGRATION_GUIDES) {
    assert.match(
      guide.verifiedAt,
      ISO_DATE_PATTERN,
      `Invalid verifiedAt format in ${guide.slug}: ${guide.verifiedAt}`,
    )
    const parsed = Date.parse(`${guide.verifiedAt}T00:00:00Z`)
    assert.ok(!Number.isNaN(parsed), `Unparseable verifiedAt in ${guide.slug}`)

    const ageDays = Math.floor((now - parsed) / DAY_MS)
    assert.ok(
      ageDays <= 180,
      `Guide "${guide.slug}" verifiedAt is ${ageDays} days old (> 180 days)`,
    )
    if (ageDays > 90) {
      console.warn(
        `[WARN] Guide "${guide.slug}" verifiedAt is ${ageDays} days old (> 90 days).`,
      )
    }
  }
})

test('no guide text leaks secrets, PEM blocks, or live tokens', () => {
  for (const guide of INTEGRATION_GUIDES) {
    const textPool = [
      guide.title,
      guide.summary,
      ...guide.prerequisites,
      ...guide.keywords,
      ...guide.steps.flatMap((s) => [s.title, s.body, s.warning ?? '']),
      ...guide.troubleshooting.flatMap((t) => [t.q, t.a]),
    ]
    for (const text of textPool) {
      assert.doesNotMatch(
        text,
        SECRET_PATTERN,
        `Potential secret pattern found in guide "${guide.slug}"`,
      )
    }
  }
})

test('helpers resolve guides, field step indices, and accent-insensitive search', () => {
  const inter = getIntegrationGuide('inter')
  assert.ok(inter)
  assert.equal(getIntegrationGuide('inexistente'), undefined)

  const certIdx = stepIndexForField(inter, 'inter-certificate')
  assert.ok(certIdx > 0)
  assert.equal(stepIndexForField(inter, 'unknown-field'), 0)

  const results = searchIntegrationGuides('certificado')
  assert.ok(results.some((g) => g.slug === 'inter'))
})
