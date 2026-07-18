import { useState } from 'react'
import { TEMPLATES, getSequence, computeScore, scoreToTier } from '../data/store'
import TierBadge from './TierBadge'

export default function SequenceView({ prospect, onUpdateTemplate }) {
  const [copiedIdx, setCopiedIdx] = useState(null)
  const score = computeScore(prospect.signals)
  const tier = scoreToTier(score)

  const defaultKey = prospect.templateKey || (prospect.track === 'D'
    ? (prospect.entryPoint === 'Still in Search' ? 'D_search' : 'D_started')
    : 'ABC_cold')

  const steps = getSequence(defaultKey, prospect)

  function copy(text, idx) {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIdx(idx)
      setTimeout(() => setCopiedIdx(null), 1500)
    })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-mono font-semibold">{prospect.company} — sequence</h2>
          <p className="text-sm text-muted mt-1">Targeting {prospect.ceo}</p>
        </div>
        <TierBadge tier={tier} />
      </div>

      <div className="mb-6">
        <label className="block text-xs font-medium text-muted uppercase tracking-wide mb-1.5">Template</label>
        <select
          value={defaultKey}
          onChange={(e) => onUpdateTemplate(prospect.id, e.target.value)}
          className="focus-ring bg-surface2 border border-border rounded-md px-3 py-2 text-sm text-text"
        >
          {Object.entries(TEMPLATES).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {steps.map((step, idx) => (
          <div key={idx} className="border border-border rounded-lg p-4 bg-surface">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-mono font-medium text-muted">{step.title}</h3>
              <button
                onClick={() => copy(step.body, idx)}
                className="focus-ring text-xs px-2.5 py-1 rounded border border-border text-muted hover:text-text hover:border-tier1 transition"
              >
                {copiedIdx === idx ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="text-sm text-text whitespace-pre-line leading-relaxed">{step.body}</p>
          </div>
        ))}
      </div>

      {!prospect.hook && (
        <div className="mt-6 border border-tier2dim bg-tier2dim/20 rounded-lg p-4 text-sm text-tier2">
          No personalization hook set for this signal — Step 1 above will show a blank. Add one on the edit screen, using a real, confirmed detail only.
        </div>
      )}
    </div>
  )
}
