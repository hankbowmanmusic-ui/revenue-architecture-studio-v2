import { SCORING_RUBRIC } from '../data/store'

function Section({ title, children }) {
  return (
    <div className="mb-8">
      <h3 className="text-sm font-mono font-semibold text-muted uppercase tracking-wide mb-3">{title}</h3>
      <div className="text-sm text-text leading-relaxed space-y-2">{children}</div>
    </div>
  )
}

export default function PlaybookReference() {
  return (
    <div className="max-w-2xl">
      <h2 className="text-lg font-mono font-semibold mb-6">Reference</h2>

      <Section title="Tracks">
        <p><span className="font-medium text-trackA">A / B / C</span> — Core ICP. First VP/Head of Sales hire. Series A–C, $3M–$50M ARR, 20–250 employees.</p>
        <p><span className="font-medium text-trackD">D</span> — Leadership transition. Replacement or new CRO/VP Sales at a company that already had one. 250+ employees, no ceiling.</p>
      </Section>

      <Section title="Track D signal score">
        <div className="border border-border rounded-lg divide-y divide-border">
          {SCORING_RUBRIC.map((item) => (
            <div key={item.key} className="flex items-center justify-between px-4 py-2.5">
              <span className="text-sm">{item.label}</span>
              <span className="font-mono text-xs text-muted">+{item.points}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tiers">
        <p><span className="text-tier1 font-medium">Tier 1 (9+)</span> — personalized outreach within 24 hours.</p>
        <p><span className="text-tier2 font-medium">Tier 2 (5–8)</span> — standard sequence, personalize opener only.</p>
        <p><span className="text-tier3 font-medium">Tier 3 (&lt;5)</span> — tool link only, no heavy research investment.</p>
      </Section>

      <Section title="Data integrity rule">
        <p>Every signal must distinguish confirmed facts from inferred or unconfirmed ones. Never fabricate a personalization hook — if nothing genuine exists, fall back to the trigger event itself.</p>
      </Section>

      <Section title="Routine">
        <p>1. Alerts fire (Google Alerts / RSS) on leadership appointments, CRO announcements, PE acquisitions.</p>
        <p>2. Bring the headline to Claude same day for research, scoring, and drafting.</p>
        <p>3. Log the signal here with confirmed vs. unconfirmed fields marked clearly.</p>
        <p>4. Send Step 1 within 48–72 hours of the trigger while the language is still fresh.</p>
      </Section>
    </div>
  )
}
