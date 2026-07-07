import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import DataTable from "@/components/ui/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import { FormField, Input, Textarea, Select } from "@/components/ui/FormField";

type Row = Record<string, unknown>;

const TYPES = ["attraction", "mosque", "holy_site", "museum", "market", "park", "viewpoint", "other"];

export default function Resources() {
  const [rows, setRows] = useState<Row[]>([]);
  const [countries, setCountries] = useState<Row[]>([]);
  const [cities, setCities] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; row?: Row }>({ open: false });
  const [form, setForm] = useState<Row>({});
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const [r, cn, ct] = await Promise.all([api.resources.list(), api.countries.list(), api.cities.list()]);
    setRows(r); setCountries(cn); setCities(ct); setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    setSaving(true);
    try {
      if (modal.row) await api.resources.update(modal.row.id as number, form);
      else await api.resources.create(form);
      setModal({ open: false }); load();
    } finally { setSaving(false); }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this landmark?")) return;
    await api.resources.delete(id); load();
  };

  const columns = [
    { key: "id", label: "ID", width: "w-12" },
    { key: "name", label: "Name" },
    { key: "type", label: "Type" },
    { key: "status", label: "Status", render: (v: unknown) => <StatusBadge status={String(v ?? "draft")} /> },
    { key: "isFeatured", label: "Featured", render: (v: unknown) => v ? "⭐" : "—" },
    {
      key: "_actions", label: "", width: "w-32",
      render: (_: unknown, row: Row) => (
        <div className="flex gap-2">
          <button onClick={(e) => { e.stopPropagation(); setForm({ ...row }); setModal({ open: true, row }); }} className="text-xs px-2 py-1 rounded bg-muted hover:bg-muted/80 text-muted-foreground">Edit</button>
          <button onClick={(e) => { e.stopPropagation(); remove(row.id as number); }} className="text-xs px-2 py-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-500">Delete</button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <PageHeader title="Landmarks & Resources" description="Points of interest, mosques, attractions" action={
        <button onClick={() => { setForm({ type: "attraction", status: "draft" }); setModal({ open: true }); }} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90">+ New</button>
      } />
      <DataTable columns={columns} data={rows} loading={loading} />
      <Modal open={modal.open} onClose={() => setModal({ open: false })} title={modal.row ? "Edit Landmark" : "New Landmark"} size="lg">
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Name" required><Input value={String(form.name ?? "")} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></FormField>
          <FormField label="Slug" required><Input value={String(form.slug ?? "")} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} /></FormField>
          <FormField label="Type">
            <Select value={String(form.type ?? "attraction")} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
              {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </Select>
          </FormField>
          <FormField label="Status">
            <Select value={String(form.status ?? "draft")} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </Select>
          </FormField>
          <FormField label="Country">
            <Select value={String(form.countryId ?? "")} onChange={e => setForm(f => ({ ...f, countryId: Number(e.target.value) || undefined }))}>
              <option value="">— None —</option>
              {countries.map(c => <option key={c.id as number} value={c.id as number}>{c.name as string}</option>)}
            </Select>
          </FormField>
          <FormField label="City">
            <Select value={String(form.cityId ?? "")} onChange={e => setForm(f => ({ ...f, cityId: Number(e.target.value) || undefined }))}>
              <option value="">— None —</option>
              {cities.map(c => <option key={c.id as number} value={c.id as number}>{c.name as string}</option>)}
            </Select>
          </FormField>
          <FormField label="Code"><Input value={String(form.code ?? "")} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} /></FormField>
          <FormField label="Image URL"><Input value={String(form.imageUrl ?? "")} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} /></FormField>
          <FormField label="Latitude"><Input type="number" step="any" value={String(form.latitude ?? "")} onChange={e => setForm(f => ({ ...f, latitude: Number(e.target.value) || undefined }))} /></FormField>
          <FormField label="Longitude"><Input type="number" step="any" value={String(form.longitude ?? "")} onChange={e => setForm(f => ({ ...f, longitude: Number(e.target.value) || undefined }))} /></FormField>
          <div className="col-span-2"><FormField label="Description"><Textarea rows={3} value={String(form.description ?? "")} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></FormField></div>
          <div className="col-span-2"><FormField label="Operational Notes"><Textarea rows={2} value={String(form.operationalNotes ?? "")} onChange={e => setForm(f => ({ ...f, operationalNotes: e.target.value }))} /></FormField></div>
        </div>
        <label className="flex items-center gap-2 text-sm mt-3 cursor-pointer"><input type="checkbox" checked={Boolean(form.isFeatured)} onChange={e => setForm(f => ({ ...f, isFeatured: e.target.checked }))} /> Featured</label>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={() => setModal({ open: false })} className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted">Cancel</button>
          <button onClick={save} disabled={saving} className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{saving ? "Saving…" : "Save"}</button>
        </div>
      </Modal>
    </div>
  );
}
