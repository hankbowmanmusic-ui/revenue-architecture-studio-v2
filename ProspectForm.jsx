import { useState } from 'react'
import { SCORING_RUBRIC, computeScore, scoreToTier, STAGES, ENTRY_POINTS, TRACKS } from '../data/store'
import TierBadge from './TierBadge'

const BLANK = {
  company: '',
  ceo: '',
  track: 'D',
  entryPoint: 'Started',
  trigger: '',
  triggerDate: '',
  newLeader: '',
  previousLeader: '',
  employeeCount: '',
  signals: {},
  hook: '',
  stage: 'New',
  nextAction: '',
  nextActionDate: '',
  notes: '',
  templateKey: 'D_started',
}

export default function ProspectForm({ prospect, onSave, onDelete, onCancel }) {
  const [form, setForm] = useState(prospect ? { ...BLANK, ...prospect, signals: { ...prospect.signals } } : { ...BLANK, id: `p-${Date.now()}` })

  const score = computeScore(form.signals)
  const tier = scoreToTier(score)

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function toggleSignal(key) {
    setForm((f) => ({ ...f, signals: { ...f.signals, [key]: !f.signals[key] } }))
  }

  function handleSave(e) {
    e.preventDefault()
    onSave(form)
  }

  const inputClass =
    'focus-ring w-full bg-surface2 border border-border rounded-md px-3 py-2 text-sm text-text placeholder:text-faint'
  const labelClass = 'block text-xs font-medium text-muted uppercase tracking-wide mb-1.5'

  return (
    <form onSubmit={handleSave} className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-mono font-semibold">
          {prospect ? 'Edit signal' : 'New signal'}
        </h2>
        <div className="flex items-center gap-3">
          <TierBadge tier={tier} />
          <span className="font-mono text-sm text-muted">{score}/16</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className={labelClass}>Company</label>
          <input required className={inputClass} value={form.company} onChange={(e) => update('company', e.target.value)} placeholder="Acme Inc." />
        </div>
        <div>
          <label className={labelClass}>CEO / Contact</label>
          <input required className={inputClass} value={form.ceo} onChange={(e) => update('ceo', e.target.value)} placeholder="Jane Smith (CEO)" />
        </div>
        <div>
          <label className={labelClass}>Track</label>
          <select className={inputClass} value={form.track} onChange={(e) => update('track', e.target.value)}>
            {Object.entries(TRACKS).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Entry point</label>
          <select className={inputClass} value={form.entryPoint} onChange={(e) => update('entryPoint', e.target.value)}>
            {ENTRY_POINTS.map((e) => <option key={e} value={e}>{e}</option>)}
          </select>
        </div>
        <div className="col-span-2">
          <label className={labelClass}>Trigger event</label>
          <input className={inputClass} value={form.trigger} onChange={(e) => update('trigger', e.target.value)} placeholder="New CRO hired, PE acquisition, etc." />
        </div>
        <div>
          <label className={labelClass}>Trigger date</label>
          <input type="date" className={inputClass} value={form.triggerDate} onChange={(e) => update('triggerDate', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>New leader name</label>
          <input className={inputClass} value={form.newLeader} onChange={(e) => update('newLeader', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Previous leader (if public)</label>
          <input className={inputClass} value={form.previousLeader} onChange={(e) => update('previousLeader', e.target.value)} placeholder="Leave blank if unknown — never guess" />
        </div>
        <div>
          <label className={labelClass}>Confirmed employee count</label>
          <input className={inputClass} value={form.employeeCount} onChange={(e) => update('employeeCount', e.target.value)} placeholder="Mark unconfirmed explicitly" />
        </div>
      </div>

      <div className="mb-6">
        <label className={labelClass}>Signal score checklist</label>
        <div className="border border-border rounded-lg divide-y divide-border">
          {SCORING_RUBRIC.map((item) => (
            <label key={item.key} className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-surface2 transition">
              <span className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={!!form.signals[item.key]}
                  onChange={() => toggleSignal(item.key)}
                  className="w-4 h-4 accent-tier1"
                />
                <span className="text-sm text-text">{item.label}</span>
              </span>
              <span className="font-mono text-xs text-muted">+{item.points}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className={labelClass}>Personalization hook (used in Step 1 message — no fabrication)</label>
        <textarea className={inputClass} rows={2} value={form.hook} onChange={(e) => update('hook', e.target.value)} placeholder="One real, specific, true detail from the trigger event" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className={labelClass}>Stage</label>
          <select className={inputClass} value={form.stage} onChange={(e) => update('stage', e.target.value)}>
            {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Next action</label>
          <input className={inputClass} value={form.nextAction} onChange={(e) => update('nextAction', e.target.value)} />
        </div>
      </div>

      <div className="mb-8">
        <label className={labelClass}>Notes</label>
        <textarea className={inputClass} rows={3} value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Flag anything unconfirmed here" />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <button type="submit" className="focus-ring px-5 py-2 rounded-md bg-tier1 text-base font-medium text-sm hover:opacity-90 transition">
            Save signal
          </button>
          <button type="button" onClick={onCancel} className="focus-ring px-5 py-2 rounded-md border border-border text-sm text-muted hover:text-text transition">
            Cancel
          </button>
        </div>
        {prospect && (
          <button type="button" onClick={() => onDelete(form.id)} className="focus-ring text-sm text-danger hover:opacity-80 transition">
            Delete signal
          </button>
        )}
      </div>
    </form>
  )
}
