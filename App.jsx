import { useEffect, useState } from 'react'
import Dashboard from './components/Dashboard'
import ProspectForm from './components/ProspectForm'
import SequenceView from './components/SequenceView'
import PlaybookReference from './components/PlaybookReference'
import { loadProspects, saveProspects } from './data/store'

const NAV = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'reference', label: 'Reference' },
]

export default function App() {
  const [prospects, setProspects] = useState([])
  const [view, setView] = useState('dashboard')
  const [selectedId, setSelectedId] = useState(null)
  const [editingId, setEditingId] = useState(undefined) // undefined = not editing, null = new

  useEffect(() => {
    setProspects(loadProspects())
  }, [])

  function persist(next) {
    setProspects(next)
    saveProspects(next)
  }

  function handleSave(form) {
    const exists = prospects.some((p) => p.id === form.id)
    const next = exists
      ? prospects.map((p) => (p.id === form.id ? form : p))
      : [...prospects, form]
    persist(next)
    setEditingId(undefined)
    setSelectedId(form.id)
    setView('detail')
  }

  function handleDelete(id) {
    persist(prospects.filter((p) => p.id !== id))
    setEditingId(undefined)
    setSelectedId(null)
    setView('dashboard')
  }

  function handleUpdateTemplate(id, templateKey) {
    persist(prospects.map((p) => (p.id === id ? { ...p, templateKey } : p)))
  }

  const selected = prospects.find((p) => p.id === selectedId)

  return (
    <div className="min-h-screen bg-base">
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="signal-dot text-tier1" />
            <h1 className="font-mono font-semibold text-lg tracking-tight">
              Stage7 <span className="text-tier1">Signals</span>
            </h1>
          </div>
          <nav className="flex gap-1">
            {NAV.map((n) => (
              <button
                key={n.key}
                onClick={() => { setView(n.key); setSelectedId(null); setEditingId(undefined) }}
                className={`focus-ring px-3 py-1.5 rounded-md text-sm transition ${
                  view === n.key || (n.key === 'dashboard' && (view === 'detail' || view === 'edit'))
                    ? 'bg-surface2 text-text'
                    : 'text-muted hover:text-text'
                }`}
              >
                {n.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {view === 'dashboard' && (
          <Dashboard
            prospects={prospects}
            onSelect={(id) => { setSelectedId(id); setView('detail') }}
            onNew={() => { setEditingId(null); setView('edit') }}
          />
        )}

        {view === 'detail' && selected && (
          <div>
            <div className="flex gap-2 mb-6">
              <button onClick={() => setView('dashboard')} className="focus-ring text-sm text-muted hover:text-text transition">
                ← Dashboard
              </button>
              <span className="text-faint">/</span>
              <button onClick={() => { setEditingId(selected.id); setView('edit') }} className="focus-ring text-sm text-muted hover:text-text transition">
                Edit signal
              </button>
            </div>
            <SequenceView prospect={selected} onUpdateTemplate={handleUpdateTemplate} />
          </div>
        )}

        {view === 'edit' && (
          <div>
            <button onClick={() => setView(editingId ? 'detail' : 'dashboard')} className="focus-ring text-sm text-muted hover:text-text transition mb-6 inline-block">
              ← Back
            </button>
            <ProspectForm
              prospect={editingId ? prospects.find((p) => p.id === editingId) : null}
              onSave={handleSave}
              onDelete={handleDelete}
              onCancel={() => setView(editingId ? 'detail' : 'dashboard')}
            />
          </div>
        )}

        {view === 'reference' && <PlaybookReference />}
      </main>
    </div>
  )
}
