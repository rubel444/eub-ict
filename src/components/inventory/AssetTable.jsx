import { useMemo, useState } from 'react'
import { ASSET_TYPES, LOCATION_TYPES, ASSET_STATUS, statusTone } from '../../data/inventoryConstants'
import { nextAssetId } from '../../utils/inventoryStats'
import { exportToCSV } from '../../utils/csv'

const emptyForm = {
  type: 'PC',
  name: '',
  locationType: 'Lab',
  locationName: '',
  status: 'Working',
  cpu: '',
  ram: '',
  storage: '',
  os: '',
  notes: '',
}

export default function AssetTable({ assets, labs, onAdd, onUpdate, onDelete, readOnly }) {
  const [form, setForm] = useState(emptyForm)
  const [typeFilter, setTypeFilter] = useState('All')
  const [search, setSearch] = useState('')

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.locationName) return
    onAdd({ assetId: nextAssetId(assets), ...form })
    setForm(emptyForm)
  }

  const filtered = useMemo(() => {
    return assets
      .filter((a) => (typeFilter === 'All' ? true : a.type === typeFilter))
      .filter((a) => {
        if (!search) return true
        const q = search.toLowerCase()
        return a.name.toLowerCase().includes(q) || a.locationName.toLowerCase().includes(q)
      })
  }, [assets, typeFilter, search])

  function handleExport() {
    exportToCSV(
      filtered,
      [
        { key: 'assetId', label: 'Asset ID' },
        { key: 'type', label: 'Type' },
        { key: 'name', label: 'Name/Tag' },
        { key: 'locationType', label: 'Location Type' },
        { key: 'locationName', label: 'Location' },
        { key: 'status', label: 'Status' },
        { key: 'cpu', label: 'CPU' },
        { key: 'ram', label: 'RAM' },
        { key: 'storage', label: 'Storage' },
        { key: 'os', label: 'OS' },
        { key: 'notes', label: 'Notes' },
      ],
      `ict-inventory-${new Date().toISOString().slice(0, 10)}.csv`
    )
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
      <div className="flex items-start justify-between mb-1">
        <h2 className="font-display font-semibold text-ink-900 text-base">📦 Equipment Inventory</h2>
        <button onClick={handleExport} className="px-3 py-1.5 text-sm font-medium text-teal-600 border border-teal-200 rounded-lg hover:bg-teal-50 whitespace-nowrap">
          Export CSV
        </button>
      </div>
      <p className="text-sm text-slate-500 mb-4">PC, Projector, Switch, Router — sob ekhane track korun. PC select korle configuration field dekha jabe.</p>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or location..." className="input sm:max-w-xs" />
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="input sm:max-w-[160px]">
          <option value="All">All Types</option>
          {ASSET_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto scrollbar-thin mb-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 text-xs uppercase tracking-wide border-b border-slate-100">
              <th className="px-3 py-2 font-medium">Type</th>
              <th className="px-3 py-2 font-medium">Name / Tag</th>
              <th className="px-3 py-2 font-medium">Location</th>
              <th className="px-3 py-2 font-medium">Configuration</th>
              <th className="px-3 py-2 font-medium">Status</th>
              {!readOnly && <th className="px-3 py-2 font-medium"></th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => (
              <tr key={a.assetId} className="border-b border-slate-50 align-top">
                <td className="px-3 py-2 text-slate-600 whitespace-nowrap">{a.type}</td>
                <td className="px-3 py-2 font-medium text-ink-900">{a.name}</td>
                <td className="px-3 py-2 text-slate-600 whitespace-nowrap">
                  <div>{a.locationName}</div>
                  <div className="text-xs text-slate-400">{a.locationType}</div>
                </td>
                <td className="px-3 py-2 text-slate-500 text-xs max-w-[220px]">
                  {a.type === 'PC' ? (
                    <span>{[a.cpu, a.ram, a.storage, a.os].filter(Boolean).join(' · ') || '—'}</span>
                  ) : (
                    <span>{a.notes || '—'}</span>
                  )}
                </td>
                <td className="px-3 py-2">
                  {readOnly ? (
                    <StatusPill status={a.status} />
                  ) : (
                    <select
                      value={a.status}
                      onChange={(e) => onUpdate(a.assetId, { status: e.target.value })}
                      className="text-xs rounded-md border border-slate-300 px-2 py-1"
                    >
                      {ASSET_STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  )}
                </td>
                {!readOnly && (
                  <td className="px-3 py-2">
                    <button onClick={() => onDelete(a.assetId)} className="text-slate-400 hover:text-rose-600 text-xs font-medium">Delete</button>
                  </td>
                )}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="px-3 py-8 text-center text-slate-400 text-sm">Kono item pawa jay nai.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {!readOnly && (
        <form onSubmit={handleSubmit} className="border-t border-slate-100 pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-3">
            <Field label="Type">
              <select value={form.type} onChange={(e) => update('type', e.target.value)} className="input">
                {ASSET_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Name / Tag">
              <input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="e.g. Lab-2 PC 05" className="input" />
            </Field>
            <Field label="Status">
              <select value={form.status} onChange={(e) => update('status', e.target.value)} className="input">
                {ASSET_STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Location Type">
              <select value={form.locationType} onChange={(e) => update('locationType', e.target.value)} className="input">
                {LOCATION_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Location Name">
              <input
                list="lab-names"
                value={form.locationName}
                onChange={(e) => update('locationName', e.target.value)}
                placeholder="e.g. Computer Lab 1 / Room 301"
                className="input"
              />
              <datalist id="lab-names">
                {labs.map((l) => <option key={l.labId} value={l.name} />)}
              </datalist>
            </Field>
          </div>

          {form.type === 'PC' ? (
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-3">
              <Field label="CPU"><input value={form.cpu} onChange={(e) => update('cpu', e.target.value)} placeholder="Core i5 10th Gen" className="input" /></Field>
              <Field label="RAM"><input value={form.ram} onChange={(e) => update('ram', e.target.value)} placeholder="8GB" className="input" /></Field>
              <Field label="Storage"><input value={form.storage} onChange={(e) => update('storage', e.target.value)} placeholder="512GB SSD" className="input" /></Field>
              <Field label="OS"><input value={form.os} onChange={(e) => update('os', e.target.value)} placeholder="Windows 11" className="input" /></Field>
            </div>
          ) : (
            <Field label="Notes / Model">
              <input value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Brand/model, extra info" className="input mb-3" />
            </Field>
          )}

          <button type="submit" className="px-5 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-medium text-sm">Add Item</button>
        </form>
      )}
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-slate-500 mb-1">{label}</span>
      {children}
    </label>
  )
}

function StatusPill({ status }) {
  const tone = statusTone(status)
  const styles = {
    teal: 'bg-teal-50 text-teal-700',
    amber: 'bg-amber-50 text-amber-700',
    rose: 'bg-rose-50 text-rose-700',
    slate: 'bg-slate-100 text-slate-600',
  }
  return <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${styles[tone]}`}>{status}</span>
}
