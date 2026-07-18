const STORAGE_KEY = 'stage7signals.prospects.v1'

export const TRACKS = {
  A: { label: 'A — Cold LinkedIn', color: 'trackA' },
  B: { label: 'B — Warm Connection', color: 'trackA' },
  C: { label: 'C — Email', color: 'trackA' },
  D: { label: 'D — Leadership Transition', color: 'trackD' },
}

export const STAGES = [
  'New',
  'Researched',
  'Sequence ready',
  'Sent - Step 1',
  'Sent - Step 2',
  'Sent - Step 3',
  'Breakup sent',
  'Replied',
  'Meeting booked',
  'Dead',
]

export const ENTRY_POINTS = ['Started', 'Still in Search', 'N/A']

// Track D 16-point signal rubric, straight from the playbook addendum
export const SCORING_RUBRIC = [
  { key: 'newLeader90', label: 'New leader started or announced within last 90 days', points: 3 },
  { key: 'explicitReplace', label: 'Posting/announcement explicitly references replace, restructure, or growth mandate', points: 3 },
  { key: 'publicStatement', label: 'Public statement about pipeline, forecast, or growth challenge', points: 3 },
  { key: 'fundingOrLeaderChange', label: 'Funding, acquisition, or other leadership change in last 12 months', points: 2 },
  { key: 'sizeFit', label: 'Company is 250–1,000 employees', points: 2 },
  { key: 'leaderActiveLinkedIn', label: 'CEO or new leader active on LinkedIn (posted in last 30 days)', points: 1 },
  { key: 'warmConnection', label: 'Warm connection exists (2nd degree or mutual)', points: 2 },
]

export function scoreToTier(score) {
  if (score >= 9) return 'Tier 1'
  if (score >= 5) return 'Tier 2'
  return 'Tier 3'
}

export function computeScore(signals) {
  return SCORING_RUBRIC.reduce((sum, item) => sum + (signals?.[item.key] ? item.points : 0), 0)
}

// Message templates — {{company}}, {{ceo}}, {{newLeader}}, {{hook}}, {{link}} get substituted
const TOOL_LINK = 'https://stage7-framework.vercel.app/'

export const TEMPLATES = {
  D_started: {
    label: 'Track D — New Leader Already Started',
    steps: [
      {
        title: 'Step 1 — LinkedIn opener',
        body: `Hi {{ceo}} — {{hook}} First 90 days for a new leader in that seat are usually spent sorting what's structural from what's just ramp noise.\n\nStage7 runs a fast outside read on pipeline and forecast health — useful as a documented starting point for {{newLeader}}, independent of whatever they've already found on their own. Worth a short conversation?`,
      },
      {
        title: 'Step 2 — Follow-up (5–7 days)',
        body: `{{ceo}} — following up. The honest version of this: once a new leader's been in seat a quarter, it's hard to tell what was a real pipeline issue versus normal ramp noise. A baseline now, while it's still clean, is the only time you get that read undistorted.`,
      },
      {
        title: 'Step 3 — Tool-link follow-up (5–7 days later)',
        body: `{{ceo}} — if a call isn't the right next step, the self-guided version takes about 10 minutes: {{link}}\n\nHappy to compare notes on whatever it surfaces.`,
      },
      {
        title: 'Step 4 — Breakup (10–14 days later)',
        body: `{{ceo}} — closing the loop here. If the timing's off or {{newLeader}} has already got a handle on things, no worries at all. If an outside gut-check on the pipeline ever becomes useful, you know where to find me.`,
      },
    ],
  },
  D_search: {
    label: 'Track D — Still in Search',
    steps: [
      {
        title: 'Step 1 — LinkedIn opener',
        body: `Hi {{ceo}} — quick thought on your search for {{company}}'s next revenue leader. Whoever you hire is going to inherit someone else's pipeline, someone else's forecast assumptions, and someone else's excuses for what didn't close.\n\nStage7 runs a fast outside read on pipeline and forecast health — a clean, documented baseline for whoever steps into that seat. Worth a short conversation?`,
      },
      {
        title: 'Step 2 — Follow-up (5–7 days)',
        body: `{{ceo}} — following up. A new leader inherits the story that's already being told about the pipeline. A documented, outside baseline ahead of the hire means they inherit facts instead.`,
      },
      {
        title: 'Step 3 — Tool-link follow-up (5–7 days later)',
        body: `{{ceo}} — if a call isn't the right next step, the self-guided version takes about 10 minutes: {{link}}`,
      },
      {
        title: 'Step 4 — Breakup (10–14 days later)',
        body: `{{ceo}} — closing the loop here. If the search wraps up and this becomes useful later, you know where to find me.`,
      },
    ],
  },
  ABC_cold: {
    label: 'Track A — Cold, First VP/Head of Sales Hire',
    steps: [
      {
        title: 'Step 1 — Connection request note',
        body: `Hi {{ceo}} — {{hook}} Would love to connect.`,
      },
      {
        title: 'Step 2 — DM after acceptance',
        body: `{{ceo}} — thanks for connecting. A Stage7 revenue reflection is a fast, outside read on pipeline and forecast health, run before your first sales leader starts — a documented baseline so the incoming hire isn't the one who ends up defining what "the pipeline" even means. Worth a short conversation?`,
      },
      {
        title: 'Step 3 — Follow-up (5–7 days)',
        body: `{{ceo}} — following up. Most founders running their own pipeline have a strong intuitive read on it — the reflection just gets that intuition documented before a new hire starts reshaping the narrative around their own framing.`,
      },
      {
        title: 'Step 4 — Breakup',
        body: `{{ceo}} — closing the loop. If the timing's off, no worries — the self-guided version is here whenever it's useful: {{link}}`,
      },
    ],
  },
}

export function fillTemplate(str, vars) {
  return str.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? `{{${key}}}`)
}

export function getSequence(templateKey, prospect) {
  const template = TEMPLATES[templateKey]
  if (!template) return []
  const vars = {
    company: prospect.company || '',
    ceo: (prospect.ceo || '').split(' (')[0] || prospect.ceo || '',
    newLeader: prospect.newLeader || 'the new leader',
    hook: prospect.hook || prospect.trigger || '',
    link: TOOL_LINK,
  }
  return template.steps.map((s) => ({ title: s.title, body: fillTemplate(s.body, vars) }))
}

export function loadProspects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) {
    console.error('Failed to load prospects', e)
  }
  const seeded = SEED_PROSPECTS
  saveProspects(seeded)
  return seeded
}

export function saveProspects(prospects) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prospects))
  } catch (e) {
    console.error('Failed to save prospects', e)
  }
}

export const SEED_PROSPECTS = [
  {
    id: 'seed-decisionhr',
    company: 'DecisionHR',
    ceo: 'Peter Newman (CEO)',
    track: 'D',
    entryPoint: 'Started',
    trigger: 'PE acquisition (Coalesce Capital) + external CRO hire (Josh McIntosh)',
    triggerDate: '2026-04-21',
    newLeader: 'Josh McIntosh',
    previousLeader: '',
    employeeCount: '~109-200 (confirmed, PitchBook/LeadIQ) — below Track D\'s usual 250+ floor',
    signals: {
      newLeader90: true,
      explicitReplace: false,
      publicStatement: true,
      fundingOrLeaderChange: true,
      sizeFit: false,
      leaderActiveLinkedIn: false,
      warmConnection: false,
    },
    hook: 'Josh McIntosh joined DecisionHR as CRO right around the Coalesce Capital investment — new capital, new growth mandate, new revenue leader, all at once.',
    stage: 'Sequence ready',
    nextAction: 'Send Step 1 LinkedIn DM to Peter Newman',
    nextActionDate: '',
    notes: 'Confirmed CEO via named quote in company press release. Smaller than typical Track D target, but strong PE+CRO trigger justifies inclusion.',
    templateKey: 'D_started',
  },
  {
    id: 'seed-testequity',
    company: 'TestEquity',
    ceo: 'Barry Litwin (CEO)',
    track: 'D',
    entryPoint: 'Started',
    trigger: 'Coordinated C-suite reshuffle incl. new Chief Sales Officer (Jacob Harris), framed as "next phase of growth"',
    triggerDate: '2026-05-28',
    newLeader: 'Jacob Harris',
    previousLeader: '',
    employeeCount: '260-410 (confirmed, multi-source)',
    signals: {
      newLeader90: true,
      explicitReplace: false,
      publicStatement: true,
      fundingOrLeaderChange: true,
      sizeFit: true,
      leaderActiveLinkedIn: false,
      warmConnection: false,
    },
    hook: 'the executive shakeup at TestEquity in May, Jacob Harris stepping in as Chief Sales Officer alongside the broader "next phase of growth" moves.',
    stage: 'Sequence ready',
    nextAction: 'Send Step 1 LinkedIn DM to Barry Litwin',
    nextActionDate: '',
    notes: 'Litwin himself became TestEquity CEO Jul 2025 — also fairly new to seat.',
    templateKey: 'D_started',
  },
  {
    id: 'seed-matlensilver',
    company: 'Matlen Silver',
    ceo: 'Jimmy DeSilver (CEO/Founder)',
    track: 'D',
    entryPoint: 'Started',
    trigger: 'Internal promotion to CRO (Kirk Ferrier), "next stage of growth" framing',
    triggerDate: '2026-06-29',
    newLeader: 'Kirk Ferrier',
    previousLeader: 'N/A — internal promotion',
    employeeCount: '347 (confirmed)',
    signals: {
      newLeader90: true,
      explicitReplace: false,
      publicStatement: true,
      fundingOrLeaderChange: false,
      sizeFit: true,
      leaderActiveLinkedIn: false,
      warmConnection: false,
    },
    hook: 'Kirk Ferrier stepping into the CRO seat — an internal promotion, so he knows the business cold but has never owned the whole revenue engine end to end before.',
    stage: 'Sequence ready',
    nextAction: 'Send Step 1 LinkedIn DM to Jimmy DeSilver',
    nextActionDate: '',
    notes: 'Internal promotion — do not use "inherited pipeline" framing, use "first time at this scope" instead.',
    templateKey: 'D_started',
  },
]
