import { useMemo, useState } from 'react'
import TierBadge from './TierBadge'
import TrackBadge from './TrackBadge'
import { computeScore, scoreToTier, STAGES } from '../data/store'

function daysSince(dateStr) {
  if (!dateStr) return null
  const then = new Date(dateStr)
  if (isNaN(then)) return null
  const diff = Math.floor((Date.now() - then.getTime()) / 86400000)
  return diff
}

export default function Dashboard({ prospects, onSelect, onNew }) {
  const [filterStage, setFilterStage] = useState('All')
  const [sortBy, setSortBy] = useState('score')

  const rows = useMemo(() => {
    let list = prospects.map((p) => ({
      ...p,
      score: computeScore(p.signals),
      tier: scoreToTier(computeScore(p.signals)),
      age: daysSince(p.triggerDate),
    }))
    if (filterStage !== 'All') list = list.filter((p) => p.stage === filterStage)
    list.sort((a, b) => {
      if (sortBy === 'score') return b.score - a.score
      if (sortBy === 'age') return (a.age ?? 999) - (b.age ?? 999)
      return a.company.localeCompare(b.company)
    })
    return list
  }, [prospects, filterStage, sortBy])

  const tier1Count = prospects.filter((p) => scoreToTier(computeScore(p.signals)) === 'Tier 1').length
  const readyCount = prospects.filter((p) => p.stage === 'Sequence ready').length

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex gap-6">
          <div>
            <div className="text-2xl font-mono font-semibold text-text">{prospects.length}</div>
            <div className="text-xs text-muted uppercase tracking-wide">Total signals</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-semibold text-tier1">{tier1Count}</div>
            <div className="text-xs text-muted uppercase tracking-wide">Tier 1</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-semibold text-text">{readyCount}</div>
            <div className="text-xs text-muted uppercase tracking-wide">Ready to send</div>
          </div>
        </div>
        <button
          onClick={onNew}
          className="focus-ring px-4 py-2 rounded-md bg-tier1 text-base font-medium text-sm hover:opacity-90 transition"
        >
          + New signal
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <select
          value={filterStage}
          onChange={(e) => setFilterStage(e.target.value)}
          className="focus-ring bg-surface border border-border rounded-md px-3 py-1.5 text-sm text-text"
        >
          <option value="All">All stages</option>
          {STAGES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="focus-ring bg-surface border border-border rounded-md px-3 py-1.5 text-sm text-text"
        >
          <option value="score">Sort by score</option>
          <option value="age">Sort by trigger age</option>
          <option value="company">Sort by name</option>
        </select>
      </div>

      {rows.length === 0 ? (
        <div className="border border-dashed border-border rounded-lg p-12 text-center text-muted">
          No signals yet. Add one when an alert fires.
        </div>
      ) : (
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface2 text-muted text-xs uppercase tracking-wide">
                <th className="text-left px-4 py-3 font-medium">Company</th>
                <th className="text-left px-4 py-3 font-medium">Track</th>
                <th className="text-left px-4 py-3 font-medium">Tier</th>
                <th className="text-left px-4 py-3 font-medium">Trigger age</th>
                <th className="text-left px-4 py-3 font-medium">Stage</th>
                <th className="text-left px-4 py-3 font-medium">Next action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr
                  key={p.id}
                  onClick={() => onSelect(p.id)}
                  className="border-t border-border hover:bg-surface2 cursor-pointer transition"
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-text">{p.company}</div>
                    <div className="text-muted text-xs">{p.ceo}</div>
                  </td>
                  <td className="px-4 py-3"><TrackBadge track={p.track} /></td>
                  <td className="px-4 py-3">
                    <TierBadge tier={p.tier} />
                    <span className="ml-2 text-faint font-mono text-xs">{p.score}/16</span>
                  </td>
                  <td className="px-4 py-3 font-mono text-muted">
                    {p.age !== null ? `${p.age}d` : '—'}
                  </td>
                  <td className="px-4 py-3 text-muted">{p.stage}</td>
                  <td className="px-4 py-3 text-muted max-w-xs truncate">{p.nextAction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
