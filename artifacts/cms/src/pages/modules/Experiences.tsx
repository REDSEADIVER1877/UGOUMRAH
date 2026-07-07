import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/ui/PageHeader";
import DataTable from "@/components/ui/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import Modal from "@/components/ui/Modal";
import { FormField, Input, Textarea, Select } from "@/components/ui/FormField";

type Row = Record<string, unknown>;

export default function Experiences() {
  const [rows, setRows] = useState<Row[]>([]);
  const [countries, setCountries] = useState<Row[]>([]);
  const [cities, setCities] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; row?: Row }>({ open: false });
  const [form, setForm] = useState<Row>({});
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const [e, cn, ct] = await Promise.all([api.experiences.list(), api.countries.list(), api.cities.list()]);
    setRows(e); setCountries(cn); setCities(ct); setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    setSaving(true);
    try {
      if (modal.row) await api.experiences.update(modal.row.id as number, form);
      else await api.experiences.create(form);
      setModal({ open: false }); load();
    } finally { setSaving(false); }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this experience?")) return;
    await api.experiences.delete(id); load();
  };

  const columns = [
    { key: "id", label: "ID", width: "w-12" },
    { key: "name", label: "Name" },
    { key: "type", label: "Type" },
    { key: "difficulty", label: "Difficulty" },
    { key: "status", label: "Status", render: (v: unknown) => <StatusBadge status={String(v ?? "draft")} /> },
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
      <PageHeader title="Experiences" description="Activities, tours, and immersive experiences" action={
        <button onClick={() => { setForm({ type: "activity", difficulty: "easy", status: "draft" }); setModal({ open: true }); }} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90">+ New</button>
      } />
      <DataTable columns={columns} data={rows} loading={loading} />
      <Modal open={modal.open} onClose={() => setModal({ open: false })} title={modal.row ? "Edit Experience" : "New Experience"} size="xl">
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Name" required><Input value={String(form.name ?? "")} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></FormField>
          <FormField label="Slug" required><Input value={String(form.slug ?? "")} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} /></FormField>
          <FormField label="Type">
            <Select value={String(form.type ?? "activity")} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
              {["activity", "tour", "workshop", "ceremony", "pilgrimage"].map(t => <option key={t} value={t}>{t}</option>)}
            </Select>
          </FormField>
          <FormField label="Difficulty">
            <Select value={String(form.difficulty ?? "easy")} onChange={e => setForm(f => ({ ...f, difficulty: e.target.value }))}>
              {["easy", "moderate", "challenging"].map(t => <option key={t} value={t}>{t}</option>)}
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
          <FormField label="Duration (Days)"><Input type="number" value={String(form.durationDays ?? 0)} onChange={e => setForm(f => ({ ...f, durationDays: Number(e.target.value) }))} /></FormField>
          <FormField label="Duration (Hours)"><Input type="number" value={String(form.durationHours ?? 0)} onChange={e => setForm(f => ({ ...f, durationHours: Number(e.target.value) }))} /></FormField>
          <FormField label="Price"><Input value={String(form.price ?? "")} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="e.g. 250 SAR" /></FormField>
          <FormField label="Status">
            <Select value={String(form.status ?? "draft")} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </Select>
          </FormField>
          <FormField label="Image URL"><Input value={String(form.imageUrl ?? "")} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} /></FormField>
          <FormField label="Location Summary"><Input value={String(form.locationSummary ?? "")} onChange={e => setForm(f => ({ ...f, locationSummary: e.target.value }))} /></FormField>
          <div className="col-span-2"><FormField label="Description"><Textarea rows={3} value={String(form.description ?? "")} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></FormField></div>
          <div className="col-span-2"><FormField label="Inclusions"><Textarea rows={2} value={String(form.inclusions ?? "")} onChange={e => setForm(f => ({ ...f, inclusions: e.target.value }))} placeholder="Comma or newline separated" /></FormField></div>
          <div className="col-span-2"><FormField label="Exclusions"><Textarea rows={2} value={String(form.exclusions ?? "")} onChange={e => setForm(f => ({ ...f, exclusions: e.target.value }))} /></FormField></div>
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
