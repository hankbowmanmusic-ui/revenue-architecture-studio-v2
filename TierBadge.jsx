const TIER_STYLES = {
  'Tier 1': { text: 'text-tier1', bg: 'bg-tier1dim', dot: true },
  'Tier 2': { text: 'text-tier2', bg: 'bg-tier2dim', dot: false },
  'Tier 3': { text: 'text-tier3', bg: 'bg-surface2', dot: false },
}

export default function TierBadge({ tier }) {
  const style = TIER_STYLES[tier] || TIER_STYLES['Tier 3']
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-mono font-medium ${style.bg} ${style.text}`}
    >
      {style.dot && <span className={`signal-dot ${style.text}`} />}
      {tier}
    </span>
  )
}
